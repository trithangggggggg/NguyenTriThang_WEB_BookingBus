
function loginAccount() {
    window.location.href = '../auth_managerUser/loginUser.html';
    
}

function toggleMenu() {
    const menu = document.getElementById('menu');
    const overlay = document.getElementById('overlay');
    menu.classList.toggle('active');
    overlay.classList.toggle('active');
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
    const cardWidth = slider.querySelector('.route-card, .bus-card, .promo-banner').offsetWidth;
    const gap = 15;
    const scrollAmount = (cardWidth + gap) * direction;
    slider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
}