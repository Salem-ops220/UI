/**
 * Component Loader
 * Loads header and footer components into the page
 */

// Get the base path for components (handles different server configurations)
function getBasePath() {
    const path = window.location.pathname;
    // If we're in /public/, components are in /public/components/
    if (path.includes('/public/')) {
        return '/public/components/';
    }
    // Otherwise assume components folder is relative
    return 'components/';
}

async function loadComponent(elementId, componentName) {
    try {
        const basePath = getBasePath();
        const componentPath = basePath + componentName;
        const response = await fetch(componentPath);
        if (!response.ok) throw new Error(`Failed to load ${componentPath}`);
        const html = await response.text();
        document.getElementById(elementId).innerHTML = html;
    } catch (error) {
        console.error('Error loading component:', error);
    }
}

// Load components when DOM is ready
document.addEventListener('DOMContentLoaded', async () => {
    // Load header
    if (document.getElementById('header-placeholder')) {
        await loadComponent('header-placeholder', 'header.html');
        
        // Initialize burger menu after header is loaded
        initBurgerMenu();
    }

    // Load footer
    if (document.getElementById('footer-placeholder')) {
        await loadComponent('footer-placeholder', 'footer.html');
    }
});

// Burger menu toggle functionality
function initBurgerMenu() {
    const burgerBtn = document.getElementById('burger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const burgerIcon = document.getElementById('burger-icon');
    const closeIcon = document.getElementById('close-icon');

    if (burgerBtn && mobileMenu && burgerIcon && closeIcon) {
        burgerBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            burgerIcon.classList.toggle('hidden');
            closeIcon.classList.toggle('hidden');
        });
    }
}
