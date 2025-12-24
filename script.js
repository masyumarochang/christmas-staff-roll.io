const bgm = document.getElementById("bgm");
const btn = document.getElementById("bgm-toggle");
const guide = document.getElementById("scroll-guide");

btn.addEventListener("click",() =>{
    if (bgm.paused) {
        bgm.currentTime = 0;
        bgm.play();
        btn.textContent = "x";
        guide.style.opacity = "1";
    } else {
        bgm.pause();
        btn.textContent = "♪"
    }
});

const fades = document.querySelectorAll(".fade");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    { threshold: 0.3}
);

fades.forEach(el => observer.observe(el));

const hour = new Date().getHours();
const body = document.body;

if (hour >= 5 && hour < 10) {
    body.classList.add("morning");
} else if (hour >= 10 && hour < 16) {
    body.classList.add("day")
} else if (hour >= 16 && hour < 18) {
    body.classList.add("evening");
} else {
    body.classList.add("night");
}

const snowContainer = document.createElement("div");
snowContainer.style.position = "fixed";
snowContainer.style.top = "0";
snowContainer.style.left = "0";
snowContainer.style.width = "100%";
snowContainer.style.height = "100%";
snowContainer.style.pointerEvents = "none";
snowContainer.style.overflow = "hidden";
snowContainer.style.zIndex = "0";
document.body.appendChild(snowContainer);

const SNOW_COUNT = 40;

for (let i = 0; i < SNOW_COUNT; i++) {
  const snow = document.createElement("span");

  const size = Math.random() * 4 + 2;
  const startX = Math.random() * window.innerWidth;
  const duration = Math.random() * 10 + 10;
  const delay = Math.random() * -20;

  snow.style.position = "absolute";
  snow.style.top = "-10px";
  snow.style.left = `${startX}px`;
  snow.style.width = `${size}px`;
  snow.style.height = `${size}px`;
  snow.style.background = "rgba(255,255,255,0.8)";
  snow.style.borderRadius = "50%";
  snow.style.filter = "blur(0.5px)";
  snow.style.animation = `fall ${duration}s linear ${delay}s infinite`;

  snowContainer.appendChild(snow);
}

const style = document.createElement("style");
style.textContent = `
@keyframes fall {
  0% {
    transform: translateY(0) translateX(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  100% {
    transform: translateY(110vh) translateX(40px);
    opacity: 0;
  }
}
`;
document.head.appendChild(style);

let maxScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll > maxScroll) {
    maxScroll = currentScroll;
  } else {
    window.scrollTo(0, maxScroll);
  }
});

const staffSection = document.querySelector(".staff-roll");
const staffLines = staffSection.querySelectorAll(".fade");

staffLines.forEach((line, index) => {
  let delay = index * 1200; 

  if (index === staffLines.length - 1) {
    delay += 1500;
  }

  setTimeout(() => {
    line.classList.add("show");
  }, delay);
});

