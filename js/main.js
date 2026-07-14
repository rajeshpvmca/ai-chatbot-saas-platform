document.addEventListener("DOMContentLoaded", () => {
    // Function to load external HTML components
    const loadComponent = async (placeholderId, filePath) => {
        const element = document.getElementById(placeholderId);
        if (element) {
            try {
                const response = await fetch(filePath);
                if (response.ok) {
                    const html = await response.text();
                    element.innerHTML = html;
                } else {
                    console.error(`Failed to load ${filePath}: ${response.statusText}`);
                }
            } catch (error) {
                console.error(`Error loading ${filePath}:`, error);
            }
        }
    };

    // Load Header and Footer, then initialize AOS
    Promise.all([
        loadComponent("header-placeholder", "header.html"),
        loadComponent("footer-placeholder", "footer.html")
    ]).then(() => {
        // Highlight active link based on current page
        const currentPath = window.location.pathname.split("/").pop();
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            const linkPath = link.getAttribute('href');
            if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Initialize AOS animations after components are injected
        if (typeof AOS !== 'undefined') {
            AOS.init({
                once: true,
                offset: 50,
                duration: 800,
                easing: 'ease-out-cubic',
            });
        }

        // Initialize Swiper Hero if it exists on page
        if (typeof Swiper !== 'undefined' && document.querySelector('.heroSwiper')) {
            new Swiper('.heroSwiper', {
                loop: true,
                effect: 'fade',
                fadeEffect: { crossFade: true },
                autoplay: {
                    delay: 5000,
                    disableOnInteraction: false,
                },
                pagination: {
                    el: '.swiper-pagination',
                    clickable: true,
                },
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
            });
        }
    });
});
