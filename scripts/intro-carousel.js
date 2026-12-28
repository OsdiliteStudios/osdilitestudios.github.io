(() => {
    const image = document.getElementById("intro-carousel-image");
    const status = document.getElementById("intro-carousel-status");
    const previousButton = document.getElementById("intro-carousel-previous");
    const nextButton = document.getElementById("intro-carousel-next");
    const indicators = [...document.querySelectorAll(".intro-carousel-indicator")];
    if (!image || !status || !previousButton || !nextButton || indicators.length === 0) return;

    const slides = [
        {
            src: "assets/intro-panels/image1.png",
            alt: "Tekora"
        }
    ];

    let activeIndex = 0;

    const showSlide = (requestedIndex) => {
        activeIndex = (requestedIndex + slides.length) % slides.length;
        const slide = slides[activeIndex];
        image.src = slide.src;
        image.alt = slide.alt;
        status.textContent = `${activeIndex + 1} of ${slides.length}`;
        indicators.forEach((indicator, index) => {
            indicator.setAttribute("aria-current", String(index === activeIndex));
        });
    };
})();
