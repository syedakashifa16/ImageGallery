// ============================
// Select Elements
// ============================

const images = document.querySelectorAll(".gallery .image");
const filterButtons = document.querySelectorAll(".buttons button");

const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

const search = document.getElementById("search");
const themeBtn = document.getElementById("theme");

let currentIndex = 0;

// ============================
// Open Lightbox
// ============================

images.forEach((image, index) => {

    image.addEventListener("click", () => {

        currentIndex = index;

        lightboxImage.src = image.querySelector("img").src;

        lightbox.classList.add("show");

    });

});

// ============================
// Close Lightbox
// ============================

closeBtn.addEventListener("click", () => {

    lightbox.classList.remove("show");

});

// ============================
// Next Image
// ============================

nextBtn.addEventListener("click", () => {

    currentIndex++;

    if (currentIndex >= images.length) {

        currentIndex = 0;

    }

    lightboxImage.src = images[currentIndex].querySelector("img").src;

    animateImage();

});

// ============================
// Previous Image
// ============================

prevBtn.addEventListener("click", () => {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = images.length - 1;

    }

    lightboxImage.src = images[currentIndex].querySelector("img").src;

    animateImage();

});

// ============================
// Close When Clicking Outside
// ============================

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.classList.remove("show");

    }

});

// ============================
// Filter Images
// ============================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        images.forEach(image => {

            if (filter === "all" || image.classList.contains(filter)) {

                image.classList.remove("hide");

            }

            else {

                image.classList.add("hide");

            }

        });

    });

});

// ============================
// Keyboard Support
// ============================

document.addEventListener("keydown", (e) => {

    if (!lightbox.classList.contains("show")) return;

    if (e.key === "ArrowRight") {

        nextBtn.click();

    }

    if (e.key === "ArrowLeft") {

        prevBtn.click();

    }

    if (e.key === "Escape") {

        lightbox.classList.remove("show");

    }

});

// ============================
// Search Images
// ============================

search.addEventListener("input", () => {

    let value = search.value.toLowerCase();

    images.forEach(image => {

        let name = image.dataset.name.toLowerCase();

        if (name.includes(value)) {

            image.classList.remove("hide");

        }

        else {

            image.classList.add("hide");

        }

    });

});

// ============================
// Favorite Button
// ============================

document.querySelectorAll(".heart").forEach(heart => {

    heart.addEventListener("click", (e) => {

        e.stopPropagation();

        heart.classList.toggle("liked");

    });

});

// ============================
// Dark Mode
// ============================

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeBtn.innerHTML = "☀ Light Mode";

    }

    else {

        themeBtn.innerHTML = "🌙 Dark Mode";

    }

});

// ============================
// Fade Animation
// ============================

function animateImage() {

    lightboxImage.style.animation = "none";

    lightboxImage.offsetHeight;

    lightboxImage.style.animation = "fadeImage .4s ease";

}