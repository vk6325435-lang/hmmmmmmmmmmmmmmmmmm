/*=========================
AURA V2.5 FINAL
=========================*/

// Loader

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    }, 1800);

});

/*=========================
Typing Effect
=========================*/

const message =
`Hey Bestie ❤️

Happy Friendship Day!

Thank you for always being there for me.
Your friendship has filled my life with countless smiles,
beautiful memories and endless happiness.

No matter where life takes us,
you'll always remain one of the most special people in my life.

I hope our friendship keeps growing stronger with every passing year.

Thank you for being YOU. ❤️`;

const typing = document.getElementById("typing");

let index = 0;

function typeWriter() {

    if (index < message.length) {

        typing.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter, 35);

    }

}

setTimeout(typeWriter, 2200);

/*=========================
Music
=========================*/

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

musicBtn.onclick = () => {

    if (playing) {

        music.pause();

        musicBtn.innerHTML = "♫";

    } else {

        music.play();

        musicBtn.innerHTML = "❚❚";

    }

    playing = !playing;

};

/*=========================
Start Button
=========================*/

document.getElementById("startBtn").onclick = () => {

    window.scrollTo({

        top: window.innerHeight,

        behavior: "smooth"

    });

};
/*=========================
Floating Hearts
=========================*/

const heartContainer = document.getElementById("hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    heart.style.fontSize =
        (14 + Math.random() * 22) + "px";

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}

setInterval(createHeart, 350);

/*=========================
Background Particles
=========================*/

const particleBox = document.getElementById("particles");

for (let i = 0; i < 80; i++) {

    const p = document.createElement("div");

    p.className = "particle";

    p.style.left = Math.random() * 100 + "%";

    p.style.top = Math.random() * 100 + "%";

    p.style.animationDuration =
        (8 + Math.random() * 12) + "s";

    p.style.animationDelay =
        Math.random() * 5 + "s";

    particleBox.appendChild(p);

}

/*=========================
Friendship Timer
=========================*/

/*
👇 Apni friendship ki starting date yahan change kar dena.
Format:
YYYY-MM-DDTHH:MM:SS
*/

const startDate = new Date("2025-01-01T00:00:00");

function updateTimer() {

    const now = new Date();

    const diff = now - startDate;

    const days = Math.floor(diff / 86400000);

    const hours =
        Math.floor(diff / 3600000) % 24;

    const minutes =
        Math.floor(diff / 60000) % 60;

    const seconds =
        Math.floor(diff / 1000) % 60;

    document.getElementById("days").textContent = days;

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}

updateTimer();

setInterval(updateTimer, 1000);
/*=========================
Celebration
=========================*/

const celebrateBtn = document.getElementById("celebrateBtn");
const celebration = document.getElementById("celebration");

celebrateBtn.addEventListener("click", () => {

    celebration.classList.add("active");

    burstHearts();

});

/*=========================
Heart Burst
=========================*/

function burstHearts() {

    for (let i = 0; i < 120; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "❤️";

        heart.style.position = "fixed";
        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.fontSize = (16 + Math.random() * 22) + "px";
        heart.style.pointerEvents = "none";
        heart.style.zIndex = "9999";

        const angle = Math.random() * Math.PI * 2;
        const distance = 150 + Math.random() * 350;

        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;

        heart.animate([
            {
                transform: "translate(0,0) scale(.3)",
                opacity: 1
            },
            {
                transform: `translate(${x}px,${y}px) scale(1.5)`,
                opacity: 0
            }
        ], {
            duration: 2200,
            easing: "ease-out"
        });

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 2200);

    }

}

/*=========================
Close Celebration
=========================*/

celebration.addEventListener("click", () => {

    celebration.classList.remove("active");

});

/*=========================
Scroll Animation
=========================*/

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.animate([
                {
                    opacity: 0,
                    transform: "translateY(50px)"
                },
                {
                    opacity: 1,
                    transform: "translateY(0)"
                }
            ], {
                duration: 700,
                fill: "forwards"
            });

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll(".section,.hero-card").forEach(el => {

    observer.observe(el);

});

/*=========================
Console Message
=========================*/

console.log("%c❤️ Happy Friendship Day ❤️",
"font-size:24px;color:#ff4ecd;font-weight:bold;");

console.log("AURA V2.5 Final Loaded Successfully!");