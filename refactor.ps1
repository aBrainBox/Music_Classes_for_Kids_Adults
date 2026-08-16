$rootDir = $PSScriptRoot
$pagesDir = Join-Path $rootDir "pages"

if (-not (Test-Path $pagesDir)) {
    New-Item -ItemType Directory -Path $pagesDir | Out-Null
}

$htmlFiles = Get-ChildItem -Path $rootDir -Filter "*.html" | Where-Object { $_.Name -ne "index.html" }

# Fallback for style.css
$styleCssPath = Join-Path $rootDir "assets\css\style.css"
if (Test-Path $styleCssPath) {
    $styleContent = [System.IO.File]::ReadAllText($styleCssPath)
    if (-not $styleContent.Contains("/* Fallback if AOS fails")) {
        $fallback = @"

/* Fallback if AOS fails to initialize */
body:not([data-aos-easing]) [data-aos] {
    opacity: 1 !important;
    transform: none !important;
}

@media (prefers-reduced-motion: reduce) {
    [data-aos] {
        transition-duration: 0ms !important;
        opacity: 1 !important;
        transform: none !important;
    }
}
"@
        [System.IO.File]::AppendAllText($styleCssPath, $fallback)
    }
}

function Process-HtmlFile {
    param([string]$filePath, [bool]$isRoot)
    
    $content = [System.IO.File]::ReadAllText($filePath)
    $filename = Split-Path $filePath -Leaf
    
    if (-not $isRoot) {
        $content = $content -replace 'href="assets/', 'href="../assets/'
        $content = $content -replace 'src="assets/', 'src="../assets/'
        $content = $content -replace 'href="index\.html"', 'href="../index.html"'
    }

    $isAuthOrDash = ($filename -eq 'login.html') -or ($filename -eq 'signup.html') -or ($filename -eq 'dashboard.html')

    if (-not $isAuthOrDash) {
        # Replace header and footer using regex multiline (?is)
        $content = $content -replace '(?is)<header.*?</header>', '<melodia-header></melodia-header>'
        $content = $content -replace '(?is)<footer.*?</footer>', '<melodia-footer></melodia-footer>'

        $scriptPrefix = if ($isRoot) { './' } else { '../' }

        if (-not $content.Contains('components.js')) {
            if ($content.Contains('main.js')) {
                $content = $content -replace '(?is)<script src="[^"]*?main\.js"></script>', "<script src=`"${scriptPrefix}assets/js/components.js`"></script>`n    <script src=`"${scriptPrefix}assets/js/main.js`"></script>"
            } else {
                $content = $content -replace '</body>', "    <script src=`"${scriptPrefix}assets/js/components.js`"></script>`n    <script src=`"${scriptPrefix}assets/js/main.js`"></script>`n</body>"
            }
        }

        if (-not $content.Contains('unpkg.com/lucide')) {
            $content = $content -replace '</head>', "    <script src=`"https://unpkg.com/lucide@latest`"></script>`n</head>"
        }
        if (-not $content.Contains('lucide.createIcons()')) {
            $content = $content -replace '</body>', "    <script>lucide.createIcons();</script>`n</body>"
        }

        if (-not $content.Contains('unpkg.com/aos')) {
            $content = $content -replace '</head>', "    <link href=`"https://unpkg.com/aos@2.3.1/dist/aos.css`" rel=`"stylesheet`">`n</head>"
            $content = $content -replace '</body>', "    <script src=`"https://unpkg.com/aos@2.3.1/dist/aos.js`"></script>`n</body>"
        }
    }

    return $content
}

# Process root index.html
$indexPath = Join-Path $rootDir "index.html"
if (Test-Path $indexPath) {
    $newIndexContent = Process-HtmlFile -filePath $indexPath -isRoot $true
    [System.IO.File]::WriteAllText($indexPath, $newIndexContent)
}

# Process others and move to pages
foreach ($file in $htmlFiles) {
    $oldPath = $file.FullName
    $newPath = Join-Path $pagesDir $file.Name
    
    $processedContent = Process-HtmlFile -filePath $oldPath -isRoot $false
    [System.IO.File]::WriteAllText($newPath, $processedContent)
    
    Remove-Item -Path $oldPath -Force
}

Write-Host "Refactoring complete."
