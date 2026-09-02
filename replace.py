import os
import re

html_pattern = re.compile(r'<img[^>]*src="[^"]*logo-icon\.jpg[^"]*"[^>]*>\s*<span[^>]*>Melodia</span>', re.IGNORECASE)
js_pattern = re.compile(r'<img[^>]*src="[^"]*logo-icon\.jpg[^"]*"[^>]*>\s*<span[^>]*>Melodia</span>', re.IGNORECASE)
js_pattern_no_span = re.compile(r'<a href="\$\{rootPrefix\}index\.html"[^>]*>\s*<img[^>]*src="\$\{rootPrefix\}assets/images/logo-icon\.jpg"[^>]*>\s*</a>', re.IGNORECASE)

def process_file(path):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    original = content

    if path.endswith('.html'):
        prefix = '"./assets/' if 'index.html' in path else '"../assets/'
        img_src = prefix + 'images/logo-icon.jpg"'
        
        replacement = f'<img src={img_src} alt="Melodia Logo Icon" class="h-12 w-auto object-contain rounded-full">\n                    <span class="font-heading font-extrabold text-3xl text-slate-900 dark:text-white tracking-tight">Melodia</span>'
        content = html_pattern.sub(replacement, content)
        
    elif path.endswith('.js'):
        replacement = r'<img src="${rootPrefix}assets/images/logo-icon.jpg" alt="Melodia Logo Icon" class="h-12 w-auto object-contain rounded-full">\n                        <span class="font-heading font-extrabold text-3xl text-slate-900 dark:text-white tracking-tight">Melodia</span>'
        content = js_pattern.sub(replacement, content)
        
        # also handle cases without span like components-new-logo.js originally had
        rep2 = r'<a href="${rootPrefix}index.html" class="flex items-center gap-3 hover:opacity-90 transition-opacity">\n                        <img src="${rootPrefix}assets/images/logo-icon.jpg" alt="Melodia Logo Icon" class="h-12 w-auto object-contain rounded-full">\n                        <span class="font-heading font-extrabold text-3xl text-slate-900 dark:text-white tracking-tight">Melodia</span>\n                    </a>'
        content = js_pattern_no_span.sub(rep2, content)

    if original != content:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(content)

for root, dirs, files in os.walk('.'):
    for f in files:
        if f.endswith('.html') or f.endswith('.js'):
            process_file(os.path.join(root, f))
