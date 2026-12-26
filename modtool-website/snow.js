(() => {
  "use strict";

  // holidays.js decides the theme; the plain site has nothing falling.
  if (!document.documentElement.classList.contains("is-holiday")) return;

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  canvas.className = "snow";
  canvas.setAttribute("aria-hidden", "true");
  document.body.append(canvas);

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const tau = Math.PI * 2;
  let width = 0;
  let height = 0;
  let frame = 0;
  let previous = 0;
  let flakes = [];
  let sparks = [];

  // The pointer pushes nearby flakes aside and drags them along as it moves.
  const reach = 130;
  const pointer = { x: 0, y: 0, vx: 0, vy: 0, time: 0, active: false };

  // One soft-edged flake, drawn once and reused for every flake.
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 32;
  const spriteContext = sprite.getContext("2d");
  const glow = spriteContext.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, "rgba(255, 255, 255, 1)");
  glow.addColorStop(0.45, "rgba(255, 255, 255, 0.85)");
  glow.addColorStop(1, "rgba(255, 255, 255, 0)");
  spriteContext.fillStyle = glow;
  spriteContext.fillRect(0, 0, 32, 32);

  // holidays.js can replace the snow with other shapes: fewer, larger and tumbling.
  const shapes = window.MODTOOL_PARTICLES;
  const sprites = shapes || [sprite];

  function createFlake() {
    // Nearer flakes are larger, brighter and faster.
    const depth = Math.random() ** 1.8;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      sprite: sprites[Math.floor(Math.random() * sprites.length)],
      spin: shapes ? (Math.random() - 0.5) * 2.4 : 0,
      radius: shapes ? 3.5 + depth * 4.5 : 1.2 + depth * 2.8,
      alpha: shapes ? 0.45 + depth * 0.45 : 0.25 + depth * 0.5,
      speed: 18 + depth * 38,
      drift: 3 + depth * 7,
      sway: 6 + Math.random() * 12,
      swaySpeed: 0.3 + Math.random() * 0.6,
      phase: Math.random() * tau,
      vx: 0,
      vy: 0
    };
  }

  function draw(seconds) {
    context.clearRect(0, 0, width, height);
    for (const flake of flakes) {
      const x = flake.x + Math.sin(seconds * flake.swaySpeed + flake.phase) * flake.sway;
      context.globalAlpha = flake.alpha;
      context.save();
      context.translate(x, flake.y);
      context.rotate(flake.phase + seconds * flake.spin);
      context.drawImage(flake.sprite, -flake.radius, -flake.radius, flake.radius * 2, flake.radius * 2);
      context.restore();
    }
    for (const spark of sparks) {
      context.save();
      context.globalAlpha = Math.min(1, (1 - spark.age / spark.life) * 1.6);
      context.translate(spark.x, spark.y);
      context.rotate(spark.phase + spark.age * spark.spin);
      context.drawImage(spark.sprite, -spark.radius, -spark.radius, spark.radius * 2, spark.radius * 2);
      context.restore();
    }
  }

  function burst(x, y, amount, burstSprites = sprites) {
    if (motion.matches) return;
    const large = burstSprites !== sprites || shapes;
    for (let index = 0; index < amount; index += 1) {
      const angle = Math.random() * tau;
      const speed = 60 + Math.random() * 190;
      sparks.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 90,
        sprite: burstSprites[index % burstSprites.length],
        radius: (large ? 4.5 : 2) + Math.random() * 3,
        spin: (Math.random() - 0.5) * 10,
        phase: Math.random() * tau,
        age: 0,
        life: 0.9 + Math.random() * 0.8
      });
    }
    sparks = sparks.slice(-300);
  }
  window.MODTOOL_BURST = burst;

  function push(flake, seconds, elapsed) {
    const dx = flake.x + Math.sin(seconds * flake.swaySpeed + flake.phase) * flake.sway - pointer.x;
    const dy = flake.y - pointer.y;
    const distance = Math.hypot(dx, dy);
    if (distance >= reach) return;
    const strength = (1 - distance / reach) ** 2;
    const away = 900 * strength * elapsed;
    const along = 5 * strength * elapsed;
    flake.vx += (dx / (distance || 1)) * away + pointer.vx * along;
    flake.vy += (dy / (distance || 1)) * away + pointer.vy * along;
  }

  function movePointer(event) {
    const elapsed = (event.timeStamp - pointer.time) / 1000;
    const limit = (speed) => Math.max(-1500, Math.min(1500, speed));
    if (pointer.active && elapsed > 0 && elapsed < 0.1) {
      pointer.vx = limit((event.clientX - pointer.x) / elapsed);
      pointer.vy = limit((event.clientY - pointer.y) / elapsed);
    } else if (!pointer.active || elapsed >= 0.1) {
      pointer.vx = pointer.vy = 0;
    }
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.time = event.timeStamp;
    pointer.active = true;
  }

  function releasePointer() {
    pointer.active = false;
    pointer.vx = pointer.vy = 0;
  }

  function animate(now) {
    const elapsed = Math.min((now - (previous || now)) / 1000, 0.1);
    previous = now;
    const pointerFade = Math.exp(-8 * elapsed);
    const flakeFade = Math.exp(-2.2 * elapsed);
    pointer.vx *= pointerFade;
    pointer.vy *= pointerFade;
    for (const flake of flakes) {
      if (pointer.active) push(flake, now / 1000, elapsed);
      flake.vx *= flakeFade;
      flake.vy *= flakeFade;
      flake.x += (flake.drift + flake.vx) * elapsed;
      flake.y += (flake.speed + flake.vy) * elapsed;
      if (flake.y > height + 9) {
        flake.y = -9;
        flake.x = Math.random() * width;
        flake.vx = flake.vy = 0;
      }
      if (flake.x > width + 24) flake.x = -24;
      else if (flake.x < -24) flake.x = width + 24;
    }
    for (const spark of sparks) {
      const drag = Math.exp(-1.7 * elapsed);
      spark.vx *= drag;
      spark.vy = spark.vy * drag + 260 * elapsed;
      spark.x += spark.vx * elapsed;
      spark.y += spark.vy * elapsed;
      spark.age += elapsed;
    }
    sparks = sparks.filter((spark) => spark.age < spark.life);
    draw(now / 1000);
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    cancelAnimationFrame(frame);
    previous = 0;
    if (motion.matches) context.clearRect(0, 0, width, height);
    else if (!document.hidden) frame = requestAnimationFrame(animate);
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const oldWidth = width;
    const oldHeight = height;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    for (const flake of flakes) {
      flake.x *= width / (oldWidth || width);
      flake.y *= height / (oldHeight || height);
    }
    const limit = window.MODTOOL_PARTICLE_LIMIT || 90;
    const count = shapes
      ? Math.min(limit, Math.round((width * height * limit) / 990000))
      : Math.min(260, Math.round((width * height) / 4500));
    flakes.length = Math.min(flakes.length, count);
    while (flakes.length < count) flakes.push(createFlake());
    if (!motion.matches) draw(performance.now() / 1000);
  }

  window.addEventListener("pointermove", movePointer, { passive: true });
  window.addEventListener("click", (event) => {
    if (!event.target.closest?.("a, button")) burst(event.clientX, event.clientY, 12);
  });
  window.addEventListener("pointercancel", releasePointer);
  window.addEventListener("pointerup", (event) => {
    if (event.pointerType !== "mouse") releasePointer();
  });
  document.documentElement.addEventListener("pointerleave", releasePointer);
  window.addEventListener("blur", releasePointer);
  new ResizeObserver(resize).observe(canvas);
  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pagehide", () => cancelAnimationFrame(frame));
  window.addEventListener("pageshow", sync);
  resize();
  sync();
})();
