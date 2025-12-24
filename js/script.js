const menuBtn = document.getElementById('menuBtn')
const slideMenu = document.getElementById('slideMenu')
const overlay = document.getElementById('overlay')
const closeBtn = document.getElementById('closeBtn')

function openMenu() {
    slideMenu.classList.add('active');
    overlay.classList.add('active');
    document.body.classList.add('no-scroll');
}

function closeMenu() {
    slideMenu.classList.remove('active');
    overlay.classList.remove('active');
    document.body.classList.remove('no-scroll');
}

menuBtn.addEventListener('click', openMenu);
closeBtn.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);