// Inicialización de Swiper y Fancybox para las galerías de platos
jQuery(document).ready(function($) {
    $('.menu-item-gallery.swiper-container').each(function(index, el) {
        const swiper = new Swiper(el, {
            loop: true,
            navigation: {
                nextEl: $(el).find('.swiper-button-next')[0],
                prevEl: $(el).find('.swiper-button-prev')[0]
            },
            pagination: {
                el: $(el).find('.swiper-pagination')[0],
                clickable: true
            },
            slidesPerView: 1,
            spaceBetween: 10,
        });
    });

    if ($.fancybox) {
        $('[data-fancybox^="gallery-"]').fancybox({
            loop: true,
            buttons: [
                "zoom",
                "slideShow",
                "thumbs",
                "close"
            ],
            protect: true
        });
    }
    
    function showCategoryFromHash(hash) {
        if (!hash || !hash.startsWith("#category-")) return;
    
        const categorySlug = hash.replace("#category-", "").replace("-section", "");
        const sectionId = "category-" + categorySlug + "-section";
        const targetSection = document.getElementById(sectionId);
    
        // Ocultar todas las secciones
        document.querySelectorAll(".menu-category-section").forEach(section => {
            section.classList.add("hidden-category");
        });
    
        // Marcar los enlaces como no activos
        document.querySelectorAll(".hero-grid-item").forEach(link => {
            link.classList.remove("active-category");
        });
    
        // Activar el botón correspondiente
        document.querySelectorAll(".hero-grid-item").forEach(link => {
            if (link.getAttribute("href") === hash) {
                link.classList.add("active-category");
            }
        });
    
        // Mostrar solo la sección activa y hacer scroll
        if (targetSection) {
            targetSection.classList.remove("hidden-category");
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    showCategoryFromHash(window.location.hash);

    document.querySelectorAll(".hero-grid-item").forEach(function (item) {
        item.addEventListener("click", function (e) {
            const href = this.getAttribute("href");
            if (href && href.startsWith("#")) {
                e.preventDefault();
                history.pushState(null, '', href);
                showCategoryFromHash(href);
            }
        });
    });

    window.addEventListener("hashchange", function () {
        showCategoryFromHash(window.location.hash);
    });

    function handleHeroGridStickyClass() {
        var heroGrid = document.querySelector('.hero-grid-section');
        if (!heroGrid) return;
        if (window.innerWidth < 768) {
            if (window.scrollY > heroGrid.offsetTop) {
                heroGrid.classList.add('is-scrolled');
            } else {
                heroGrid.classList.remove('is-scrolled');
            }
        } else {
            heroGrid.classList.remove('is-scrolled');
        }
    }
    window.addEventListener('scroll', handleHeroGridStickyClass);
    window.addEventListener('resize', handleHeroGridStickyClass);
    handleHeroGridStickyClass();

    if (window.innerWidth <= 768) {
        const activeLink = document.querySelector('.hero-grid-item.active-category');
        if (!activeLink) return;
    
        const container = activeLink.parentElement;
        container.insertBefore(activeLink, container.children[0]);
    }
        
        
});
