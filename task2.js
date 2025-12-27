let latestScroll = 0;
let ticking = false;

// Cache selectors ONCE
const sky = document.querySelector(".sky");
const stars = document.querySelector(".stars");
const cloudsFar = document.querySelector(".clouds.far");
const cloudsNear = document.querySelector(".clouds.near");
const mist = document.querySelector(".mist");
const back = document.querySelector(".mountains-back");
const mid = document.querySelector(".mountains-mid");
const front = document.querySelector(".mountains-front");
const fog = document.querySelector(".fog-ground");
const stones = document.querySelectorAll(".stone");
const birds = document.querySelectorAll(".bird");
const leaves = document.querySelectorAll(".leaf");
const sun = document.querySelector(".sun-glow");

function updateParallax() {
  const s = latestScroll;

  sky.style.transform = `translate3d(0, ${s * 0.03}px, 0)`;
  stars.style.transform = `translate3d(0, ${s * 0.01}px, 0)`;
  cloudsFar.style.transform = `translate3d(0, ${s * 0.08}px, 0)`;
  cloudsNear.style.transform = `translate3d(0, ${s * 0.15}px, 0)`;
  mist.style.transform = `translate3d(0, ${s * 0.2}px, 0)`;

  back.style.transform = `translate3d(0, ${s * 0.25}px, 0)`;
  mid.style.transform = `translate3d(0, ${s * 0.4}px, 0)`;
  front.style.transform = `translate3d(0, ${s * 0.55}px, 0)`;

  fog.style.transform = `translate3d(0, ${-s * 0.15}px, 0)`;

  stones.forEach((stone, i) => {
    const speed = [0.4, 0.6, 0.3, 0.5][i] || 0.4;
    const rot = [0.05, -0.07, 0.04, 0.06][i] || 0.05;
    stone.style.transform = `translate3d(0, ${-s * speed}px, 0) rotate(${s * rot}deg)`;
  });

  birds.forEach((bird, i) => {
    bird.style.transform = `translate3d(${s * (0.25 + i * 0.05)}px, 0, 0)`;
  });

  leaves.forEach((leaf, i) => {
    leaf.style.transform =
      `translate3d(${s * 0.04}px, ${s * (0.12 + i * 0.02)}px, 0) rotate(${s * 0.15}deg)`;
  });

  sun.style.transform = `translate3d(-50%, ${s * 0.1}px, 0)`;

  ticking = false;
}

window.addEventListener("scroll", () => {
  latestScroll = window.scrollY;

  if (!ticking) {
    window.requestAnimationFrame(updateParallax);
    ticking = true;
  }
});


