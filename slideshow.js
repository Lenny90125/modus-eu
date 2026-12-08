//////////////////////////////////////////////////////////   Slideshow Script

// Initialize slideshow
document.addEventListener('DOMContentLoaded', function() {

    showSlides();

    // Preload images
    const slideshow = document.getElementById("slideshow");
    const slides = slideshow.getElementsByTagName("img");

    // Set first slide as active after images are loaded
    window.onload = function() {
        slides[0].classList.add("active");
    };
});

 var slideIndex = 0;

function showSlides() {
    const slideshow = document.getElementById("slideshow");
    const slides = slideshow.getElementsByTagName("img");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
    }

    // Show current slide
    slides[slideIndex].classList.add("active");

    // Increment slide index
    slideIndex++;
    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }

    // Schedule next slide
    setTimeout(showSlides, 3500); // Change slide every 3 seconds
}

function changeSlide(n) {
    const slideshow = document.getElementById("slideshow");
    const slides = slideshow.getElementsByTagName("img");

    // Clear existing timeout to prevent multiple timeouts
    clearTimeout(window.slideTimeout);

    // Update slide index
    slideIndex += n;
    if (slideIndex >= slides.length) {
        slideIndex = 0;
    }
    if (slideIndex < 0) {
        slideIndex = slides.length - 1;
    }

    // Show the updated slide
    showSlides();
}

// Pause slideshow on hover
document.getElementById("slideshow").addEventListener("mouseenter", function() {
    clearTimeout(window.slideTimeout);
});

document.getElementById("slideshow").addEventListener("mouseleave", function() {
    window.slideTimeout = setTimeout(showSlides, 3500);
});
