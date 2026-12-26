(() => {
  "use strict";

  const copyrightYear = document.getElementById("copyright-year");
  if (copyrightYear) copyrightYear.textContent = String(new Date().getFullYear());

  // Only public GitHub project URLs can activate repository and release links.
  function publicGitHubUrl(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" || url.hostname !== "github.com" || url.username || url.password) return "";
      if (url.search || url.hash || url.port) return "";
      if (!/^\/[a-z\d](?:[a-z\d-]*[a-z\d])?\/[a-z\d_.-]+(?:\/[^\s]*)?$/i.test(url.pathname)) return "";
      return url.href.replace(/\/$/, "");
    } catch {
      return "";
    }
  }

  function activateLinks(selector, url) {
    if (!url) return;
    document.querySelectorAll(selector).forEach((link) => {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.removeAttribute("aria-disabled");
      link.removeAttribute("role");
      link.removeAttribute("title");
    });
  }

  const config = window.MODTOOL_CONFIG || {};
  const repositoryUrl = publicGitHubUrl(config.repositoryUrl);
  const releaseUrl = publicGitHubUrl(config.releaseUrl) || (repositoryUrl ? `${repositoryUrl}/releases/latest` : "");

  activateLinks(".repository-link", repositoryUrl);
  activateLinks(".download-link", releaseUrl);

  // Total downloads across every published release. Stays hidden if GitHub is unavailable.
  async function showDownloadCount() {
    const item = document.getElementById("download-count");
    const repository = config.downloadsRepository;
    if (!item || !/^[\w-]+\/[\w.-]+$/.test(repository || "")) return;
    try {
      const response = await fetch(`https://api.github.com/repos/${repository}/releases?per_page=100`);
      if (!response.ok) return;
      const releases = await response.json();
      const total = releases
        .flatMap((release) => release.assets)
        .reduce((sum, asset) => sum + asset.download_count, 0);
      item.querySelector("span").textContent = `${total.toLocaleString("en-US")} ${total === 1 ? "download" : "downloads"}`;
      item.hidden = false;
    } catch {
      // The count is optional; the download buttons work without it.
    }
  }
  showDownloadCount();

  const header = document.querySelector(".site-header");
  if (header) {
    const updateHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    window.addEventListener("scroll", updateHeader, { passive: true });
    window.addEventListener("pageshow", updateHeader);
    updateHeader();
  }

  const canvas = document.getElementById("plasma-wave");
  const context = canvas?.getContext("2d");
  if (!context) return;

  const buffer = document.createElement("canvas");
  const ink = buffer.getContext("2d");
  if (!ink) return;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const tau = Math.PI * 2;
  let width = 0;
  let height = 0;
  let frame = 0;
  let previousFrame = 0;
  let onScreen = true;
  let gradient;
  const startedAt = performance.now();

  function drawWave(time) {
    if (!width || !height) return;
    ink.clearRect(0, 0, width, height);
    ink.strokeStyle = gradient;
    ink.lineWidth = 0.8;

    const strands = width < 600 ? 34 : 48;
    for (let band = 0; band < 2; band += 1) {
      ink.globalAlpha = band ? 0.52 : 1;
      for (let strand = 0; strand < strands; strand += 1) {
        const spread = strand / (strands - 1) - 0.5;
        ink.beginPath();
        for (let x = 0; x <= width + 6; x += 6) {
          const u = x / width;
          const phase = u * tau * (band ? 0.93 : 1.08);
          const crest = Math.sin(phase + time * (band ? 0.18 : -0.23) + spread * 2.3 + band * 2.2);
          const ripple = Math.sin(u * tau * 2.1 + time * 0.13 + spread * 1.4);
          const y = height * (0.66 + crest * 0.2 + ripple * 0.045 + spread * 0.17);
          if (x === 0) ink.moveTo(x, y);
          else ink.lineTo(x, y);
        }
        ink.stroke();
      }
    }
    ink.globalAlpha = 1;

    context.clearRect(0, 0, width, height);
    context.globalAlpha = 0.9;
    context.filter = "blur(14px)";
    context.drawImage(buffer, 0, 0, width, height);
    context.filter = "none";
    context.globalAlpha = 0.85;
    context.drawImage(buffer, 0, 0, width, height);
    context.globalAlpha = 1;
  }

  function animate(now) {
    frame = 0;
    if (!onScreen || document.hidden || motion.matches) return;
    if (now - previousFrame >= 1000 / 30) {
      drawWave((now - startedAt) / 1000);
      previousFrame = now;
    }
    frame = requestAnimationFrame(animate);
  }

  function syncAnimation() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    if (motion.matches) drawWave(0);
    else if (onScreen && !document.hidden) frame = requestAnimationFrame(animate);
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = bounds.width;
    height = bounds.height;
    canvas.width = buffer.width = Math.round(width * ratio);
    canvas.height = buffer.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    ink.setTransform(ratio, 0, 0, ratio, 0, 0);

    gradient = ink.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, "rgba(255, 255, 255, 0)");
    gradient.addColorStop(0.16, "rgba(255, 255, 255, 0.36)");
    gradient.addColorStop(0.4, "rgba(255, 255, 255, 0.4)");
    gradient.addColorStop(0.66, "rgba(255, 255, 255, 0.38)");
    gradient.addColorStop(0.85, "rgba(255, 255, 255, 0.32)");
    gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
    drawWave(motion.matches ? 0 : (performance.now() - startedAt) / 1000);
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    syncAnimation();
  }).observe(canvas);
  motion.addEventListener("change", syncAnimation);
  document.addEventListener("visibilitychange", syncAnimation);
  window.addEventListener("pagehide", () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  });
  window.addEventListener("pageshow", syncAnimation);
  resize();
  syncAnimation();
})();
