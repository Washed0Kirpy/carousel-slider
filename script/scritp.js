const slides = document.querySelector(".slides");
const slide = document.querySelectorAll(".slide");

const nextBtn = document.querySelector(".right");
const prevBtn = document.querySelector(".left");

let index = 0;
let autoSlide;

function showSlide(i) {

if (i >= slide.length) index = 0;
else if (i < 0) index = slide.length - 1;
else index = i;

slides.style.transform = `translateX(-${index * 100}%)`;

}

nextBtn.addEventListener("click", () => {
showSlide(index + 1);
resetAutoSlide();
});

prevBtn.addEventListener("click", () => {
showSlide(index - 1);
resetAutoSlide();
});

function startAutoSlide() {

autoSlide = setInterval(() => {
showSlide(index + 1);
}, 3000);

}

function resetAutoSlide() {

clearInterval(autoSlide);
startAutoSlide();

}

document.querySelector(".carousel").addEventListener("mouseenter", () => {
clearInterval(autoSlide);
});

document.querySelector(".carousel").addEventListener("mouseleave", () => {
startAutoSlide();
});

startAutoSlide();