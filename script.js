// =========================
// MUSIC
// =========================

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

// Enter Website

document.getElementById("enterBtn").addEventListener("click", function () {

    document.getElementById("welcomePopup").style.display = "none";

    document.getElementById("mainContent").style.display = "block";

    bgMusic.play().then(() => {

        musicBtn.innerHTML = "⏸ Pause Music";

    }).catch((err) => {

        console.log(err);

    });

});

// Play / Pause Music

musicBtn.addEventListener("click", function () {

    if (bgMusic.paused) {

        bgMusic.play();

        musicBtn.innerHTML = "⏸ Pause Music";

    } else {

        bgMusic.pause();

        musicBtn.innerHTML = "🎵 Play Music";

    }

});
// =========================
// FLOATING HEARTS
// =========================

const heartContainer = document.getElementById("heart-container");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (20 + Math.random() * 20) + "px";

    heart.style.animationDuration = (4 + Math.random() * 4) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);

}

setInterval(createHeart, 400);
// =========================
// LOVE COUNTER
// =========================

const loveDate = new Date("2026-03-18T00:00:00");

function updateLoveCounter() {

    const now = new Date();

    const diff = now - loveDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

updateLoveCounter();

setInterval(updateLoveCounter, 1000);
// =========================
// PHOTO GALLERY
// =========================

const galleryImage = document.getElementById("galleryImage");

const caption = document.getElementById("imageCaption");

const images = [

    {
        src:"photo1.jpg",
        text:"Our First Beautiful Memory ❤️"
    },

    {
        src:"photo2.jpg",
        text:"Together Forever 💕"
    }

];

let currentImage = 0;

document.getElementById("nextBtn").addEventListener("click",function(){

    currentImage++;

    if(currentImage >= images.length){

        currentImage = 0;

    }

    changeImage();

});

document.getElementById("prevBtn").addEventListener("click",function(){

    currentImage--;

    if(currentImage < 0){

        currentImage = images.length-1;

    }

    changeImage();

});

function changeImage(){

    galleryImage.style.opacity = 0;

    setTimeout(function(){

        galleryImage.src = images[currentImage].src;

        caption.innerHTML = images[currentImage].text;

        galleryImage.style.opacity = 1;

    },300);

}
// =========================
// LOVE REASONS
// =========================

const reasons = [

"Because your smile makes my whole world brighter ❤️",

"Because you always make me feel special 💕",

"Because your happiness means everything to me 🌸",

"Because every moment with you becomes beautiful ✨",

"Because your eyes are my favorite place to get lost ❤️",

"Because you support me in every situation 🤍",

"Because you make me laugh even on difficult days 😊",

"Because you understand me better than anyone 💖",

"Because every dream feels complete with you 🌹",

"Because I want to spend forever with you ❤️"

];

let reasonIndex = 0;

const reasonTitle = document.getElementById("reasonTitle");
const reasonText = document.getElementById("reasonText");
const nextReason = document.getElementById("nextReason");

nextReason.addEventListener("click", function(){

    reasonIndex++;

    if(reasonIndex >= reasons.length){

        reasonIndex = 0;

    }

    reasonTitle.innerHTML = "❤️ Reason #" + (reasonIndex + 1);

    reasonText.style.opacity = 0;

    setTimeout(function(){

        reasonText.innerHTML = reasons[reasonIndex];

        reasonText.style.opacity = 1;

    },200);

});
// =========================
// GIFT SURPRISE
// =========================

const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");

giftBox.addEventListener("click", function(){

    giftBox.innerHTML = "💝";

    giftMessage.style.display = "block";

});
// =========================
// ARE YOU ANGRY?
// =========================

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const forgiveMessage = document.getElementById("forgiveMessage");

yesBtn.addEventListener("click", function(){

    forgiveMessage.style.display = "block";

});

noBtn.addEventListener("mouseover", function(){

    const area = document.querySelector(".angry-buttons");

    const maxX = area.clientWidth - noBtn.offsetWidth;

    const maxY = area.clientHeight - noBtn.offsetHeight;

    const randomX = Math.random() * maxX;

    const randomY = Math.random() * maxY;

    noBtn.style.left = randomX + "px";

    noBtn.style.top = randomY + "px";

});
// =========================
// FINAL PROPOSAL
// =========================

const foreverBtn = document.getElementById("foreverBtn");
const hugBtn = document.getElementById("hugBtn");
const proposalMessage = document.getElementById("proposalMessage");

foreverBtn.addEventListener("click", function(){

    proposalMessage.style.display = "block";

    startFireworks();

});

hugBtn.addEventListener("click", function(){

    alert("🤗 Sending you the biggest hug! ❤️");

});

// =========================
// FIREWORKS
// =========================

function startFireworks(){

    const container = document.getElementById("fireworksContainer");

    const emojis = ["✨","🎉","💖","❤️","🌸","🎊"];

    for(let i=0;i<60;i++){

        const fire = document.createElement("span");

        fire.className = "firework";

        fire.innerHTML = emojis[Math.floor(Math.random()*emojis.length)];

        fire.style.left = Math.random()*100 + "%";

        fire.style.top = Math.random()*100 + "%";

        fire.style.fontSize = (20 + Math.random()*20) + "px";

        container.appendChild(fire);

        setTimeout(function(){

            fire.remove();

        },2000);

    }

}
// =========================
// LOVE LETTER
// =========================

const openLetter = document.getElementById("openLetter");
const letterPopup = document.getElementById("letterPopup");
const closeLetter = document.getElementById("closeLetter");

openLetter.addEventListener("click", function(){

    letterPopup.style.display = "flex";

});

closeLetter.addEventListener("click", function(){

    letterPopup.style.display = "none";

});

window.addEventListener("click", function(e){

    if(e.target == letterPopup){

        letterPopup.style.display = "none";

    }

});

// =========================
// BACK TO TOP
// =========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function(){

    if(window.scrollY > 300){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// =========================
// SCROLL REVEAL
// =========================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:0.15});

sections.forEach(section=>{

observer.observe(section);

});