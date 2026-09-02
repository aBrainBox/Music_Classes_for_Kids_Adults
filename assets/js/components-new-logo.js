class MelodiaHeader extends HTMLElement {
    connectedCallback() {
        const isInPages = window.location.pathname.includes('/pages/');
        const rootPrefix = isInPages ? '../' : './';
        const pagesPrefix = isInPages ? './' : (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/') ? './pages/' : './');
        
        this.innerHTML = `
    <header id="header" class="fixed w-full top-0 z-50 bg-white dark:bg-slate-900 transition-all duration-300 border-b border-slate-200 dark:border-slate-800">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-20">
                
                <!-- Logo -->
                <div class="flex-shrink-0 flex items-center gap-3">
                    <a href="${rootPrefix}index.html" class="flex items-center gap-3 hover:opacity-90 transition-opacity">
                        <img src="${rootPrefix}assets/images/logo-icon.jpg" alt="Melodia Logo Icon" class="h-12 w-auto object-contain rounded-full">
                        <span class="font-heading font-extrabold text-3xl text-slate-900 dark:text-white tracking-tight">Melodia</span>
                    </a>
                </div>

                <!-- Desktop Navigation -->
                <nav class="hidden xl:flex space-x-1 xl:space-x-2 items-center">
                    
                    <!-- Home Dropdown -->
                    <div class="relative group nav-item px-3 py-2">
                        <button class="flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                            Home <i data-lucide="chevron-down" class="w-4 h-4"></i>
                        </button>
                        <div class="nav-dropdown absolute top-full left-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 py-2">
                            <a href="${rootPrefix}index.html" class="block px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">Home 1 (Default)</a>
                            <a href="${pagesPrefix}home-2.html" class="block px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">Home 2 (Immersive)</a>
                        </div>
                    </div>

                    <a href="${pagesPrefix}about.html" class="px-3 py-2 font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">About</a>
                    
                    <a href="${pagesPrefix}courses.html" class="px-3 py-2 font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Classes</a>

                    <a href="${pagesPrefix}instructors.html" class="px-3 py-2 font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Instructors</a>
                    
                    <!-- Programs Dropdown -->
                    <div class="relative group nav-item px-3 py-2">
                        <button class="flex items-center gap-1 font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                            Programs <i data-lucide="chevron-down" class="w-4 h-4"></i>
                        </button>
                        <div class="nav-dropdown absolute top-full left-0 mt-2 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-100 dark:border-slate-700 py-2">
                            <a href="${pagesPrefix}kids-program.html" class="block px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50">Kids Music Program</a>
                            <a href="${pagesPrefix}adult-program.html" class="block px-4 py-2 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50">Adult Music Program</a>
                        </div>
                    </div>

                    <a href="${pagesPrefix}blog.html" class="px-3 py-2 font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Blog</a>
                    <a href="${pagesPrefix}contact.html" class="px-3 py-2 font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Contact</a>
                    <a href="${pagesPrefix}dashboard.html" class="px-3 py-2 font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Dashboard</a>
                </nav>

                <!-- Actions -->
                <div class="hidden xl:flex items-center gap-4">
                    <!-- Theme Toggle -->
                    <button id="theme-toggle" class="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500" aria-label="Toggle Dark Mode">
                        <i data-lucide="moon" class="w-5 h-5 text-slate-600 dark:text-slate-400 block dark:hidden"></i>
                        <i data-lucide="sun" class="w-5 h-5 text-slate-600 dark:text-slate-400 hidden dark:block"></i>
                    </button>

                    <button id="rtl-toggle" class="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500" aria-label="Toggle RTL">
                        <i data-lucide="arrow-left-right" class="w-5 h-5 text-slate-600 dark:text-slate-400"></i>
                    </button>

                    <a href="${pagesPrefix}signup.html" class="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-md shadow-primary-600/20 btn-micro-hover">Sign Up</a>
                </div>

                <!-- Mobile Menu Button -->
                <div class="xl:hidden flex items-center gap-3">
                    <button id="mobile-menu-btn" class="p-2 text-slate-600 dark:text-slate-300 focus:outline-none">
                        <i data-lucide="menu" class="w-6 h-6"></i>
                    </button>
                </div>
            </div>
        </div>

        <!-- Mobile Menu (Hidden by default) -->
        <div id="mobile-menu" class="hidden xl:hidden bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 shadow-xl overflow-y-auto max-h-[calc(100vh-5rem)]">
            <div class="px-4 py-5 flex flex-col gap-5">
                
                <div class="flex flex-col gap-3">
                    <span class="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">Home</span>
                    <div class="flex flex-col gap-3 pl-3 border-l-2 border-slate-100 dark:border-slate-800">
                        <a href="${rootPrefix}index.html" class="block font-medium text-slate-600 dark:text-slate-300">Home 1 (Default)</a>
                        <a href="${pagesPrefix}home-2.html" class="block font-medium text-slate-600 dark:text-slate-300">Home 2 (Immersive)</a>
                    </div>
                </div>

                <a href="${pagesPrefix}about.html" class="block font-medium text-slate-600 dark:text-slate-300">About</a>
                <a href="${pagesPrefix}courses.html" class="block font-medium text-slate-600 dark:text-slate-300">Classes</a>
                <a href="${pagesPrefix}instructors.html" class="block font-medium text-slate-600 dark:text-slate-300">Instructors</a>
                
                <div class="flex flex-col gap-3">
                    <span class="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">Programs</span>
                    <div class="flex flex-col gap-3 pl-3 border-l-2 border-slate-100 dark:border-slate-800">
                        <a href="${pagesPrefix}kids-program.html" class="block font-medium text-slate-600 dark:text-slate-300">Kids Music Program</a>
                        <a href="${pagesPrefix}adult-program.html" class="block font-medium text-slate-600 dark:text-slate-300">Adult Music Program</a>
                    </div>
                </div>

                <a href="${pagesPrefix}blog.html" class="block font-medium text-slate-600 dark:text-slate-300">Blog</a>
                <a href="${pagesPrefix}contact.html" class="block font-medium text-slate-600 dark:text-slate-300">Contact</a>
                <a href="${pagesPrefix}dashboard.html" class="block font-medium text-slate-600 dark:text-slate-300">Dashboard</a>
                
                <div class="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-3">
                    <div class="flex justify-center gap-4">
                        <button id="theme-toggle-mobile" class="flex items-center justify-center p-2.5 font-medium text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" aria-label="Toggle Dark Mode">
                            <i data-lucide="moon" class="w-5 h-5 block dark:hidden"></i>
                            <i data-lucide="sun" class="w-5 h-5 hidden dark:block"></i>
                        </button>
                        <button class="flex items-center justify-center p-2.5 font-medium text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" onclick="document.getElementById('rtl-toggle').click()" aria-label="Toggle RTL">
                            <i data-lucide="arrow-left-right" class="w-5 h-5"></i>
                        </button>
                    </div>
                    <a href="${pagesPrefix}signup.html" class="w-full text-center block px-4 py-2.5 font-medium bg-primary-600 text-white rounded-full">Sign Up</a>
                </div>
            </div>
        </div>
    </header>
        `;

        // Highlight active links dynamically
        const currentPath = window.location.pathname;
        let currentFile = currentPath.split('/').pop();
        if (currentFile === '' || currentFile === 'index.html') {
            currentFile = 'index.html';
        }

        const links = this.querySelectorAll('nav a, #mobile-menu a');
        links.forEach(link => {
            const href = link.getAttribute('href');
            if (href && href.endsWith(currentFile)) {
                // Remove slate colors
                link.classList.remove('text-slate-600', 'dark:text-slate-300');
                // Add primary colors
                link.classList.add('text-primary-600', 'dark:text-primary-400');
                
                // If it's in a dropdown, highlight the parent button too and add active background
                const dropdown = link.closest('.nav-dropdown');
                if (dropdown) {
                    link.classList.add('font-medium', 'bg-slate-50', 'dark:bg-slate-700/50');
                    const btn = dropdown.previousElementSibling;
                    if (btn && btn.tagName === 'BUTTON') {
                        btn.classList.remove('text-slate-600', 'dark:text-slate-300');
                        btn.classList.add('text-primary-600', 'dark:text-primary-400');
                    }
                }
            }
        });

        if (window.lucide) {
            window.lucide.createIcons({ root: this });
        }
    }
}

class MelodiaFooter extends HTMLElement {
    connectedCallback() {
        const isInPages = window.location.pathname.includes('/pages/');
        const rootPrefix = isInPages ? '../' : './';
        const pagesPrefix = isInPages ? './' : (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/') ? './pages/' : './');

        this.innerHTML = `
    <footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                
                <!-- Brand Info -->
                <div class="space-y-4">
                    <a href="${rootPrefix}index.html" class="flex items-center gap-3 hover:opacity-90 transition-opacity">
                        <img src="${rootPrefix}assets/images/logo-icon.jpg" alt="Melodia Logo Icon" class="h-12 w-auto object-contain rounded-full">
                        <span class="font-heading font-extrabold text-3xl text-slate-900 dark:text-white tracking-tight">Melodia</span>
                    </a>
                    <p class="text-slate-600 dark:text-slate-400 text-sm">
                        A premium music academy dedicated to nurturing talent and inspiring creativity in students of all ages.
                    </p>
                    <div class="flex gap-4 pt-2">
                        <a href="#" class="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white dark:hover:bg-primary-600 dark:hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-600/30 transition-all duration-300">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white dark:hover:bg-primary-600 dark:hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-600/30 transition-all duration-300">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
                        </a>
                        <a href="#" class="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white dark:hover:bg-primary-600 dark:hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-600/30 transition-all duration-300">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><path d="m10 15 5-3-5-3z"></path></svg>
                        </a>
                    </div>
                </div>

                <!-- Quick Links -->
                <div>
                    <h4 class="font-bold text-slate-900 dark:text-white mb-6 font-heading text-lg">Quick Links</h4>
                    <ul class="space-y-3">
                        <li><a href="${pagesPrefix}about.html" class="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">About Us</a></li>
                        <li><a href="${pagesPrefix}instructors.html" class="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Our Instructors</a></li>
                        <li><a href="${pagesPrefix}resources.html" class="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Practice Library</a></li>
                        <li><a href="${pagesPrefix}blog.html" class="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Blog & News</a></li>
                        <li><a href="${pagesPrefix}contact.html" class="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Contact Us</a></li>
                    </ul>
                </div>

                <!-- Programs -->
                <div>
                    <h4 class="font-bold text-slate-900 dark:text-white mb-6 font-heading text-lg">Programs</h4>
                    <ul class="space-y-3">
                        <li><a href="${pagesPrefix}kids-program.html" class="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Kids Music Program</a></li>
                        <li><a href="${pagesPrefix}adult-program.html" class="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Adult Classes</a></li>
                        <li><a href="${pagesPrefix}course-details.html" class="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Guitar Lessons</a></li>
                        <li><a href="${pagesPrefix}course-details.html" class="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Piano Masterclass</a></li>
                        <li><a href="${pagesPrefix}course-details.html" class="text-slate-600 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Vocal Coaching</a></li>
                    </ul>
                </div>

                <!-- Newsletter -->
                <div>
                    <h4 class="font-bold text-slate-900 dark:text-white mb-6 font-heading text-lg">Newsletter</h4>
                    <p class="text-slate-600 dark:text-slate-400 text-sm mb-4">Subscribe for practice tips, event updates, and musical inspiration.</p>
                    <form class="flex flex-col gap-3" onsubmit="event.preventDefault();">
                        <input type="email" placeholder="Email address" class="form-input px-4 py-2 bg-slate-50 border border-slate-200 dark:bg-slate-800 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" required>
                        <button type="submit" class="bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 rounded-lg transition-colors">Subscribe</button>
                    </form>
                </div>

            </div>

            <!-- Bottom Bar -->
            <div class="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
                <p class="text-slate-500 dark:text-slate-400 text-sm">
                    &copy; 2026 Melodia Music Academy. All rights reserved.
                </p>
                <div class="flex items-center gap-6 text-sm">
                    <a href="#" class="text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400">Privacy Policy</a>
                    <a href="#" class="text-slate-500 dark:text-slate-400 hover:text-primary-600 dark:hover:text-primary-400">Terms of Service</a>
                    
                    <!-- Back to Top Button -->
                    <button onclick="window.scrollTo({top: 0, behavior: 'smooth'})" class="w-8 h-8 ml-4 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary-600 hover:text-white hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-600/30 transition-all focus:outline-none" title="Back to top">
                        <i data-lucide="arrow-up" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        </div>
    </footer>
        `;
        if (window.lucide) {
            window.lucide.createIcons({ root: this });
        }
    }
}

customElements.define('melodia-header', MelodiaHeader);
customElements.define('melodia-footer', MelodiaFooter);
