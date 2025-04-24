function toggleMenu() {
    const menu = document.getElementById('menu');
    const overlay = document.getElementById('overlay');
    const navMenu = document.getElementById('navMenu');

    menu.classList.toggle('active');
    overlay.classList.toggle('active');

    if (menu.classList.contains('active')) {
        navMenu.classList.add('nav-hidden');
    } else {
        navMenu.classList.remove('nav-hidden');
    }
}

$(function () {
    $("#departure-date").datepicker({
        dateFormat: "dd-mm-yy",
        minDate: 0,
        showOtherMonths: true,
        selectOtherMonths: true,
        showAnim: "slideDown",
        changeMonth: true,
        changeYear: true
    });
});

function scrollSlider(sliderId, direction) {
    const slider = document.getElementById(sliderId);
    const cardWidth = slider.querySelector('.route-card, .bus-card, .promo-banner').offsetWidth + 15;
    const scrollAmount = cardWidth * direction;
    slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
}