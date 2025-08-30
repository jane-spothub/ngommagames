function slideLeft(category) {
    const slider = document.getElementById("slider-" + category);
    slider.scrollBy({ left: -300, behavior: "smooth" });
}

    function slideRight(category) {
    const slider = document.getElementById("slider-" + category);
    slider.scrollBy({ left: 300, behavior: "smooth" });
}

