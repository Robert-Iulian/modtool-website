(() => {
  "use strict";

  const tau = Math.PI * 2;
  const folder = new URL(".", document.currentScript.src).href;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /*
   * Holidays, chosen by date. "from" and "to" are month * 100 + day, both included.
   * Each starts while people prepare for it and ends just after the last festive day.
   * Cars: file, picture height at 480 px wide, then wheel positions in the same pixels
   * (rear center x, front center x, center y, rim radius).
   * Eyes, for blinking: picture width at 244 px tall, left x, right x, y, half width, half height, skin.
   * The prop stands in the Licenses panel: file, click trick, then the shapes that fly out.
   */
  const holidays = {
    christmas: {
      // From the first of December, when the lights go up, until New Year takes over.
      label: "Christmas", from: 1201, to: 1228,
      wire: ["#3d4a40"],
      ornaments: [
        ["bulb", "255, 72, 72"], ["bauble", "255, 196, 64"], ["bulb", "64, 214, 120"], ["cane", "255, 84, 84"],
        ["bulb", "84, 156, 255"], ["star", "255, 206, 92"], ["bulb", "255, 120, 200"], ["bauble", "90, 170, 255"]
      ],
      cars: [
        ["car-red", 191, 102.3, 380.3, 155, 30],
        ["car-blue", 229, 91.6, 388.6, 188.8, 33.5],
        ["car-yellow", 186, 86.8, 389.6, 145.9, 32.5]
      ],
      mascot: "snowman", says: "Stay frosty!", eyes: [200, 90.2, 130.2, 71.5, 7.4, 9, "#faf0e2"],
      prop: ["gifts", "rattle", [["confetti", "#ffce5c"], ["streamer", "#ff5a5a"], ["star", "#ffce5c"], ["confetti", "#5fd68b"], ["heart", "#ff82aa"]]]
    },
    newyear: {
      // Until Epiphany and St. John's Day, the end of the winter holidays.
      label: "New Year", from: 1229, to: 107,
      wire: ["#5a5140"],
      ornaments: [
        ["star", "255, 206, 92"], ["bauble", "225, 230, 242"], ["glass", "255, 214, 110"],
        ["bulb", "255, 170, 60"], ["star", "232, 236, 245"], ["bauble", "255, 190, 70"]
      ],
      particles: [
        ["confetti", "#ffce5c"], ["confetti", "#5c9dff"], ["streamer", "#ff6b6b"], ["star", "#ffce5c"],
        ["confetti", "#5fd68b"], ["streamer", "#e8ecf5"]
      ],
      cars: [["car-newyear", 212, 105.2, 382.2, 170.4, 30.7]],
      mascot: "mascot-newyear", says: "Cheers!", trick: "jump", burstAt: [0.12, 0.31],
      eyes: [181, 85.6, 124, 77.3, 7.8, 8.8, "#f7eeea"],
      prop: ["prop-newyear", "rattle", [["star", "#ffce5c"], ["star", "#fff3cf"], ["streamer", "#ffce5c"]]],
      fireworks: true
    },
    valentine: {
      // The week before, and the day after.
      label: "Valentine's Day", from: 207, to: 215,
      wire: ["#5c3a45"],
      ornaments: [
        ["heart", "255, 64, 96"], ["envelope", "255, 225, 232"], ["rose", "240, 50, 80"],
        ["heart", "255, 150, 185"], ["bulb", "255, 110, 150"], ["candy", "255, 120, 170"]
      ],
      particles: [["heart", "#ff4060"], ["petal", "#ff82aa"], ["heart", "#ffcddc"], ["petal", "#e8324f"]],
      cars: [["car-valentine", 210, 101, 384.2, 169.6, 30.6]],
      mascot: "mascot-valentine", says: "Be my co-driver!", trick: "heartbeat",
      eyes: [148, 55.4, 95.2, 72.7, 7.4, 8.4, "#e08a35"],
      prop: ["prop-valentine", "heartbeat", [["heart", "#ff4060"], ["petal", "#ff82aa"], ["heart", "#ffcddc"]]]
    },
    martisor: {
      // From when the stalls appear, through 1 and 8 March, to the last of the "Babe" days.
      label: "Mărțișor", from: 224, to: 309,
      wire: ["#d8303c", "#f5f2ee"],
      ornaments: [
        ["tassel", "226, 48, 60"], ["snowdrop", "248, 246, 242"], ["tassel", "248, 244, 240"],
        ["clover", "80, 190, 100"], ["heart", "226, 48, 60"], ["snowdrop", "248, 246, 242"], ["ladybug", "232, 56, 56"]
      ],
      particles: [["petal", "#f8f4f0"], ["flower", "#ffd9de"], ["petal", "#e2303c"], ["flower", "#ffffff"]],
      cars: [["car-martisor", 205, 97.4, 383.1, 162.2, 31.7]],
      mascot: "mascot-martisor", says: "Happy spring!", trick: "fly",
      eyes: [177, 89.6, 125.6, 84.2, 7, 7.9, "#fbe6c8"],
      prop: ["prop-martisor", "shake", [["petal", "#ffffff"], ["petal", "#e2303c"], ["flower", "#ffffff"]]]
    },
    easter: {
      // Orthodox Easter moves every year: from two weeks before to the third day of Easter.
      label: "Easter", easter: [-14, 2],
      wire: ["#4c5a48"],
      ornaments: [
        ["egg", "255, 170, 190"], ["bunny", "255, 245, 248"], ["dottedEgg", "150, 205, 255"],
        ["chick", "255, 214, 90"], ["egg", "160, 225, 170"], ["blossom", "200, 170, 245"], ["dottedEgg", "255, 190, 120"]
      ],
      particles: [["petal", "#ffc4d2"], ["flower", "#fff3f5"], ["petal", "#ffe6a6"], ["flower", "#d5c4f7"]],
      cars: [["car-easter", 256, 89.1, 385.3, 209, 35.9]],
      mascot: "mascot-easter", says: "Egg-cellent!", trick: "hops",
      eyes: [114, 41, 74.8, 94, 6.9, 7.8, "#f7eeea"],
      prop: ["prop-easter", "rattle", [["flower", "#ffe6a6"], ["petal", "#ffc4d2"], ["flower", "#d5c4f7"]]]
    },
    halloween: {
      // Two weeks of autumn mood, then the morning after.
      label: "Halloween", from: 1017, to: 1101,
      wire: ["#4a3a52"],
      ornaments: [
        ["pumpkin", "255, 138, 36"], ["ghost", "238, 240, 250"], ["bat", "160, 112, 220"],
        ["candy", "120, 215, 110"], ["pumpkin", "255, 104, 20"], ["spider", "175, 135, 225"], ["candy", "255, 150, 50"]
      ],
      particles: [["leaf", "#d9701e"], ["bat", "#8a62c4"], ["leaf", "#b8451c"], ["leaf", "#e0a02c"], ["bat", "#5f4688"]],
      cars: [["car-halloween", 202, 102.4, 385.2, 161.2, 30]],
      mascot: "mascot-halloween", says: "Boo!", trick: "vanish",
      eyes: [181, 69.9, 111.7, 78.6, 8, 9.4, "#f7f0ec"],
      prop: ["prop-halloween", "jump", [["bat", "#8a62c4"], ["star", "#ffb03a"], ["bat", "#5f4688"], ["leaf", "#ff7a1e"]]]
    }
  };

  function orthodoxEaster(year) {
    const d = (19 * (year % 19) + 15) % 30;
    const e = (2 * (year % 4) + 4 * (year % 7) - d + 34) % 7;
    const sum = d + e + 114;
    // The formula gives a Julian date; it is 13 days behind until the year 2100.
    return new Date(year, Math.floor(sum / 31) - 1, (sum % 31) + 1 + 13);
  }

  function holidayOn(date) {
    const day = (date.getMonth() + 1) * 100 + date.getDate();
    const midnight = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    return Object.keys(holidays).find((name) => {
      const { from, to, easter } = holidays[name];
      if (easter) {
        const offset = Math.round((midnight - orthodoxEaster(date.getFullYear())) / 864e5);
        return offset >= easter[0] && offset <= easter[1];
      }
      return from <= to ? day >= from && day <= to : day >= from || day <= to;
    });
  }

  /*
   * The theme is the first of these that is valid: ?holiday= in the address (a preview),
   * the visitor's own choice, config.js, the calendar. "none" is the plain site.
   */
  const storageKey = "modtool-theme";
  const isTheme = (theme) => ["auto", "none"].includes(theme) || Object.hasOwn(holidays, theme);

  function savedTheme() {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }

  const saved = savedTheme();
  const chosen = [new URLSearchParams(window.location.search).get("holiday"), saved, window.MODTOOL_CONFIG?.holiday]
    .find(isTheme) || "auto";
  const today = holidayOn(new Date());
  const name = chosen === "auto" ? today : chosen;

  function chooseTheme(theme) {
    const address = new URL(window.location.href);
    address.searchParams.delete("holiday");
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // Without storage the choice can only last for this page.
      address.searchParams.set("holiday", theme);
    }
    history.replaceState(null, "", address);
    window.location.reload();
  }

  // A page kept open or restored with the back button follows a choice made elsewhere.
  function followChoice() {
    if (savedTheme() !== saved) window.location.reload();
  }
  window.addEventListener("storage", followChoice);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) followChoice();
  });

  function addThemeMenu() {
    const nav = document.querySelector(".site-header nav");
    if (!nav) return;
    const icon = (paths) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
    const themes = [
      ["auto", "Automatic", icon('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4m8-4v4m-7 8 2 2 4-4"/>')],
      ["none", "Simple", icon('<circle cx="12" cy="12" r="8"/>')],
      ...Object.keys(holidays).map((theme) =>
        [theme, holidays[theme].label, `<img src="${folder}${theme}/hat.svg" alt="" width="22" height="18">`])
    ];

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "theme-toggle";
    toggle.title = "Theme";
    toggle.setAttribute("aria-label", "Choose theme");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", "theme-menu");
    toggle.innerHTML = icon('<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.9 0-1.5-1-1.7-1-2.9 0-.9.7-1.6 1.7-1.6H17a4 4 0 0 0 4-4C21 6.3 17 3 12 3Z"/><circle cx="7.5" cy="12" r=".9" fill="currentColor"/><circle cx="9.5" cy="7.8" r=".9" fill="currentColor"/><circle cx="14.3" cy="7.3" r=".9" fill="currentColor"/>');

    const menu = document.createElement("div");
    menu.id = "theme-menu";
    menu.className = "theme-menu";
    menu.hidden = true;
    menu.setAttribute("role", "group");
    menu.setAttribute("aria-label", "Theme");
    for (const [theme, label, image] of themes) {
      const option = document.createElement("button");
      option.type = "button";
      option.setAttribute("aria-pressed", String(theme === chosen));
      option.innerHTML = `<span class="theme-icon">${image}</span><span>${label}</span>`;
      if (theme === "auto") {
        const now = document.createElement("small");
        now.textContent = `Now: ${today ? holidays[today].label : "Simple"}`;
        option.lastElementChild.append(now);
      }
      option.addEventListener("click", () => chooseTheme(theme));
      menu.append(option);
    }

    function open(isOpen) {
      menu.hidden = !isOpen;
      toggle.setAttribute("aria-expanded", String(isOpen));
    }
    const box = document.createElement("div");
    box.className = "theme-picker";
    box.append(toggle, menu);
    nav.append(box);
    toggle.addEventListener("click", () => open(menu.hidden));
    document.addEventListener("pointerdown", (event) => {
      if (!box.contains(event.target)) open(false);
    });
    box.addEventListener("focusout", (event) => {
      if (event.relatedTarget && !box.contains(event.relatedTarget)) open(false);
    });
    box.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || menu.hidden) return;
      open(false);
      toggle.focus();
    });
  }
  addThemeMenu();

  if (!Object.hasOwn(holidays, name || "")) return;
  const holiday = holidays[name];
  document.documentElement.classList.add("is-holiday", `is-${name}`);

  // Shapes are drawn around 0,0 and about 2 units wide.
  function heartPath(paint) {
    paint.beginPath();
    paint.moveTo(0, 0.9);
    paint.bezierCurveTo(-1.5, -0.1, -0.9, -1.1, 0, -0.45);
    paint.bezierCurveTo(0.9, -1.1, 1.5, -0.1, 0, 0.9);
  }

  function starPath(paint, radius) {
    paint.beginPath();
    for (let point = 0; point < 10; point += 1) {
      const reach = point % 2 ? radius * 0.44 : radius;
      const angle = (point / 10) * tau - Math.PI / 2;
      paint.lineTo(Math.cos(angle) * reach, Math.sin(angle) * reach);
    }
    paint.closePath();
  }

  function batPath(paint) {
    paint.beginPath();
    paint.moveTo(0, 0.5);
    paint.quadraticCurveTo(-0.25, 0.1, -0.5, 0.35);
    paint.quadraticCurveTo(-0.7, 0, -1, 0.2);
    paint.quadraticCurveTo(-0.95, -0.4, -0.55, -0.5);
    paint.quadraticCurveTo(-0.45, -0.15, -0.2, -0.2);
    paint.lineTo(-0.16, -0.5);
    paint.lineTo(0, -0.34);
    paint.lineTo(0.16, -0.5);
    paint.lineTo(0.2, -0.2);
    paint.quadraticCurveTo(0.45, -0.15, 0.55, -0.5);
    paint.quadraticCurveTo(0.95, -0.4, 1, 0.2);
    paint.quadraticCurveTo(0.7, 0, 0.5, 0.35);
    paint.quadraticCurveTo(0.25, 0.1, 0, 0.5);
  }

  function blossom(paint, center) {
    for (let index = 0; index < 5; index += 1) {
      const angle = (index / 5) * tau - Math.PI / 2;
      paint.beginPath();
      paint.arc(Math.cos(angle) * 0.52, Math.sin(angle) * 0.52, 0.42, 0, tau);
      paint.fill();
    }
    paint.fillStyle = center;
    paint.beginPath();
    paint.arc(0, 0, 0.28, 0, tau);
    paint.fill();
  }

  const particleShapes = {
    star(paint) {
      starPath(paint, 0.95);
      paint.fill();
    },
    streamer(paint) {
      paint.lineWidth = 0.28;
      paint.lineCap = "round";
      paint.beginPath();
      paint.moveTo(-0.3, -0.85);
      paint.bezierCurveTo(0.8, -0.5, -0.8, 0.1, 0.2, 0.3);
      paint.quadraticCurveTo(0.6, 0.45, 0.1, 0.85);
      paint.stroke();
    },
    flower(paint) {
      blossom(paint, "#ffc94d");
    },
    bat(paint) {
      batPath(paint);
      paint.fill();
    },
    heart(paint) {
      heartPath(paint);
      paint.fill();
    },
    confetti(paint) {
      paint.fillRect(-0.45, -0.8, 0.9, 1.6);
    },
    petal(paint) {
      paint.beginPath();
      paint.moveTo(0, 0.95);
      paint.bezierCurveTo(-1, 0.2, -0.7, -0.9, 0, -0.75);
      paint.bezierCurveTo(0.7, -0.9, 1, 0.2, 0, 0.95);
      paint.fill();
    },
    leaf(paint) {
      paint.beginPath();
      paint.moveTo(0, -0.95);
      paint.quadraticCurveTo(0.95, -0.2, 0, 0.7);
      paint.quadraticCurveTo(-0.95, -0.2, 0, -0.95);
      paint.fill();
      paint.lineWidth = 0.12;
      paint.beginPath();
      paint.moveTo(0, -0.5);
      paint.lineTo(0, 0.98);
      paint.stroke();
    }
  };

  function particleSprite([shape, color]) {
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 48;
    const paint = sprite.getContext("2d");
    paint.translate(24, 24);
    paint.scale(22, 22);
    paint.fillStyle = paint.strokeStyle = color;
    particleShapes[shape](paint);
    return sprite;
  }

  // snow.js draws these instead of snowflakes.
  if (holiday.particles) window.MODTOOL_PARTICLES = holiday.particles.map(particleSprite);
  // On New Year the fireworks are the show, with only a little confetti.
  if (holiday.fireworks) window.MODTOOL_PARTICLE_LIMIT = 20;

  function part(className, ...children) {
    const element = document.createElement("div");
    element.className = className;
    element.append(...children);
    return element;
  }

  function picture(file) {
    const image = new Image();
    image.alt = "";
    image.src = `${folder}${name}/${file}.png`;
    return image;
  }

  function decorate(selector, element) {
    element.setAttribute("aria-hidden", "true");
    document.querySelector(selector)?.append(element);
  }

  // A wheel is a round window onto the same car picture, so it can spin on its own.
  function wheel(file, imageHeight, x, y, radius) {
    const image = picture(file);
    const size = radius * 2;
    const percent = (value) => `${value * 100}%`;
    image.style.width = percent(480 / size);
    image.style.left = percent(-(x - radius) / size);
    image.style.top = percent(-(y - radius) / size);
    const element = part("wheel", image);
    element.style.width = percent(size / 480);
    element.style.left = percent((x - radius) / 480);
    element.style.top = percent((y - radius) / imageHeight);
    return element;
  }

  // Tricks play on top of the running animations and end where they started, so nothing snaps.
  const tricks = {
    jump: [900, [
      { transform: "none" },
      { transform: "scale(1.06, .92)", offset: 0.18 },
      { transform: "translateY(-26%) scale(.97, 1.05)", offset: 0.48 },
      { transform: "scale(1.05, .94)", offset: 0.78 },
      { transform: "none" }
    ]],
    heartbeat: [1300, [1, 1.12, 1, 1.12, 1, 1].map((size) => ({ transform: `scale(${size})` }))],
    hops: [1500, [0, -20, 0, -20, 0, -30, 0].map((up, index) => ({
      transform: `translate(${[0, -9, -18, -9, 0, 0, 0][index]}%, ${up}%)`
    }))],
    fly: [2400, [
      { transform: "none" },
      { transform: "translate(-14%, -26%) rotate(-14deg)", offset: 0.22 },
      { transform: "translate(6%, -42%) rotate(10deg)", offset: 0.46 },
      { transform: "translate(10%, -20%) rotate(14deg)", offset: 0.68 },
      { transform: "translate(-3%, -6%) rotate(-5deg)", offset: 0.86 },
      { transform: "none" }
    ]],
    vanish: [2000, [
      { transform: "none", opacity: 1 },
      { transform: "translateY(-10%) scale(1.05)", opacity: 0, offset: 0.35 },
      { transform: "translateY(-10%) scale(.7)", opacity: 0, offset: 0.55 },
      { transform: "scale(1.22)", opacity: 1, offset: 0.72 },
      { transform: "none", opacity: 1 }
    ]],
    shake: [750, [0, -3.5, 3.5, -3.5, 3, -2, 1, 0].map((angle) => ({ transform: `rotate(${angle}deg)` }))],
    rattle: [700, [0, -5, 5, -5, 4, -2, 0].map((angle) => ({ transform: `rotate(${angle}deg)` }))]
  };

  function perform(element, trick) {
    if (motion.matches || element.dataset.busy) return;
    element.dataset.busy = "true";
    const [duration, frames] = tricks[trick];
    element.animate(frames, { duration, easing: "ease-in-out" })
      .finished.finally(() => delete element.dataset.busy);
  }

  function burstFrom(element, amount, sprites, [x, y] = [0.5, 0.4]) {
    const bounds = element.getBoundingClientRect();
    window.MODTOOL_BURST?.(bounds.left + bounds.width * x, bounds.top + bounds.height * y, amount, sprites);
  }

  // Decorations are for fun only, so they stay out of the keyboard and screen reader order.
  function onTap(element, action) {
    element.classList.add("holiday-toy");
    element.addEventListener("click", (event) => {
      event.stopPropagation();
      action(event);
    });
  }

  function addCars() {
    const cars = holiday.cars.map(([file, imageHeight, rear, front, y, radius], index) => {
      const chassis = part("car-chassis", picture(file),
        wheel(file, imageHeight, rear, y, radius), wheel(file, imageHeight, front, y, radius));
      const car = part("car", part("car-beam"), chassis);
      car.hidden = index > 0;
      onTap(car, honk);
      return car;
    });
    const drive = part("car-drive",
      part("car-smoke", part("puff"), part("puff"), part("puff")), ...cars);
    let current = 0;

    // Clicking a car: it hops, flashes its lights and honks.
    function honk(event) {
      const car = event.currentTarget;
      if (motion.matches || car.dataset.busy) return;
      perform(car, "jump");
      car.querySelector(".car-beam").animate(
        [{ opacity: 1 }, { opacity: 0 }, { opacity: 1, filter: "brightness(2.2)" }, { opacity: 0 }, { opacity: 1 }],
        { duration: 700 });
      const bubble = part("car-honk");
      bubble.textContent = "BEEP BEEP!";
      drive.append(bubble);
      bubble.animate([
        { opacity: 0, transform: "translate(-50%, 6px) scale(.6)" },
        { opacity: 1, transform: "translate(-50%, 0) scale(1.08)", offset: 0.2 },
        { opacity: 1, transform: "translate(-50%, 0) scale(1)", offset: 0.75 },
        { opacity: 0, transform: "translate(-50%, -6px) scale(1)" }
      ], { duration: 1300, easing: "ease-out" }).finished.finally(() => bubble.remove());
      burstFrom(car, 14);
    }

    // Each trip starts outside the table, which hides the change of car.
    drive.addEventListener("animationiteration", (event) => {
      if (event.target !== drive || cars.length < 2) return;
      cars[current].hidden = true;
      current = (current + 1) % cars.length;
      cars[current].hidden = false;
    });
    decorate(".tools-section", part("holiday-car", drive));
  }

  function eyelids() {
    const [width, left, right, y, halfWidth, halfHeight, skin] = holiday.eyes;
    const percent = (value) => `${value * 100}%`;
    return [left, right].map((x) => {
      const lid = part("eyelid");
      lid.style.left = percent((x - halfWidth) / width);
      lid.style.top = percent((y - halfHeight) / 244);
      lid.style.width = percent((halfWidth * 2) / width);
      lid.style.height = percent((halfHeight * 2) / 244);
      lid.style.background = skin;
      return lid;
    });
  }

  // Mascots stay calm: they only blink and breathe. They talk under the mouse and do one trick when clicked.
  function addMascot() {
    if (!document.querySelector("#download")) return;
    const figure = part("mascot-figure");
    const stage = part("mascot-stage", figure);
    const says = part("mascot-says");
    says.textContent = holiday.says;
    const mascot = part("holiday-mascot", says, stage);
    decorate("#download", mascot);

    if (holiday.mascot !== "snowman") {
      figure.append(picture(holiday.mascot), ...eyelids());
      const sprites = holiday.fireworks ? holiday.prop[2].map(particleSprite) : undefined;
      onTap(mascot, () => {
        if (stage.dataset.busy) return;
        perform(stage, holiday.trick);
        burstFrom(figure, 26, sprites, holiday.burstAt);
      });
      return;
    }

    // The snowman is drawn in layers, back to front, so its arm can move.
    const arm = part("snowman-arm", picture("snowman-arm"));
    figure.append(part("snowman-head", picture("snowman-head"), ...eyelids()), picture("snowman-body"), arm);
    onTap(mascot, () => {
      if (motion.matches || arm.getAnimations().length) return;
      // It shakes off the snow, then tosses the wrench, lets it spin once and catches it.
      perform(stage, "shake");
      burstFrom(mascot, 26);
      arm.animate([
        { transform: "none" },
        { transform: "translateY(4%) rotate(12deg)", offset: 0.16 },
        { transform: "translateY(-20%) rotate(-200deg)", offset: 0.52 },
        { transform: "translateY(3%) rotate(-360deg)", offset: 0.86 },
        { transform: "rotate(-360deg)" }
      ], { duration: 1300, delay: 600, easing: "ease-in-out" });
    });
  }

  function addProp() {
    if (!document.querySelector("#licensing")) return;
    const [file, trick, shapes] = holiday.prop;
    const stage = part("prop-stage", part("prop-lift", picture(file)));
    const prop = part("holiday-prop", part("prop-glow"), stage);
    decorate("#licensing", prop);
    const surprise = shapes.map(particleSprite);
    onTap(prop, () => {
      perform(stage, trick);
      burstFrom(prop, 36, surprise);
    });
    // Under the mouse it floats and keeps sparkling.
    let sparkle = 0;
    prop.addEventListener("pointerenter", () => {
      clearInterval(sparkle);
      sparkle = setInterval(() => burstFrom(prop, 2, surprise), 220);
    });
    prop.addEventListener("pointerleave", () => clearInterval(sparkle));
  }

  addCars();
  addMascot();
  addProp();

  // Runs a canvas only while it is visible; draws one still frame with reduced motion.
  function runCanvas(canvas, { resize, step }) {
    let frame = 0;
    let previous = 0;
    let onScreen = true;
    const context = canvas.getContext("2d");

    function animate(now) {
      const elapsed = Math.min((now - (previous || now)) / 1000, 0.05);
      previous = now;
      step(now / 1000, elapsed);
      frame = requestAnimationFrame(animate);
    }
    function sync() {
      cancelAnimationFrame(frame);
      previous = 0;
      if (motion.matches) step(0, 0);
      else if (onScreen && !document.hidden) frame = requestAnimationFrame(animate);
    }
    function measure() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const { clientWidth, clientHeight } = canvas;
      if (!clientWidth) return;
      canvas.width = Math.round(clientWidth * ratio);
      canvas.height = Math.round(clientHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      resize(clientWidth, clientHeight);
      step(motion.matches ? 0 : performance.now() / 1000, 0);
    }
    new ResizeObserver(measure).observe(canvas);
    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      sync();
    }).observe(canvas);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("pagehide", () => cancelAnimationFrame(frame));
    window.addEventListener("pageshow", sync);
    measure();
    sync();
  }

  function disc(paint, x, y, radius) {
    paint.beginPath();
    paint.arc(x, y, radius, 0, tau);
    paint.fill();
  }

  function scaled(paint, x, y, size, draw) {
    paint.save();
    paint.translate(x, y);
    paint.scale(size, size);
    draw();
    paint.restore();
  }

  function eggPath(paint) {
    paint.beginPath();
    paint.moveTo(0, 3.5);
    paint.bezierCurveTo(5, 3.5, 8.5, 18.5, 0, 18.5);
    paint.bezierCurveTo(-8.5, 18.5, -5, 3.5, 0, 3.5);
  }

  // Ornaments hang from 0,0 and are centered near 0,11.
  const ornaments = {
    bulb(paint, color) {
      paint.fillStyle = color;
      paint.beginPath();
      paint.moveTo(-2.5, 4);
      paint.bezierCurveTo(-7, 8, -5, 14, 0, 17);
      paint.bezierCurveTo(5, 14, 7, 8, 2.5, 4);
      paint.fill();
    },
    bauble(paint, color) {
      paint.fillStyle = color;
      disc(paint, 0, 11, 6.8);
      paint.strokeStyle = "rgba(255, 255, 255, .8)";
      paint.lineWidth = 1.3;
      paint.beginPath();
      paint.moveTo(-6.4, 11);
      paint.quadraticCurveTo(0, 14.5, 6.4, 11);
      paint.stroke();
    },
    star(paint, color) {
      paint.fillStyle = color;
      scaled(paint, 0, 11, 1, () => starPath(paint, 8));
      paint.fill();
    },
    cane(paint, color) {
      paint.lineCap = "round";
      paint.lineWidth = 3.8;
      for (const [stroke, dash] of [["#fff", []], [color, [3, 3.4]]]) {
        paint.strokeStyle = stroke;
        paint.lineCap = dash.length ? "butt" : "round";
        paint.setLineDash(dash);
        paint.beginPath();
        paint.moveTo(-3, 9);
        paint.arc(0, 7, 3.2, Math.PI, 0);
        paint.lineTo(3.2, 19);
        paint.stroke();
      }
      paint.setLineDash([]);
    },
    glass(paint, color) {
      paint.fillStyle = color;
      paint.beginPath();
      paint.moveTo(-3.6, 6.5);
      paint.lineTo(3.6, 6.5);
      paint.quadraticCurveTo(3, 13, 0, 13.5);
      paint.quadraticCurveTo(-3, 13, -3.6, 6.5);
      paint.fill();
      paint.strokeStyle = "#f4f6fb";
      paint.lineWidth = 1.1;
      paint.beginPath();
      paint.moveTo(-4, 4);
      paint.quadraticCurveTo(-3.6, 13.5, 0, 13.5);
      paint.quadraticCurveTo(3.6, 13.5, 4, 4);
      paint.moveTo(0, 13.5);
      paint.lineTo(0, 19);
      paint.moveTo(-3, 19);
      paint.lineTo(3, 19);
      paint.stroke();
    },
    heart(paint, color) {
      paint.fillStyle = color;
      scaled(paint, 0, 10.5, 7.5, () => heartPath(paint));
      paint.fill();
    },
    envelope(paint, color) {
      paint.fillStyle = color;
      paint.fillRect(-7.5, 5.5, 15, 10.5);
      paint.strokeStyle = "#c98a9b";
      paint.lineWidth = 0.9;
      paint.beginPath();
      paint.moveTo(-7.5, 5.5);
      paint.lineTo(0, 11.5);
      paint.lineTo(7.5, 5.5);
      paint.stroke();
      paint.fillStyle = "#f0324f";
      scaled(paint, 0, 11.5, 2.8, () => heartPath(paint));
      paint.fill();
    },
    rose(paint, color) {
      paint.strokeStyle = "#4fae62";
      paint.lineWidth = 1.5;
      paint.beginPath();
      paint.moveTo(0, 11);
      paint.lineTo(0, 20);
      paint.moveTo(0, 17);
      paint.lineTo(3.5, 14.5);
      paint.stroke();
      paint.fillStyle = color;
      disc(paint, 0, 8, 5);
      paint.strokeStyle = "rgba(255, 205, 215, .9)";
      paint.lineWidth = 1;
      paint.beginPath();
      paint.arc(0, 8, 2.9, 0.4, 4.6);
      paint.stroke();
      paint.beginPath();
      paint.arc(0.4, 8, 1.2, 3.4, 8);
      paint.stroke();
    },
    candy(paint, color) {
      paint.fillStyle = color;
      for (const side of [-1, 1]) {
        paint.beginPath();
        paint.moveTo(side * 3.5, 11);
        paint.lineTo(side * 9, 7.5);
        paint.lineTo(side * 9, 14.5);
        paint.fill();
      }
      disc(paint, 0, 11, 4.8);
      paint.strokeStyle = "rgba(255, 255, 255, .85)";
      paint.lineWidth = 1.3;
      paint.beginPath();
      paint.arc(-3, 11, 4, -0.9, 0.9);
      paint.moveTo(3.2, 7.8);
      paint.quadraticCurveTo(5, 11, 3.2, 14.2);
      paint.stroke();
    },
    tassel(paint, color) {
      paint.fillStyle = color;
      disc(paint, 0, 6, 3.2);
      paint.beginPath();
      paint.moveTo(-2, 8.5);
      paint.lineTo(2, 8.5);
      paint.lineTo(4.6, 19);
      paint.lineTo(-4.6, 19);
      paint.fill();
      paint.strokeStyle = "rgba(0, 0, 0, .25)";
      paint.lineWidth = 0.7;
      for (const x of [-1.6, 0, 1.6]) {
        paint.beginPath();
        paint.moveTo(x * 0.6, 10);
        paint.lineTo(x * 1.5, 19);
        paint.stroke();
      }
    },
    snowdrop(paint, color) {
      paint.fillStyle = "#58b368";
      disc(paint, 0, 5.5, 2.6);
      paint.fillStyle = color;
      for (const angle of [-0.55, 0.55, 0]) {
        paint.save();
        paint.translate(0, 6);
        paint.rotate(angle);
        paint.beginPath();
        paint.ellipse(0, 6, 2.7, 6.2, 0, 0, tau);
        paint.fill();
        paint.restore();
      }
      paint.fillStyle = "#58b368";
      disc(paint, 0, 15.5, 1.1);
    },
    clover(paint, color) {
      paint.strokeStyle = color;
      paint.lineWidth = 1.4;
      paint.beginPath();
      paint.moveTo(0, 11);
      paint.quadraticCurveTo(0.5, 16, 3, 19.5);
      paint.stroke();
      paint.fillStyle = color;
      for (let index = 0; index < 4; index += 1) {
        paint.save();
        paint.translate(0, 10.5);
        paint.rotate(index * (tau / 4) + tau / 8);
        paint.translate(0, -3.8);
        paint.scale(3.9, 3.9);
        heartPath(paint);
        paint.fill();
        paint.restore();
      }
    },
    ladybug(paint, color) {
      paint.fillStyle = "#26262b";
      disc(paint, 0, 6, 3.6);
      paint.fillStyle = color;
      disc(paint, 0, 12, 6.4);
      paint.strokeStyle = "#26262b";
      paint.lineWidth = 1.1;
      paint.beginPath();
      paint.moveTo(0, 5.8);
      paint.lineTo(0, 18.4);
      paint.stroke();
      paint.fillStyle = "#26262b";
      for (const [x, y] of [[-3, 10], [3, 10], [-2.8, 14.5], [2.8, 14.5]]) disc(paint, x, y, 1.3);
    },
    egg(paint, color) {
      paint.fillStyle = color;
      eggPath(paint);
      paint.fill();
      paint.strokeStyle = "rgba(255, 255, 255, .85)";
      paint.lineWidth = 1.2;
      paint.beginPath();
      paint.moveTo(-4.8, 12);
      for (const [x, y] of [[-3.2, 10], [-1.6, 12], [0, 10], [1.6, 12], [3.2, 10], [4.8, 12]]) paint.lineTo(x, y);
      paint.stroke();
    },
    dottedEgg(paint, color) {
      paint.fillStyle = color;
      eggPath(paint);
      paint.fill();
      paint.fillStyle = "rgba(255, 255, 255, .9)";
      for (const [x, y] of [[-2.2, 9], [2.2, 9], [0, 12], [-3, 14.5], [3, 14.5]]) disc(paint, x, y, 1.1);
    },
    bunny(paint, color) {
      for (const side of [-1, 1]) {
        paint.fillStyle = color;
        paint.beginPath();
        paint.ellipse(side * 2.6, 5.5, 1.9, 5, side * 0.2, 0, tau);
        paint.fill();
        paint.fillStyle = "#ffaabe";
        paint.beginPath();
        paint.ellipse(side * 2.6, 5.5, 0.8, 3.2, side * 0.2, 0, tau);
        paint.fill();
      }
      paint.fillStyle = color;
      disc(paint, 0, 13.5, 5.4);
      paint.fillStyle = "#33303a";
      disc(paint, -2, 12.6, 0.9);
      disc(paint, 2, 12.6, 0.9);
      paint.fillStyle = "#ff7d9c";
      disc(paint, 0, 14.8, 1);
    },
    chick(paint, color) {
      paint.fillStyle = color;
      disc(paint, 0, 11.5, 6.4);
      disc(paint, 0, 5, 1.5);
      paint.fillStyle = "#33303a";
      disc(paint, -2.2, 10.3, 0.95);
      disc(paint, 2.2, 10.3, 0.95);
      paint.fillStyle = "#ff8a24";
      paint.beginPath();
      paint.moveTo(-1.7, 12);
      paint.lineTo(1.7, 12);
      paint.lineTo(0, 14.4);
      paint.fill();
    },
    blossom(paint, color) {
      paint.fillStyle = color;
      scaled(paint, 0, 11, 7.6, () => blossom(paint, "#ffd45e"));
    },
    pumpkin(paint, color) {
      paint.fillStyle = color;
      for (const x of [-4, 4, 0]) {
        paint.beginPath();
        paint.ellipse(x, 11, 4.4, 6, 0, 0, tau);
        paint.fill();
      }
      paint.fillStyle = "#2a1408";
      paint.beginPath();
      paint.moveTo(-4.6, 10.5); paint.lineTo(-3, 7.5); paint.lineTo(-1.4, 10.5);
      paint.moveTo(1.4, 10.5); paint.lineTo(3, 7.5); paint.lineTo(4.6, 10.5);
      paint.moveTo(-4.6, 12.3); paint.quadraticCurveTo(0, 14.2, 4.6, 12.3);
      paint.quadraticCurveTo(0, 18, -4.6, 12.3);
      paint.fill();
    },
    ghost(paint, color) {
      paint.fillStyle = color;
      paint.beginPath();
      paint.moveTo(-5.6, 18.5);
      paint.lineTo(-5.6, 10);
      paint.arc(0, 9.6, 5.6, Math.PI, 0);
      paint.lineTo(5.6, 18.5);
      paint.quadraticCurveTo(3.8, 15.5, 1.9, 18.5);
      paint.quadraticCurveTo(0, 15.5, -1.9, 18.5);
      paint.quadraticCurveTo(-3.8, 15.5, -5.6, 18.5);
      paint.fill();
      paint.fillStyle = "#26222e";
      disc(paint, -2.1, 9.6, 1.1);
      disc(paint, 2.1, 9.6, 1.1);
      paint.beginPath();
      paint.ellipse(0, 12.8, 1.1, 1.5, 0, 0, tau);
      paint.fill();
    },
    bat(paint, color) {
      paint.fillStyle = color;
      scaled(paint, 0, 11, 11, () => batPath(paint));
      paint.fill();
      paint.fillStyle = "#ffd45e";
      disc(paint, -1, 9.6, 0.7);
      disc(paint, 1, 9.6, 0.7);
    },
    spider(paint, color) {
      paint.strokeStyle = color;
      paint.lineWidth = 1.1;
      paint.beginPath();
      for (const side of [-1, 1]) {
        for (const [bend, end] of [[6, 9], [9.5, 13], [15.5, 19]]) {
          paint.moveTo(side * 2, 12);
          paint.lineTo(side * 6, bend);
          paint.lineTo(side * 8.5, end);
        }
      }
      paint.stroke();
      paint.fillStyle = color;
      disc(paint, 0, 12.5, 4.3);
      paint.fillStyle = "#fff";
      disc(paint, -1.5, 13.4, 1.2);
      disc(paint, 1.5, 13.4, 1.2);
      paint.fillStyle = "#1b1720";
      disc(paint, -1.4, 13.7, 0.6);
      disc(paint, 1.4, 13.7, 0.6);
    }
  };
  const glossy = new Set(["bulb", "bauble", "heart"]);

  function addGarland() {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) return;
    canvas.className = "holiday-lights";
    canvas.setAttribute("aria-hidden", "true");
    document.body.append(canvas);

    const { wire } = holiday;
    const hanging = holiday.ornaments;
    const patterns = [
      // Gentle twinkle: every light breathes at its own pace.
      (bulb, time) => 0.6 + 0.4 * Math.sin(time * bulb.pace + bulb.phase),
      // A wave of light runs along the wire.
      (bulb, time) => 0.2 + 0.8 * (0.5 + 0.5 * Math.sin(time * 2.4 - bulb.index * 0.55)) ** 2,
      // Ornaments take turns.
      (bulb, time) => 0.2 + 0.8 * (0.5 + 0.5 * Math.cos(time * 1.3 - (bulb.kind / hanging.length) * tau)) ** 2
    ];
    let pattern = 0;
    let width = 0;
    let height = 0;
    let spans = 0;
    let bulbs = [];
    let pointer = null;

    const glows = hanging.map(([, color]) => {
      const sprite = document.createElement("canvas");
      sprite.width = sprite.height = 96;
      const paint = sprite.getContext("2d");
      const glow = paint.createRadialGradient(48, 48, 0, 48, 48, 48);
      glow.addColorStop(0, `rgba(${color}, 0.55)`);
      glow.addColorStop(0.35, `rgba(${color}, 0.2)`);
      glow.addColorStop(1, `rgba(${color}, 0)`);
      paint.fillStyle = glow;
      paint.fillRect(0, 0, 96, 96);
      return sprite;
    });

    function wireY(x) {
      const position = (x / width) * spans;
      const u = position - Math.floor(position);
      return 2 + 80 * u * (1 - u);
    }

    function drawWire() {
      // Two colors make a twisted cord: a solid line with dashes of the second color.
      wire.forEach((color, index) => {
        context.beginPath();
        for (let x = 0; x <= width + 4; x += 4) context.lineTo(x, wireY(x));
        context.strokeStyle = color;
        context.lineWidth = wire.length > 1 ? 2.6 : 1.5;
        context.setLineDash(index ? [5, 5] : []);
        context.stroke();
      });
      context.setLineDash([]);
    }

    function drawBulb(bulb, light) {
      const [shape, color] = hanging[bulb.kind];
      context.save();
      context.translate(bulb.x, bulb.y);
      context.rotate(bulb.angle);
      context.globalAlpha = light;
      context.drawImage(glows[bulb.kind], -30, -19, 60, 60);
      context.globalAlpha = 1;
      context.fillStyle = "#6b7168";
      context.fillRect(-0.6, 0, 1.2, 5);
      context.globalAlpha = 0.55 + light * 0.45;
      ornaments[shape](context, `rgb(${color})`);
      if (glossy.has(shape)) {
        context.globalAlpha = light * 0.6;
        context.fillStyle = "#fff";
        context.beginPath();
        context.ellipse(-1.6, 8, 1, 2.1, 0.3, 0, tau);
        context.fill();
        context.globalAlpha = 1;
        context.fillStyle = "#4d5a50";
        context.fillRect(-1.8, 0, 3.6, 4.5);
      }
      context.restore();
    }

    function pointerPosition(event) {
      const bounds = canvas.getBoundingClientRect();
      return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
    }

    // Brushing past the lights swings them and lights them up.
    window.addEventListener("pointermove", (event) => {
      const position = pointerPosition(event);
      const moved = pointer ? position.x - pointer.x : 0;
      pointer = position;
      if (motion.matches || position.y < -10 || position.y > height) return;
      for (const bulb of bulbs) {
        const distance = Math.hypot(position.x - bulb.x, position.y - bulb.y - 10);
        if (distance > 45) continue;
        const strength = 1 - distance / 45;
        // Canvas angles turn clockwise, so a push to the right is a negative angle.
        bulb.velocity -= Math.max(-40, Math.min(40, moved)) * 0.35 * strength;
        bulb.excited = Math.max(bulb.excited, strength);
      }
    }, { passive: true });

    // Clicking an ornament pops it, sends a wave along the wire and switches the pattern.
    window.addEventListener("pointerdown", (event) => {
      if (motion.matches || event.button !== 0 || event.target.closest?.("a, button")) return;
      const position = pointerPosition(event);
      const hit = bulbs.find((bulb) => Math.hypot(position.x - bulb.x, position.y - bulb.y - 10) < 20);
      if (!hit) return;
      pattern = (pattern + 1) % patterns.length;
      for (const bulb of bulbs) bulb.wait = Math.abs(bulb.x - hit.x) / 750 + 0.01;
      const color = `rgb(${hanging[hit.kind][1]})`;
      window.MODTOOL_BURST?.(event.clientX, event.clientY, 22, [particleSprite(["star", color]), particleSprite(["confetti", color])]);
    });

    runCanvas(canvas, {
      resize(newWidth, newHeight) {
        width = newWidth;
        height = newHeight;
        spans = Math.max(2, Math.round(width / 190));
        const count = spans * 5;
        bulbs = Array.from({ length: count }, (_, index) => {
          const x = ((index + 0.5) / count) * width;
          return {
            index, x, y: wireY(x), kind: index % hanging.length,
            pace: 0.9 + Math.random() * 1.4, phase: Math.random() * tau,
            angle: 0, velocity: 0, excited: 0, wait: 0
          };
        });
      },
      step(time, elapsed) {
        context.clearRect(0, 0, width, height);
        drawWire();
        for (const bulb of bulbs) {
          if (bulb.wait > 0) {
            bulb.wait -= elapsed;
            if (bulb.wait <= 0) {
              bulb.excited = 1;
              bulb.velocity += bulb.index % 2 ? 6 : -6;
            }
          }
          const breeze = Math.sin(time * 0.9 + bulb.x * 0.012) * 1.6;
          bulb.velocity += (-70 * bulb.angle + breeze) * elapsed;
          bulb.velocity *= Math.exp(-1.6 * elapsed);
          bulb.angle = Math.max(-1.3, Math.min(1.3, bulb.angle + bulb.velocity * elapsed));
          bulb.excited *= Math.exp(-1.8 * elapsed);
          const light = motion.matches ? 0.85 : patterns[pattern](bulb, time);
          drawBulb(bulb, Math.min(1, Math.max(light, bulb.excited)));
        }
      }
    });
  }

  // Fireworks over the whole page, behind its content.
  function addFireworks() {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) return;
    canvas.className = "holiday-fireworks";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);
    const gold = "255, 206, 92";
    const palettes = [
      ["255, 88, 110", gold, "255, 150, 60"], ["80, 190, 255", "190, 120, 255", "255, 120, 210"],
      ["100, 235, 150", "90, 215, 255", "245, 246, 255"], ["255, 110, 200", "255, 230, 120", "110, 220, 255"],
      [gold, "245, 246, 255", "255, 96, 96"], ["170, 110, 255", "100, 240, 190", gold]
    ];
    const pick = (list) => list[Math.floor(Math.random() * list.length)];
    const rise = 0.95;
    let width = 0;
    let height = 0;
    let rockets = [];
    let sparks = [];
    let wait = 0.2;
    let launched = 0;

    // Points of the coming year, read from drawn digits.
    const now = new Date();
    const yearPoints = [];
    const digits = document.createElement("canvas");
    digits.width = 88;
    digits.height = 32;
    const ink = digits.getContext("2d", { willReadFrequently: true });
    ink.font = "bold 34px Arial, sans-serif";
    ink.textAlign = "center";
    ink.fillText(String(now.getFullYear() + (now.getMonth() > 5 ? 1 : 0)), 44, 28);
    const { data } = ink.getImageData(0, 0, 88, 32);
    for (let y = 1; y < 32; y += 3) {
      for (let x = 1; x < 88; x += 3) {
        if (data[(y * 88 + x) * 4 + 3] > 120) yearPoints.push([(x - 44) / 44, (y - 16) / 44, Math.floor(x / 22)]);
      }
    }

    // Each kind lists its sparks as [x, y, color, extras]; 1 is the edge of the explosion.
    const around = (count, make) => Array.from({ length: count }, (_, index) => make((index / count) * tau, index));
    const at = (angle, reach) => [Math.cos(angle) * reach, Math.sin(angle) * reach];
    const kinds = {
      // Every ray has its own color.
      rainbow: (colors) => around(84, (angle, index) =>
        [...at(angle, 0.25 + Math.random() * 0.75), colors[index % 3]]),
      // Three layers, one color each.
      layers: (colors) => colors.flatMap((color, layer) =>
        around(22 + layer * 10, (angle) => [...at(angle, 0.35 + layer * 0.32), color])),
      // The whole ball turns into another color.
      chameleon: (colors) => around(80, (angle) =>
        [...at(angle, 0.3 + Math.random() * 0.7), colors[0], { next: colors[1] }]),
      // A planet: a ball inside a tilted ring.
      saturn: (colors) => [
        ...around(40, (angle) => [...at(angle, Math.random() * 0.45), colors[0]]),
        ...around(44, (angle) => {
          const [x, y] = [Math.cos(angle), Math.sin(angle) * 0.28];
          return [x * 0.94 - y * 0.34, x * 0.34 + y * 0.94, colors[1]];
        })
      ],
      heart: () => around(64, (angle, index) => [
        Math.sin(angle) ** 3 * 0.9,
        -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle)) / 18,
        index % 2 ? "255, 80, 120" : "255, 170, 200"
      ]),
      star: (colors) => around(70, (angle, index) => {
        const step = (index / 7) % 1;
        const corner = Math.floor(index / 7);
        const [ax, ay] = at((corner / 10) * tau - Math.PI / 2, corner % 2 ? 0.42 : 1);
        const [bx, by] = at(((corner + 1) / 10) * tau - Math.PI / 2, corner % 2 ? 1 : 0.42);
        return [ax + (bx - ax) * step, ay + (by - ay) * step, corner % 2 ? colors[0] : colors[1]];
      }),
      // A car wheel: tire, rim and five spokes.
      wheel: (colors) => [
        ...around(44, (angle) => [...at(angle, 1), "245, 246, 255"]),
        ...around(26, (angle) => [...at(angle, 0.7), colors[0]]),
        ...around(5, (angle) => [0.16, 0.34, 0.52].map((reach) => [...at(angle - Math.PI / 2, reach), colors[1]])).flat()
      ],
      // Gold that hangs and rains down.
      willow: () => around(70, (angle) =>
        [...at(angle, 0.25 + Math.random() * 0.75), gold, { life: 3.4, fall: 66, twinkle: true }]),
      // Every spark ends with a small pop.
      crackle: (colors) => around(30, (angle, index) =>
        [...at(angle, 0.5 + Math.random() * 0.5), colors[index % 2], { life: 1.3, pop: colors[2] }]),
      year: (colors) => yearPoints.map(([x, y, digit]) => [x, y, colors[digit % 3], { life: 3, fall: 10 }])
    };
    const surprises = Object.keys(kinds).filter((kind) => kind !== "year");
    let queue = [];

    function launch(x, y, kind) {
      const palette = pick(palettes);
      rockets.push({ x, y, from: x + (Math.random() - 0.5) * 90, age: 0, kind, palette, color: palette[0] });
    }

    function launchSomewhere() {
      // Mostly to the sides, where nothing covers them.
      const side = Math.random() ** 1.4 * 0.42;
      launched += 1;
      const right = Math.random() < 0.5;
      if (launched % 12 === 4) launch((right ? 0.83 : 0.17) * width, 0.34 * height, "year");
      else launch((right ? 1 - side : side) * width, (0.14 + Math.random() * 0.4) * height);
    }

    function explode({ x, y, kind, palette }) {
      if (!queue.length) queue = [...surprises].sort(() => Math.random() - 0.5);
      const chosen = kind || queue.pop();
      const radius = Math.min(150, 70 + width * 0.075) * (0.85 + Math.random() * 0.35);
      for (const [dx, dy, color, extras] of kinds[chosen](palette)) {
        // Air slows a spark down by 1.6 per second, so this speed carries it one radius away.
        sparks.push({
          x, y, vx: dx * radius * 1.6, vy: dy * radius * 1.6, age: 0,
          life: 2 + Math.random() * 0.4, fall: 26, color, ...extras
        });
      }
    }

    // The little stars left by a crackling spark.
    function pop({ x, y, pop: color }) {
      for (let index = 0; index < 6; index += 1) {
        const [vx, vy] = at(Math.random() * tau, 40 + Math.random() * 50);
        sparks.push({ x, y, vx, vy, age: 0, life: 0.5 + Math.random() * 0.4, fall: 30, color, twinkle: true });
      }
    }

    window.addEventListener("click", (event) => {
      if (motion.matches || event.target.closest?.("a, button") || rockets.length > 5) return;
      launch(event.clientX, event.clientY);
    });

    runCanvas(canvas, {
      resize(newWidth, newHeight) {
        width = newWidth;
        height = newHeight;
      },
      step(time, elapsed) {
        context.clearRect(0, 0, width, height);
        if (motion.matches) return;
        wait -= elapsed;
        if (wait <= 0) {
          launchSomewhere();
          if (Math.random() < 0.3) launchSomewhere();
          wait = 0.6 + Math.random() * 0.9;
        }
        context.lineCap = "round";
        context.lineWidth = 2.2;
        for (const rocket of rockets) {
          rocket.age += elapsed;
          const position = (age) => {
            const done = 1 - (1 - Math.min(1, Math.max(0, age / rise))) ** 2;
            return [rocket.from + (rocket.x - rocket.from) * done, height + (rocket.y - height) * done];
          };
          context.strokeStyle = `rgba(${rocket.color}, .75)`;
          context.beginPath();
          context.moveTo(...position(rocket.age));
          context.lineTo(...position(rocket.age - 0.07));
          context.stroke();
          if (rocket.age >= rise) explode(rocket);
        }
        rockets = rockets.filter((rocket) => rocket.age < rise);
        const drag = Math.exp(-1.6 * elapsed);
        for (const spark of sparks) {
          spark.age += elapsed;
          spark.vx *= drag;
          spark.vy = spark.vy * drag + spark.fall * elapsed;
          spark.x += spark.vx * elapsed;
          spark.y += spark.vy * elapsed;
          const done = spark.age / spark.life;
          const glow = Math.max(0, 1 - done ** 2) * (spark.twinkle && done > 0.4 ? 0.3 + Math.random() * 0.7 : 1);
          context.strokeStyle = `rgba(${done > 0.35 && spark.next || spark.color}, ${glow})`;
          context.beginPath();
          context.moveTo(spark.x, spark.y);
          context.lineTo(spark.x - spark.vx * 0.1, spark.y - spark.vy * 0.1);
          context.stroke();
        }
        const ended = sparks.filter((spark) => spark.pop && spark.age >= spark.life);
        sparks = sparks.filter((spark) => spark.age < spark.life).slice(-1000);
        ended.forEach(pop);
      }
    });
  }

  addGarland();
  if (holiday.fireworks) addFireworks();
})();
