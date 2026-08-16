const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const pagesDir = path.join(rootDir, 'pages');

if (!fs.existsSync(pagesDir)) {
    fs.mkdirSync(pagesDir);
}

const htmlFiles = fs.readdirSync(rootDir).filter(f => f.endsWith('.html') && f !== 'index.html');

// Create the style.css fallback
const styleCssPath = path.join(rootDir, 'assets', 'css', 'style.css');
if (fs.existsSync(styleCssPath)) {
    let styleContent = fs.readFileSync(styleCssPath, 'utf8');
    if (!styleContent.includes('/* Fallback if AOS fails')) {
        styleContent += `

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
`;
        fs.writeFileSync(styleCssPath, styleContent);
    }
}

// Ensure main.js doesn't crash if themeToggleBtn is null
const mainJsPath = path.join(rootDir, 'assets', 'js', 'main.js');
if (fs.existsSync(mainJsPath)) {
    let mainContent = fs.readFileSync(mainJsPath, 'utf8');
    // already wrapped in if (themeToggleBtn), but let's just make sure.
}

// Function to process a file
function processHtmlFile(filePath, isRoot) {
    let content = fs.readFileSync(filePath, 'utf8');
    const filename = path.basename(filePath);
    
    // Fix paths if moving to pages/
    if (!isRoot) {
        content = content.replace(/href="assets\//g, 'href="../assets/');
        content = content.replace(/src="assets\//g, 'src="../assets/');
        // Fix standard page links (if they are just href="about.html" -> href="about.html" since they will be siblings)
        // Wait, what about href="index.html"?
        content = content.replace(/href="index\.html"/g, 'href="../index.html"');
    }

    const isAuthOrDash = filename === 'login.html' || filename === 'signup.html' || filename === 'dashboard.html';

    if (!isAuthOrDash) {
        // Replace Header
        // The header might be multi-line. We can use a regex to match from <header id="header" to </header>
        // But some files might have <header class="..."> without id="header". Let's match <header ... </header>
        content = content.replace(/<header[\s\S]*?<\/header>/i, '<melodia-header></melodia-header>');
        
        // Replace Footer
        // Same for footer
        content = content.replace(/<footer[\s\S]*?<\/footer>/i, '<melodia-footer></melodia-footer>');

        // Inject scripts
        const scriptPrefix = isRoot ? './' : '../';
        
        // Ensure components.js is included
        if (!content.includes('components.js')) {
            // insert before main.js if it exists, or before </body>
            if (content.includes('main.js')) {
                content = content.replace(/<script src="[^"]*?main\.js"><\/script>/, `<script src="${scriptPrefix}assets/js/components.js"></script>\n    <script src="${scriptPrefix}assets/js/main.js"></script>`);
            } else {
                content = content.replace(/<\/body>/, `    <script src="${scriptPrefix}assets/js/components.js"></script>\n    <script src="${scriptPrefix}assets/js/main.js"></script>\n</body>`);
            }
        }

        // Ensure lucide.createIcons() and lucide script exist
        if (!content.includes('unpkg.com/lucide')) {
            content = content.replace(/<\/head>/, `    <script src="https://unpkg.com/lucide@latest"></script>\n</head>`);
        }
        if (!content.includes('lucide.createIcons()')) {
            content = content.replace(/<\/body>/, `    <script>lucide.createIcons();</script>\n</body>`);
        }

        // Ensure aos CSS and JS exist
        if (!content.includes('unpkg.com/aos')) {
            content = content.replace(/<\/head>/, `    <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">\n</head>`);
            content = content.replace(/<\/body>/, `    <script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>\n</body>`);
        }
    }

    return content;
}

// Process index.html (Root)
const indexPath = path.join(rootDir, 'index.html');
if (fs.existsSync(indexPath)) {
    const newIndexContent = processHtmlFile(indexPath, true);
    fs.writeFileSync(indexPath, newIndexContent);
}

// Process and move other files
for (const file of htmlFiles) {
    const oldPath = path.join(rootDir, file);
    const newPath = path.join(pagesDir, file);
    
    let processedContent = processHtmlFile(oldPath, false);
    
    // Write to new location
    fs.writeFileSync(newPath, processedContent);
    // Remove from old location
    fs.unlinkSync(oldPath);
}

console.log("Refactoring complete.");
