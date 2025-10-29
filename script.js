const menuPaths = [
  "https://hiusi.b-cdn.net/assets/menu/Hiusi's%20Achievements/1.png",
  "https://hiusi.b-cdn.net/assets/menu/Hiusi's%20AI%20Laboratory/1.png",
  "https://hiusi.b-cdn.net/assets/menu/Hiusi's%20Friend%20group/1.png",
  "https://hiusi.b-cdn.net/assets/menu/Hiusi's%20Playroom/1.png",
  "https://hiusi.b-cdn.net/assets/menu/Hiusi's%20Shop/1.png",
  "https://hiusi.b-cdn.net/assets/menu/Hiusi's%20studyroom/1.png"
];

let index = 0;
const menuImg = document.getElementById('menuImage');

function cycleMenu() {
  gsap.to(menuImg, {opacity: 0, duration: 1, onComplete: () => {
    menuImg.src = menuPaths[index];
    gsap.to(menuImg, {opacity: 1, duration: 1});
    index = (index + 1) % menuPaths.length;
  }});
}

setInterval(cycleMenu, 4000);

// Hover bounce effect
document.querySelectorAll('.grid img').forEach(img => {
  img.addEventListener('mouseenter', () => gsap.to(img, {scale: 1.15, duration: 0.3}));
  img.addEventListener('mouseleave', () => gsap.to(img, {scale: 1, duration: 0.3}));
});
