const pages = document.querySelectorAll(".page");
const nextButtons = document.querySelectorAll(".next");

const startBtn = document.getElementById("startBtn");
const music = document.getElementById("music");

const mirrorBtn = document.getElementById("mirrorBtn");
const mirrorText = document.getElementById("mirrorText");

const openLetter = document.getElementById("openLetter");
const letterText = document.getElementById("letterText");

let currentPage = 0;

function showPage(index){

pages[currentPage].classList.remove("active");

currentPage = index;

window.scrollTo({
top:0,
behavior:"smooth"
});

pages[currentPage].classList.add("active");

}

startBtn.addEventListener("click",()=>{

music.volume = 0.35;

music.play().catch(()=>{});

showPage(1);

});

nextButtons.forEach(button=>{

button.addEventListener("click",()=>{

showPage(currentPage+1);

});

});

mirrorBtn.addEventListener("click",()=>{

mirrorText.style.display="block";

mirrorBtn.style.display="none";

});

openLetter.addEventListener("click",()=>{

letterText.style.display="block";

openLetter.style.display="none";

letterText.scrollIntoView({

behavior:"smooth"

});

});

/* Плавное появление карточек */

const cards = document.querySelectorAll(".card");

cards.forEach((card,index)=>{

card.style.opacity="0";
card.style.transform="translateY(40px)";

setTimeout(()=>{

card.style.transition="1s";

card.style.opacity="1";
card.style.transform="translateY(0)";

},700+(index*250));

});

/* Фото */

const photos=document.querySelectorAll(".photo");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

});

photos.forEach(photo=>{

photo.style.opacity="0";
photo.style.transform="translateY(50px)";
photo.style.transition="1s";

observer.observe(photo);

});

/* Финальное фото */

const finalPhoto=document.querySelector(".finalPhoto");

finalPhoto.addEventListener("mouseenter",()=>{

finalPhoto.style.transform="scale(1.04)";

});

finalPhoto.addEventListener("mouseleave",()=>{

finalPhoto.style.transform="scale(1)";

});