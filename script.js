const tabs = document.querySelectorAll(".tab");
const guides = document.querySelectorAll(".guide");
const topBtn = document.getElementById("topBtn");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.target;

    tabs.forEach((t) => t.classList.remove("active"));
    guides.forEach((g) => g.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(target).classList.add("active");

    document.getElementById("guides").scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    burstStars(window.innerWidth / 2, 140);
  });
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    topBtn.classList.add("show");
  } else {
    topBtn.classList.remove("show");
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });

  burstStars(60, window.innerHeight - 60);
});

/* فتح الصورة بالحجم الكامل */
const viewer = document.getElementById("imageViewer");
const viewerImg = document.getElementById("viewerImage");
const closeViewer = document.getElementById("closeViewer");

document.querySelectorAll(".phone img").forEach((img) => {
  img.addEventListener("click", () => {
    viewerImg.src = img.src;
    viewer.classList.add("show");
  });
});

closeViewer.addEventListener("click", () => {
  viewer.classList.remove("show");
});

viewer.addEventListener("click", (e) => {
  if (e.target === viewer) {
    viewer.classList.remove("show");
  }
});

/* خلفية نجوم تفاعلية */
const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

canvas.id = "starsCanvas";
document.body.prepend(canvas);

const stars = [];
const shootingStars = [];
const mouse = {
  x: -9999,
  y: -9999,
};

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function createStars() {
  stars.length = 0;

  const count = Math.min(150, Math.floor(window.innerWidth / 7));

  for (let i = 0; i < count; i++) {
    stars.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      baseX: 0,
      baseY: 0,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      alpha: Math.random() * 0.8 + 0.2,
      twinkle: Math.random() * 0.04 + 0.01,
    });
  }

  stars.forEach((star) => {
    star.baseX = star.x;
    star.baseY = star.y;
  });
}

createStars();
window.addEventListener("resize", createStars);

window.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

window.addEventListener("mouseleave", () => {
  mouse.x = -9999;
  mouse.y = -9999;
});

window.addEventListener("click", (e) => {
  burstStars(e.clientX, e.clientY);
});

function drawStar(star) {
  ctx.beginPath();
  ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(180, 235, 255, ${star.alpha})`;
  ctx.shadowBlur = 10;
  ctx.shadowColor = "rgba(0, 213, 255, .85)";
  ctx.fill();
  ctx.shadowBlur = 0;
}

function updateStar(star) {
  const dx = star.x - mouse.x;
  const dy = star.y - mouse.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  const repelRadius = 120;

  if (distance < repelRadius) {
    const force = (repelRadius - distance) / repelRadius;
    const angle = Math.atan2(dy, dx);

    star.x += Math.cos(angle) * force * 5;
    star.y += Math.sin(angle) * force * 5;
  } else {
    star.x += (star.baseX - star.x) * 0.015;
    star.y += (star.baseY - star.y) * 0.015;
  }

  star.baseX += star.vx;
  star.baseY += star.vy;

  if (star.baseX < 0) star.baseX = canvas.width;
  if (star.baseX > canvas.width) star.baseX = 0;
  if (star.baseY < 0) star.baseY = canvas.height;
  if (star.baseY > canvas.height) star.baseY = 0;

  star.alpha += star.twinkle;
  if (star.alpha >= 1 || star.alpha <= 0.25) {
    star.twinkle *= -1;
  }
}

function createShootingStar() {
  shootingStars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height * 0.45,
    len: Math.random() * 90 + 80,
    speed: Math.random() * 8 + 8,
    alpha: 1,
  });
}

setInterval(() => {
  if (Math.random() > 0.35) {
    createShootingStar();
  }
}, 1800);

function drawShootingStars() {
  for (let i = shootingStars.length - 1; i >= 0; i--) {
    const s = shootingStars[i];

    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.lineTo(s.x - s.len, s.y + s.len * 0.45);
    ctx.strokeStyle = `rgba(120, 220, 255, ${s.alpha})`;
    ctx.lineWidth = 2;
    ctx.shadowBlur = 18;
    ctx.shadowColor = "rgba(0, 213, 255, .9)";
    ctx.stroke();
    ctx.shadowBlur = 0;

    s.x += s.speed;
    s.y -= s.speed * 0.28;
    s.alpha -= 0.015;

    if (s.alpha <= 0 || s.x > canvas.width + 200) {
      shootingStars.splice(i, 1);
    }
  }
}

function burstStars(x, y) {
  for (let i = 0; i < 22; i++) {
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * 90 + 30;

    stars.push({
      x,
      y,
      baseX: x + Math.cos(angle) * distance,
      baseY: y + Math.sin(angle) * distance,
      r: Math.random() * 2.2 + 0.8,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      alpha: 1,
      twinkle: -0.025,
    });

    setTimeout(() => {
      if (stars.length > 180) {
        stars.splice(0, stars.length - 150);
      }
    }, 700);
  }
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  stars.forEach((star) => {
    updateStar(star);
    drawStar(star);
  });

  drawShootingStars();

  requestAnimationFrame(animateStars);
}

animateStars();