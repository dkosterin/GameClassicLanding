document.addEventListener('DOMContentLoaded', () => {
    const images = [
        'images/photos/01.jpg',
        'images/photos/02.jpg',
        'images/photos/03.jpg',
        'images/photos/04.jpg',
        'images/photos/05.jpg',
        'images/photos/06.jpg',
        'images/photos/07.jpg',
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
    

    // запуск
    startAutoScroll();
    
});