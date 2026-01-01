document.addEventListener('DOMContentLoaded', function() {
    const nav = document.querySelector('.navbar');

    function handleScroll() {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Run once on load in case page is already scrolled
});