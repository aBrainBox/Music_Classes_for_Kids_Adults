document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // Dashboard Navigation (Tab Switching)
    // -------------------------------------------------------------
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.dashboard-section');

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Get target section id
            const targetId = item.getAttribute('data-target');
            if (!targetId) return;

            // Remove active classes from all nav items
            navItems.forEach(nav => {
                nav.classList.remove('active', 'bg-indigo-50', 'dark:bg-indigo-900/30', 'text-indigo-700', 'dark:text-indigo-400', 'bg-primary-50', 'dark:bg-primary-900/30', 'text-primary-700', 'dark:text-primary-400');
                nav.classList.add('hover:bg-slate-50', 'dark:hover:bg-slate-700', 'text-slate-600', 'dark:text-slate-300');
            });

            // Add active class to clicked item
            item.classList.add('active', 'bg-primary-50', 'dark:bg-primary-900/30', 'text-primary-700', 'dark:text-primary-400');
            item.classList.remove('hover:bg-slate-50', 'dark:hover:bg-slate-700', 'text-slate-600', 'dark:text-slate-300');

            // Hide all sections
            sections.forEach(section => {
                section.classList.add('hidden');
                section.classList.remove('block');
            });

            // Show target section
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.remove('hidden');
                targetSection.classList.add('block');
            }

            // Close mobile sidebar if open
            const dashboardSidebar = document.getElementById('dashboard-sidebar');
            const sidebarOverlay = document.getElementById('sidebar-overlay');
            if (window.innerWidth < 1024 && dashboardSidebar) { // lg breakpoint is 1024px
                const isRtl = document.documentElement.dir === 'rtl';
                if (isRtl) {
                    dashboardSidebar.classList.add('translate-x-full');
                } else {
                    dashboardSidebar.classList.add('-translate-x-full');
                }
                if (sidebarOverlay) sidebarOverlay.classList.add('hidden');
            }
        });
    });

    // -------------------------------------------------------------
    // Mobile Sidebar Toggling
    // -------------------------------------------------------------
    const sidebarToggleBtn = document.getElementById('sidebar-toggle');
    const dashboardSidebar = document.getElementById('dashboard-sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');

    function toggleSidebar() {
        const isRtl = document.documentElement.dir === 'rtl';
        if (isRtl) {
            dashboardSidebar.classList.toggle('translate-x-full');
        } else {
            dashboardSidebar.classList.toggle('-translate-x-full');
        }
        
        if (sidebarOverlay) {
            sidebarOverlay.classList.toggle('hidden');
        }
    }

    if (sidebarToggleBtn && dashboardSidebar) {
        sidebarToggleBtn.addEventListener('click', toggleSidebar);
    }
    
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', toggleSidebar);
    }

    // -------------------------------------------------------------
    // Module Progress Simulation (Assignments)
    // -------------------------------------------------------------
    const markCompleteBtns = document.querySelectorAll('.mark-complete-btn');
    markCompleteBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const assignmentCard = e.target.closest('.assignment-card');
            if (assignmentCard) {
                // Find title and add strikethrough
                const title = assignmentCard.querySelector('p.font-bold');
                const desc = assignmentCard.querySelector('p.text-sm');
                const dueText = assignmentCard.querySelector('p.text-xs');
                const iconContainer = assignmentCard.querySelector('.flex.items-center.gap-4 > div:first-child');
                
                if (title) {
                    title.classList.add('line-through', 'opacity-75');
                }
                if (desc) {
                    desc.classList.add('opacity-75');
                }
                if (dueText) {
                    dueText.outerHTML = `<span class="status-badge bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full uppercase font-bold inline-block mt-3">Completed</span>`;
                }
                if (iconContainer) {
                    iconContainer.className = 'w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center shrink-0 mt-1';
                    iconContainer.innerHTML = '<i data-lucide="check" class="w-6 h-6"></i>';
                    lucide.createIcons(); // Re-init icons to render the check
                }
                
                e.target.disabled = true;
                e.target.textContent = 'Done';
                e.target.classList.add('opacity-50', 'cursor-not-allowed');
                e.target.classList.remove('hover:bg-primary-50', 'dark:hover:bg-primary-900/20');
            }
        });
    });

    // -------------------------------------------------------------
    // Theme Toggle
    // -------------------------------------------------------------
    const dashThemeBtn = document.getElementById('dash-theme-toggle');
    if (dashThemeBtn) {
        dashThemeBtn.addEventListener('click', () => {
            const isDark = document.documentElement.classList.contains('dark');
            if (isDark) {
                document.documentElement.classList.remove('dark');
                localStorage.theme = 'light';
            } else {
                document.documentElement.classList.add('dark');
                localStorage.theme = 'dark';
            }
        });
    }

    // -------------------------------------------------------------
    // RTL Toggle
    // -------------------------------------------------------------
    const dashRtlBtn = document.getElementById('dash-rtl-toggle');
    if (dashRtlBtn) {
        dashRtlBtn.addEventListener('click', () => {
            const isRtl = document.documentElement.dir === 'rtl';
            if (isRtl) {
                document.documentElement.dir = 'ltr';
                localStorage.dir = 'ltr';
                
                // Fix sidebar transform state if closed on mobile
                if (window.innerWidth < 1024 && dashboardSidebar && !dashboardSidebar.classList.contains('translate-x-full') && !dashboardSidebar.classList.contains('-translate-x-full')) {
                    // Sidebar is open, do nothing to classes
                } else if (window.innerWidth < 1024 && dashboardSidebar) {
                    dashboardSidebar.classList.remove('translate-x-full');
                    dashboardSidebar.classList.add('-translate-x-full');
                }
            } else {
                document.documentElement.dir = 'rtl';
                localStorage.dir = 'rtl';
                
                // Fix sidebar transform state if closed on mobile
                if (window.innerWidth < 1024 && dashboardSidebar && !dashboardSidebar.classList.contains('translate-x-full') && !dashboardSidebar.classList.contains('-translate-x-full')) {
                    // Sidebar is open, do nothing to classes
                } else if (window.innerWidth < 1024 && dashboardSidebar) {
                    dashboardSidebar.classList.remove('-translate-x-full');
                    dashboardSidebar.classList.add('translate-x-full');
                }
            }
        });
    }

    // -------------------------------------------------------------
    // Logout Action
    // -------------------------------------------------------------
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Redirect to home page
            window.location.href = '../index.html';
        });
    }
});
