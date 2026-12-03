/* Animated starfield: three parallax layers, twinkling and shooting stars. */
(() => {
  const canvas = document.getElementById("space");
  const ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const COLORS = ["#ece6d9", "#ece6d9", "#ffffff", "#f3d2bf"]; // cream stars, a few warm ones
  let w, h, dpr, stars = [], shooting = [], mouse = { x: 0, y: 0 }, cur = { x: 0, y: 0 };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round((w * h) / 4200);
    stars = Array.from({ length: count }, () => {
      const depth = Math.random() ** 2;            // most stars are far away (small, slow)
      return {
        x: Math.random() * w, y: Math.random() * h * 1.6, depth,
        r: 0.3 + depth * 1.5,
        color: COLORS[(Math.random() * COLORS.length) | 0],
        phase: Math.random() * Math.PI * 2, speed: 0.5 + Math.random() * 1.5,
      };
    });
  }

  function spawnShootingStar() {
    shooting.push({ x: Math.random() * w * 0.8 + w * 0.2, y: Math.random() * h * 0.4, vx: -(6 + Math.random() * 5), vy: 2.5 + Math.random() * 2, life: 1 });
    setTimeout(spawnShootingStar, 7000 + Math.random() * 9000);
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    cur.x += (mouse.x - cur.x) * 0.05;
    cur.y += (mouse.y - cur.y) * 0.05;
    const scroll = scrollY;
    for (const s of stars) {
      const px = s.x + cur.x * s.depth * 18;
      let py = (s.y - scroll * (0.05 + s.depth * 0.25) + cur.y * s.depth * 18) % (h * 1.6);
      if (py < 0) py += h * 1.6;
      if (py > h) continue;
      const tw = reduced ? 1 : 0.55 + 0.45 * Math.sin(t * 0.001 * s.speed + s.phase);
      ctx.globalAlpha = (0.25 + s.depth * 0.55) * tw;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(px, py, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const s of shooting) {
      const grad = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 14, s.y - s.vy * 14);
      grad.addColorStop(0, `rgba(236,230,217,${s.life * 0.8})`);
      grad.addColorStop(1, "rgba(236,230,217,0)");
      ctx.globalAlpha = 1;
      ctx.strokeStyle = grad; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 14, s.y - s.vy * 14); ctx.stroke();
      s.x += s.vx; s.y += s.vy; s.life -= 0.012;
    }
    shooting = shooting.filter((s) => s.life > 0);
    ctx.globalAlpha = 1;
    if (!reduced) requestAnimationFrame(draw);
  }

  addEventListener("resize", resize);
  addEventListener("mousemove", (e) => { mouse.x = e.clientX / w - 0.5; mouse.y = e.clientY / h - 0.5; });
  if (reduced) addEventListener("scroll", () => draw(0), { passive: true });
  resize();
  requestAnimationFrame(draw);
  if (!reduced) setTimeout(spawnShootingStar, 4000);
})();
