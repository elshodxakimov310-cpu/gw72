
/* =====================================
   BARBER KING — JAVASCRIPT
===================================== */

// PAGE BOOK ANIMATION

const pages = [...document.querySelectorAll(".page")];
const pageButtons = document.querySelectorAll("[data-page]");
const counter = document.getElementById("currentPage");

let current = 0;
let changing = false;

function openPage(pageName) {
    const next = pages.findIndex(page => page.id === pageName);

    if (next === -1 || next === current || changing) return;

    changing = true;

    const oldPage = pages[current];
    const newPage = pages[next];

    oldPage.classList.remove("active");
    oldPage.classList.add("turn-out");

    newPage.classList.add("turn-in");

    setTimeout(() => {
        oldPage.classList.remove("turn-out");
        newPage.classList.remove("turn-in");
        newPage.classList.add("active");

        current = next;

        counter.textContent =
            String(current + 1).padStart(2, "0");

        pageButtons.forEach(button => {
            button.classList.toggle(
                "selected",
                button.dataset.page === pageName
            );
        });

        changing = false;
    }, 800);
}

// MENU BUTTONS

pageButtons.forEach(button => {
    button.addEventListener("click", () => {
        openPage(button.dataset.page);
    });
});

// NEXT PAGE

document.getElementById("nextPage").addEventListener("click", () => {
    const next = (current + 1) % pages.length;
    openPage(pages[next].id);
});

// PREVIOUS PAGE

document.getElementById("prevPage").addEventListener("click", () => {
    const previous = (current - 1 + pages.length) % pages.length;
    openPage(pages[previous].id);
});

// =====================================
// FULL SCREEN BACKGROUND SLIDER
// =====================================

const background = document.querySelector(".background");

const backgroundImages = [
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=2000&q=90",

    "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=2000&q=90",

    "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=2000&q=90",

    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2000&q=90"
];

// Rasmlarni oldindan yuklash

backgroundImages.forEach(src => {
    const img = new Image();
    img.src = src;
});

let backgroundIndex = 0;

function changeBackground() {
    background.classList.add("fade");

    setTimeout(() => {
        backgroundIndex =
            (backgroundIndex + 1) % backgroundImages.length;

        background.style.backgroundImage = `
            linear-gradient(
                90deg,
                rgba(0,0,0,.88),
                rgba(0,0,0,.58),
                rgba(0,0,0,.25)
            ),
            url("${backgroundImages[backgroundIndex]}")
        `;

        background.classList.remove("fade");

    }, 1000);
}

setInterval(changeBackground, 5000);

// =====================================
// CENTER BARBER IMAGE SLIDER
// =====================================

const barberImages = [
    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=800&q=85",

    "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=85",

    "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=85",

    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=85"
];

let slide = 0;

const sliderImage = document.getElementById("sliderImage");
const slideNumber = document.getElementById("slideNumber");

barberImages.forEach(src => {
    const img = new Image();
    img.src = src;
});

sliderImage.style.backgroundImage =
    `url("${barberImages[0]}")`;

function changeSlide() {
    sliderImage.classList.add("fade");

    setTimeout(() => {
        slide = (slide + 1) % barberImages.length;

        sliderImage.style.backgroundImage =
            `url("${barberImages[slide]}")`;

        slideNumber.textContent =
            `0${slide + 1} / 0${barberImages.length}`;

        sliderImage.classList.remove("fade");

    }, 500);
}

setInterval(changeSlide, 4000);

// INITIAL MENU

pageButtons.forEach(button => {
    button.classList.toggle(
        "selected",
        button.dataset.page === "home"
    );
});

/* =====================================
   INNER PAGES BACKGROUND SLIDER
   HOME SAHIFASIGA TEGMAYDI
===================================== */

const innerPages = [
    document.getElementById("services"),
    document.getElementById("about"),
    document.getElementById("contact")
];

const innerImages = [
    "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=2000&q=90",

    "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=2000&q=90",

    "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2000&q=90",

    "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=2000&q=90"
];

// Rasmlarni oldindan yuklash
innerImages.forEach(src => {
    const img = new Image();
    img.src = src;
});

// Har bir sahifaga alohida fon
innerPages.forEach((page, index) => {
    page.classList.add("photo-bg");

    page.dataset.bgIndex = index;

    page.style.setProperty(
        "--page-photo",
        `url("${innerImages[index]}")`
    );
});

// Rasmlarni avtomatik almashtirish
setInterval(() => {

    innerPages.forEach(page => {

        page.classList.add("bg-fade");

        setTimeout(() => {

            let index = Number(page.dataset.bgIndex);

            index = (index + 1) % innerImages.length;

            page.dataset.bgIndex = index;

            page.style.setProperty(
                "--page-photo",
                `url("${innerImages[index]}")`
            );

            page.classList.remove("bg-fade");

        }, 700);

    });

}, 5000);
