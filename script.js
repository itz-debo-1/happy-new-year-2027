// Page 1: collect the visitor's name and pass it to the greeting page.
const nameForm = document.querySelector("#name-form");

if (nameForm) {
  const nameInput = document.querySelector("#visitor-name");
  const errorMessage = document.querySelector("#error-message");

  nameForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();

    if (!name) {
      errorMessage.textContent = "Please enter your name first.";
      nameInput.focus();
      return;
    }

    // sessionStorage keeps the name for this browser tab/session.
    sessionStorage.setItem("newYearGuestName", name);
    window.location.href = "greeting.html";
  });

  nameInput.addEventListener("input", () => {
    errorMessage.textContent = "";
  });
}

// Page 2: safely display the name as text, not as HTML.
const guestName = document.querySelector("#guest-name");

if (guestName) {
  const savedName = sessionStorage.getItem("newYearGuestName");
  guestName.textContent = savedName || "Friend";
}

// Lightweight fireworks canvas animation.
const canvas = document.querySelector("#fireworks");

if (canvas) {
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let particles = [];
  let lastBurst = 0;

  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function launchFirework(x, y) {
    const colors = ["#ffe8ae", "#f5d58a", "#f3a7a0", "#a9b9ff", "#ffffff"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const count = 42 + Math.floor(Math.random() * 22);

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count;
      const speed = 1.1 + Math.random() * 3.1;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: 0.009 + Math.random() * 0.012,
        radius: 1 + Math.random() * 1.7,
        color
      });
    }
  }

  function animate(time) {
    ctx.clearRect(0, 0, width, height);

    if (time - lastBurst > 850) {
      launchFirework(
        width * (0.15 + Math.random() * 0.7),
        height * (0.12 + Math.random() * 0.48)
      );
      lastBurst = time;
    }

    particles = particles.filter(p => p.alpha > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.018;
      p.vx *= 0.992;
      p.alpha -= p.decay;

      ctx.globalAlpha = Math.max(p.alpha, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(animate);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  launchFirework(width * 0.5, height * 0.25);
  requestAnimationFrame(animate);

  const celebrateButton = document.querySelector("#celebrate-button");
  if (celebrateButton) {
    celebrateButton.addEventListener("click", () => {
      launchFirework(width * 0.28, height * 0.35);
      launchFirework(width * 0.72, height * 0.3);
      launchFirework(width * 0.5, height * 0.18);
    });
  }
}
