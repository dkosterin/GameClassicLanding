document.addEventListener('DOMContentLoaded', () => {
    const images = [
        'images/photos/01.jpg',
        'images/photos/02.jpg',
        'images/photos/03.jpg',
        'images/photos/04.jpg',
        'images/photos/05.jpg',
        'images/photos/06.jpg',
        'images/photos/07.jpg',
        //'images/Roma.jpg'
    ];

    const img = document.getElementById('photo-slider');
    const nextBtn = document.querySelector('.photo-btn.next');
    const prevBtn = document.querySelector('.photo-btn.prev');

    if (!img || images.length === 0) return;

    let currentIndex = 0;
    let intervalId = null;
    const delay = 5000; // 5 секунд

    // начальное состояние
    img.src = images[currentIndex];
    img.style.transition = 'opacity 0.4s ease';
    img.style.opacity = 1;

    function showImage(index) {
        img.style.opacity = 0;

        setTimeout(() => {
            img.src = images[index];
            img.style.opacity = 1;
        }, 200);
    }

    function nextImage() {
        currentIndex = (currentIndex + 1) % images.length;
        showImage(currentIndex);
    }

    function prevImage() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showImage(currentIndex);
    }

    function startAutoScroll() {
        stopAutoScroll();
        intervalId = setInterval(nextImage, delay);
    }

    function stopAutoScroll() {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
    }

    // кнопки
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextImage();
            startAutoScroll();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevImage();
            startAutoScroll();
        });
    }

    // пауза при наведении
    const photoDiv = document.querySelector('.photo');
    if (photoDiv) {
        photoDiv.addEventListener('mouseenter', stopAutoScroll);
        photoDiv.addEventListener('mouseleave', startAutoScroll);
    }
    

    startAutoScroll();
    
});

const productGrid = document.querySelector('.products-flex');
const productPrev = document.querySelector('.products-btn.prev');
const productNext = document.querySelector('.products-btn.next');
const viewport = document.querySelector('.products-viewport');
let position = 0;
updateButtons();

function updateButtons() {
    productPrev.disabled = position <= 0;
    productNext.disabled = position >= productGrid.scrollWidth - viewport.offsetWidth;
}

if (productGrid && productPrev && productNext && viewport) {

    function updateSlider() {
        // Максимально допустимое смещение
        const maxTranslate = productGrid.scrollWidth - viewport.offsetWidth;

        if (position < 0) position = 0;
        if (position > maxTranslate) position = maxTranslate;

        productGrid.style.transform = `translateX(-${position}px)`;

        updateButtons();
    }

    function getCardWidth() {
        const card = productGrid.querySelector('.product');
        return card ? card.offsetWidth : 0;
    }

    productNext.addEventListener('click', () => {
        const cardWidth = getCardWidth();
        position += cardWidth; // листаем на одну карточку
        updateSlider();
    });

    productPrev.addEventListener('click', () => {
        const cardWidth = getCardWidth();
        position -= cardWidth;
        updateSlider();
    });

    window.addEventListener('resize', () => {
        // корректируем, чтобы не было пустого места
        updateSlider();
    });
}

// Меню для мобилок
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
const menuLinks = document.querySelectorAll('.menu a');

if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        menu.classList.toggle('active');

        document.body.style.overflow =
            menu.classList.contains('active') ? 'hidden' : '';
    });

    // закрытие меню при клике на пункт
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            const targetId = link.getAttribute('href').substring(1);
            const targetEl = document.getElementById(targetId);

            menuToggle.classList.remove('active');
            menu.classList.remove('active');
            document.body.style.overflow = '';

            if (targetEl) {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}
