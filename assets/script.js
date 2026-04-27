const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

const arrow_left = document.querySelector(".arrow_left");
const arrow_right = document.querySelector(".arrow_right");
const banner_img = document.querySelector(".banner-img");
const banner_tagLine = document.querySelector("#banner p");
const dots_container = document.querySelector(".dots");

let currentSlide = 0;

function updateSlide() {
	banner_img.src = `./assets/images/slideshow/${slides[currentSlide].image}`;
	banner_tagLine.innerHTML = slides[currentSlide].tagLine;
	updateDots();
}

function updateDots() {
    dots_container.innerHTML = "";
    
    slides.forEach((slide, index) => {
        const dot = document.createElement("div");
        dot.classList.add("dot");
        
        if (index === currentSlide) {
            dot.classList.add("dot_selected");
        }
        
        dots_container.appendChild(dot);
    });
}

arrow_left.addEventListener("click", () => {
	currentSlide = (currentSlide - 1 + slides.length) % slides.length;
	updateSlide();
});

arrow_right.addEventListener("click", () => {
	currentSlide = (currentSlide + 1) % slides.length;
	updateSlide();
});

updateSlide();