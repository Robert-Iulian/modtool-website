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
      ornaments: [
        ["star", "255, 206, 92"], ["bauble", "225, 230, 242"], ["glass", "255, 214, 110"],
        ["clock", "255, 190, 80"], ["star", "232, 236, 245"], ["bauble", "255, 190, 70"]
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
      ornaments: [
        ["heart", "255, 64, 96"], ["envelope", "255, 225, 232"], ["rose", "240, 50, 80"],
        ["heart", "255, 150, 185"], ["padlock", "255, 196, 90"], ["candy", "255, 120, 170"]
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
    if (!window.MODTOOL_CHOICES || !document.querySelector(".site-header nav")) return;
    const icon = (paths) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
    const themes = [
      ["auto", "Automatic", icon('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4m8-4v4m-7 8 2 2 4-4"/>')],
      ["none", "Simple", icon('<circle cx="12" cy="12" r="8"/>')],
      ...Object.keys(holidays).map((theme) =>
        [theme, holidays[theme].label, `<img src="${folder}${theme}/hat.svg" alt="" width="22" height="18">`])
    ];

    const { menu } = window.MODTOOL_CHOICES({
      name: "theme", label: "Theme", hint: "Choose theme", options: themes, chosen, choose: chooseTheme,
      image: icon('<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.9 0-1.5-1-1.7-1-2.9 0-.9.7-1.6 1.7-1.6H17a4 4 0 0 0 4-4C21 6.3 17 3 12 3Z"/><circle cx="7.5" cy="12" r=".9" fill="currentColor"/><circle cx="9.5" cy="7.8" r=".9" fill="currentColor"/><circle cx="14.3" cy="7.3" r=".9" fill="currentColor"/>')
    });
    const now = document.createElement("small");
    now.innerHTML = `<span>Now:</span> <span>${today ? holidays[today].label : "Simple"}</span>`;
    menu.firstElementChild.lastElementChild.append(now);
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
    flake(paint) {
      snowflakePath(paint);
      paint.lineWidth = 0.2;
      paint.stroke();
    },
    snow(paint) {
      paint.beginPath();
      paint.arc(0, 0, 0.6, 0, Math.PI * 2);
      paint.fill();
    },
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

  // Only Christmas has snow; with these shapes snow.js draws nothing until a click.
  if (holiday.particles) window.MODTOOL_PARTICLES = holiday.particles.map(particleSprite);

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

  function snowflakePath(paint) {
    paint.beginPath();
    for (let arm = 0; arm < 6; arm += 1) {
      const angle = (arm * Math.PI) / 3;
      const at = (distance, turn) => [Math.cos(angle + turn) * distance, Math.sin(angle + turn) * distance];
      paint.moveTo(0, 0);
      paint.lineTo(...at(0.92, 0));
      paint.moveTo(...at(0.86, 0.36));
      paint.lineTo(...at(0.52, 0));
      paint.lineTo(...at(0.86, -0.36));
    }
  }

  function around(paint, count, draw) {
    for (let index = 0; index < count; index += 1) {
      paint.save();
      paint.rotate((index * Math.PI * 2) / count);
      draw(index);
      paint.restore();
    }
  }

  /*
   * The rims take the pattern of the holiday while the car moves, and the rear wheel
   * throws small shapes. Wheels are only about 14 px wide, so the patterns are bold.
   * "draw" works in a circle of radius 1.
   */
  const wheelArt = {
    christmas: {
      back: "#16324f", ring: "#bfe4ff", spray: [["snow", "#ffffff"], ["flake", "#cdeaff"], ["snow", "#dcefff"]],
      draw(paint) {
        paint.strokeStyle = "#fff";
        paint.lineWidth = 0.17;
        snowflakePath(paint);
        paint.stroke();
      }
    },
    newyear: {
      back: "#2a1d05", ring: "#ffce5c", spray: [["star", "#ffce5c"], ["star", "#fff3c9"], ["star", "#ff9d3c"]],
      draw(paint) {
        around(paint, 10, (index) => {
          paint.fillStyle = index % 2 ? "#fff6da" : "#ffc23d";
          paint.beginPath();
          paint.moveTo(-0.13, -0.2);
          paint.lineTo(0, index % 2 ? -0.7 : -1);
          paint.lineTo(0.13, -0.2);
          paint.fill();
        });
        paint.fillStyle = "#ffe9a8";
        starPath(paint, 0.45);
        paint.fill();
      }
    },
    valentine: {
      back: "#4d0a20", ring: "#ff9dbb", spray: [["heart", "#ff4d74"], ["heart", "#ffb3c8"], ["heart", "#ff82a5"]],
      draw(paint) {
        around(paint, 4, (index) => {
          paint.translate(0, -0.55);
          paint.scale(0.42, 0.42);
          paint.fillStyle = index % 2 ? "#ffd3df" : "#ff5c84";
          heartPath(paint);
          paint.fill();
        });
      }
    },
    martisor: {
      back: "#f8f4f0", ring: "#e2303c", spray: [["petal", "#e2303c"], ["flower", "#ffffff"], ["petal", "#f8f4f0"]],
      draw(paint) {
        // A red and white swirl, like the twisted cord.
        paint.fillStyle = "#dc2a37";
        around(paint, 4, () => {
          paint.beginPath();
          paint.moveTo(0, 0);
          paint.quadraticCurveTo(0.65, -0.35, 0.3, -0.96);
          paint.arc(0, 0, 1, Math.atan2(-0.96, 0.3), Math.atan2(-0.96, 0.3) + Math.PI / 4);
          paint.quadraticCurveTo(0.72, 0.1, 0, 0);
          paint.fill();
        });
      }
    },
    easter: {
      back: "#2f6b3f", ring: "#ffe08a", spray: [["flower", "#ffb3c7"], ["leaf", "#7fc36c"], ["flower", "#fff3f5"]],
      draw(paint) {
        around(paint, 6, (index) => {
          paint.fillStyle = index % 2 ? "#fff" : "#ff9fbd";
          paint.beginPath();
          paint.ellipse(0, -0.58, 0.28, 0.4, 0, 0, Math.PI * 2);
          paint.fill();
        });
        paint.fillStyle = "#ffc94d";
        paint.beginPath();
        paint.arc(0, 0, 0.3, 0, Math.PI * 2);
        paint.fill();
      }
    },
    halloween: {
      back: "#2a1040", ring: "#ff8a2b", spray: [["bat", "#a47be0"], ["leaf", "#ff8a2b"], ["bat", "#7a55b0"]],
      draw(paint) {
        paint.strokeStyle = "#f1eaff";
        paint.lineWidth = 0.12;
        paint.beginPath();
        around(paint, 6, () => {
          paint.moveTo(0, 0);
          paint.lineTo(0, -1);
          for (const ring of [0.5, 0.88]) {
            const corner = Math.PI / 3;
            paint.moveTo(0, -ring);
            paint.quadraticCurveTo(Math.sin(corner / 2) * ring * 0.62, -Math.cos(corner / 2) * ring * 0.62,
              Math.sin(corner) * ring, -Math.cos(corner) * ring);
          }
        });
        paint.stroke();
      }
    }
  };

  function rim() {
    const art = wheelArt[name];
    const canvas = document.createElement("canvas");
    canvas.className = "wheel-art";
    canvas.width = canvas.height = 96;
    const paint = canvas.getContext("2d");
    paint.translate(48, 48);
    paint.scale(37, 37);
    paint.beginPath();
    paint.arc(0, 0, 1, 0, Math.PI * 2);
    paint.fillStyle = art.back;
    paint.fill();
    paint.save();
    paint.clip();
    art.draw(paint);
    paint.restore();
    paint.beginPath();
    paint.arc(0, 0, 1, 0, Math.PI * 2);
    paint.strokeStyle = art.ring;
    paint.lineWidth = 0.13;
    paint.stroke();
    return canvas;
  }

  // Shapes thrown back by the rear wheel; holidays.css shows them only while the car drives.
  function wheelSpray() {
    const { spray } = wheelArt[name];
    const throws = [[-46, -15, 8], [-66, -9, 7], [-38, -23, 6], [-58, -20, 8], [-76, -13, 6], [-50, -6, 7], [-68, -24, 6]];
    return part("car-spray", ...throws.map(([away, up, size], index) => {
      const bit = particleSprite(spray[index % spray.length]);
      bit.className = "spray-bit";
      bit.style.width = `${size}px`;
      bit.style.setProperty("--away", `${away}px`);
      bit.style.setProperty("--up", `${up}px`);
      bit.style.animationDelay = `${(-0.7 * index) / throws.length}s`;
      return bit;
    }));
  }

  // A wheel is a round window onto the same car picture, so it can spin on its own.
  function wheel(file, imageHeight, x, y, radius) {
    const image = picture(file);
    const size = radius * 2;
    const percent = (value) => `${value * 100}%`;
    image.style.width = percent(480 / size);
    image.style.left = percent(-(x - radius) / size);
    image.style.top = percent(-(y - radius) / size);
    const element = part("wheel", image, rim());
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
      return car;
    });
    const drive = part("car-drive",
      part("car-smoke", part("puff"), part("puff"), part("puff")), wheelSpray(), ...cars);
    let current = 0;

    // Clicking a car: it hops, flashes its lights and honks.
    function honk() {
      const car = cars[current];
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

    onTap(drive, honk);

    // :hover stays on when the car drives away from a still mouse, so its position is checked too.
    let mouse = null;
    function followMouse() {
      const box = drive.getBoundingClientRect();
      const over = mouse !== null && mouse.x >= box.left && mouse.x <= box.right
        && mouse.y >= box.top && mouse.y <= box.bottom;
      drive.classList.toggle("is-hovered", over);
      if (over) requestAnimationFrame(followMouse);
      else mouse = null;
    }
    drive.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;
      const following = mouse !== null;
      mouse = { x: event.clientX, y: event.clientY };
      if (!following) followMouse();
    });
    drive.addEventListener("pointerleave", () => { mouse = null; });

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

  // Runs a canvas only while it is visible; draws one still frame with reduced motion or when "still" is set.
  function runCanvas(canvas, { resize, step }, still = false) {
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
      if (still || motion.matches) step(0, 0);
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
      step(still || motion.matches ? 0 : performance.now() / 1000, 0);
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
    // One minute to midnight.
    clock(paint, color) {
      paint.fillStyle = color;
      paint.fillRect(-1.4, 1.5, 2.8, 3.5);
      disc(paint, 0, 11, 7.4);
      paint.fillStyle = "#fffaf0";
      disc(paint, 0, 11, 5.8);
      paint.strokeStyle = "#3a3024";
      paint.lineWidth = 1.1;
      paint.lineCap = "round";
      strokeLine(paint, [[0, 8], [0, 11], [-0.5, 6.4]]);
      paint.fillStyle = "#d8303c";
      disc(paint, 0, 11, 0.9);
    },
    // A heart with a keyhole, like those left on bridges.
    padlock(paint, color) {
      paint.strokeStyle = "#e6e9f2";
      paint.lineWidth = 1.7;
      paint.beginPath();
      paint.arc(0, 7, 3.4, Math.PI, 0);
      paint.lineTo(3.4, 9);
      paint.moveTo(-3.4, 7);
      paint.lineTo(-3.4, 9);
      paint.stroke();
      paint.fillStyle = color;
      scaled(paint, 0, 13.4, 7, () => {
        heartPath(paint);
        paint.fill();
      });
      paint.fillStyle = "#7a2338";
      disc(paint, 0, 12.6, 1.3);
      paint.fillRect(-0.6, 12.6, 1.2, 3.4);
    },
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

  /*
   * What the ornaments hang from, different for every holiday.
   * "span" is the width of one loop, "sag" its depth and "glow" how much the ornaments shine:
   * only Christmas has real lights. "drops" are the thread lengths, in turn.
   * "draw" paints the still part; "line" gives the height of the loops at any x.
   */
  const garlands = {
    christmas: {
      span: 190, sag: 20, glow: 1, drops: [0], thread: "#6b7168",
      draw(paint, width, line) {
        paint.strokeStyle = "#3d4a40";
        paint.lineWidth = 1.5;
        strokeLine(paint, along(width, 4, line));
      }
    },
    newyear: {
      // Tinsel: thousands of foil strips around a cord.
      span: 250, sag: 15, glow: 0.35, drops: [8, 20, 12, 25, 6], thread: "rgba(255, 224, 150, .7)",
      draw(paint, width, line, peaks, random) {
        const foil = ["#fff3c9", "#ffce5c", "#d79a2b", "#f3f5fb", "#b9c0d0", "#ffdf8a", "#a8741c"];
        paint.lineWidth = 1.1;
        for (let x = 0; x <= width; x += 0.55) {
          const angle = random(0, tau);
          const reach = random(3, 8);
          const y = line(x);
          paint.strokeStyle = foil[Math.floor(random(0, foil.length))];
          paint.globalAlpha = random(0.5, 1);
          strokeLine(paint, [[x, y], [x + Math.cos(angle) * reach, y + Math.sin(angle) * reach]]);
        }
        paint.globalAlpha = 1;
      }
    },
    valentine: {
      // A satin ribbon with a bow at every end; the ornaments are held by small clothespins.
      span: 220, sag: 19, glow: 0.2, drops: [3], pins: true, thread: "#c9a27a",
      draw(paint, width, line, peaks) {
        const edge = (offset) => along(width, 3, (x) => line(x) + offset);
        paint.lineWidth = 7;
        paint.strokeStyle = "#c9264f";
        strokeLine(paint, edge(1));
        paint.lineWidth = 4.4;
        paint.strokeStyle = "#f0507b";
        strokeLine(paint, edge(0.4));
        paint.lineWidth = 1.3;
        paint.strokeStyle = "rgba(255, 205, 220, .85)";
        strokeLine(paint, edge(-0.9));
        peaks.forEach((x) => bow(paint, x, 5, 13, "#ff6b92", "#c9264f"));
      }
    },
    martisor: {
      // The red and white cord, tied in a bow with two loose ends.
      span: 200, sag: 17, glow: 0, drops: [2, 12, 5], thread: "#f5f2ee",
      draw(paint, width, line, peaks) {
        const points = along(width, 3, line);
        paint.lineWidth = 5.4;
        paint.strokeStyle = "rgba(0, 0, 0, .5)";
        strokeLine(paint, points);
        paint.lineWidth = 4;
        paint.strokeStyle = "#f7f3ee";
        strokeLine(paint, points);
        // Slanted red turns make it look twisted.
        paint.strokeStyle = "#d8303c";
        paint.lineWidth = 3;
        for (let x = 0; x < width; x += 8) strokeLine(paint, [[x - 1.6, line(x) + 1.7], [x + 1.6, line(x) - 1.7]]);
        peaks.forEach((x, index) => bow(paint, x, 4, 11, ...(index % 2 ? ["#f8f4f0", "#cfc6bf"] : ["#e2303c", "#a81f2a"])));
      }
    },
    easter: {
      // A spring vine with leaves and small flowers.
      span: 180, sag: 16, glow: 0, drops: [5, 13, 8], thread: "#ffd9e3",
      draw(paint, width, line, peaks, random) {
        const twist = (shift) => along(width, 3, (x) => line(x) + Math.sin(x * 0.09 + shift) * 1.8);
        paint.lineWidth = 1.8;
        paint.strokeStyle = "#4b7f45";
        strokeLine(paint, twist(0));
        paint.strokeStyle = "#6ba35c";
        strokeLine(paint, twist(Math.PI));
        const greens = ["#5fa353", "#7fc36c", "#4b8a48", "#9ad683"];
        for (let x = 2; x < width; x += random(5, 9)) {
          paint.save();
          paint.translate(x, line(x));
          paint.rotate(random(-0.9, 0.9) + (random() < 0.5 ? Math.PI / 2 : -Math.PI / 2) + random(-0.5, 0.5));
          paint.fillStyle = greens[Math.floor(random(0, 4))];
          const long = random(8, 12);
          paint.beginPath();
          paint.moveTo(0, 0);
          paint.quadraticCurveTo(long * 0.5, -4.4, long, 0);
          paint.quadraticCurveTo(long * 0.5, 4.4, 0, 0);
          paint.fill();
          paint.restore();
        }
        const petals = ["#ffb3c7", "#fff", "#ffe08a", "#cdb8f5"];
        for (let x = 12; x < width; x += random(22, 44)) {
          const color = Math.floor(random(0, 4));
          paint.fillStyle = petals[color];
          scaled(paint, x, line(x) + random(-3, 3), random(3.4, 5), () => blossom(paint, color === 2 ? "#f08a3c" : "#ffc94d"));
        }
      }
    },
    halloween: {
      // Cobwebs stretched under the bar; everything hangs from them on uneven threads.
      span: 240, sag: 22, glow: 0.45, drops: [4, 18, 9, 24, 2, 14], thread: "rgba(222, 216, 238, .6)",
      draw(paint, width, line, peaks, random) {
        paint.strokeStyle = "rgba(226, 220, 242, .75)";
        paint.lineWidth = 1.1;
        strokeLine(paint, along(width, 3, line));
        peaks.slice(0, -1).forEach((from, index) => {
          const to = peaks[index + 1];
          const middle = (from + to) / 2;
          // Threads fan out from the middle of the bar and scalloped rings join them.
          const spokes = Array.from({ length: 11 }, (_, step) => {
            const x = from + ((to - from) * step) / 10;
            return [x, line(x)];
          });
          paint.lineWidth = 0.7;
          paint.strokeStyle = "rgba(226, 220, 242, .42)";
          spokes.slice(1, -1).forEach(([x, y]) => strokeLine(paint, [[middle + (x - middle) * 0.12, 0], [x, y]]));
          for (const ring of [0.38, 0.62, 0.83]) {
            for (let step = 1; step < 9; step += 1) {
              if (random() < 0.12) continue;
              const at = ([x, y]) => [middle + (x - middle) * (0.12 + 0.88 * ring), y * ring];
              const [a, b] = [at(spokes[step]), at(spokes[step + 1])];
              paint.beginPath();
              paint.moveTo(...a);
              paint.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 2.4, ...b);
              paint.stroke();
            }
          }
          // Loose threads near the ends.
          paint.beginPath();
          paint.moveTo(from, 0);
          paint.quadraticCurveTo(from + 5, 16, from + random(-4, 4), random(24, 40));
          paint.stroke();
        });
      }
    }
  };

  function along(width, step, line) {
    const points = [];
    for (let x = 0; x <= width + step; x += step) points.push([x, line(x)]);
    return points;
  }

  function addGarland() {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) return;
    canvas.className = "holiday-lights";
    canvas.setAttribute("aria-hidden", "true");
    document.body.append(canvas);

    const garland = garlands[name];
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
    let still = null;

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
      return 2 + 4 * garland.sag * u * (1 - u);
    }

    // The still part is painted once for every window size.
    function paintGarland() {
      const ratio = context.canvas.width / width;
      still = document.createElement("canvas");
      still.width = canvas.width;
      still.height = canvas.height;
      const paint = still.getContext("2d");
      paint.scale(ratio, ratio);
      paint.lineJoin = "round";
      const peaks = Array.from({ length: spans + 1 }, (_, index) => (index / spans) * width);
      garland.draw(paint, width, wireY, peaks, dice(7));
    }

    function drawBulb(bulb, light) {
      const [shape, color] = hanging[bulb.kind];
      context.save();
      context.translate(bulb.x, bulb.y);
      context.rotate(bulb.angle);
      context.fillStyle = garland.thread;
      context.fillRect(-0.6, 0, 1.2, bulb.drop + 5);
      context.translate(0, bulb.drop);
      context.globalAlpha = light * garland.glow;
      if (garland.glow) context.drawImage(glows[bulb.kind], -30, -19, 60, 60);
      // Only lights get darker between the twinkles.
      const strength = garland.glow === 1 ? light : 1;
      context.globalAlpha = 0.55 + strength * 0.45;
      ornaments[shape](context, `rgb(${color})`);
      if (glossy.has(shape)) {
        context.globalAlpha = strength * 0.6;
        context.fillStyle = "#fff";
        context.beginPath();
        context.ellipse(-1.6, 8, 1, 2.1, 0.3, 0, tau);
        context.fill();
        context.globalAlpha = 1;
        context.fillStyle = "#4d5a50";
        context.fillRect(-1.8, 0, 3.6, 4.5);
      }
      if (garland.pins) {
        context.globalAlpha = 1;
        context.fillStyle = "#e2bd92";
        context.fillRect(-1.7, -5, 3.4, 10);
        context.fillStyle = "#8d6a48";
        context.fillRect(-1.7, -0.6, 3.4, 1.2);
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
        const distance = Math.hypot(position.x - bulb.x, position.y - bulb.y - bulb.drop - 10);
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
      const hit = bulbs.find((bulb) => Math.hypot(position.x - bulb.x, position.y - bulb.y - bulb.drop - 10) < 20);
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
        spans = Math.max(2, Math.round(width / garland.span));
        const count = spans * 5;
        bulbs = Array.from({ length: count }, (_, index) => {
          const x = ((index + 0.5) / count) * width;
          return {
            index, x, y: wireY(x), kind: index % hanging.length, drop: garland.drops[index % garland.drops.length],
            pace: 0.9 + Math.random() * 1.4, phase: Math.random() * tau,
            angle: 0, velocity: 0, excited: 0, wait: 0
          };
        });
        paintGarland();
      },
      step(time, elapsed) {
        context.clearRect(0, 0, width, height);
        context.drawImage(still, 0, 0, width, height);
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

  // The same numbers every time, so the panels do not change when the window is resized.
  function dice(seed) {
    let state = seed;
    return (from = 0, to = 1) => {
      state = (state * 1664525 + 1013904223) % 4294967296;
      return from + (state / 4294967296) * (to - from);
    };
  }

  function strokeLine(paint, points) {
    paint.beginPath();
    for (const [x, y] of points) paint.lineTo(x, y);
    paint.stroke();
  }

  // Draws the same corner art in all four corners. The art starts at 0,0 and grows right and down.
  function inCorners(paint, width, height, draw) {
    [[0, 0, 1, 1], [width, 0, -1, 1], [0, height, 1, -1], [width, height, -1, -1]].forEach(([x, y, flipX, flipY], corner) => {
      paint.save();
      paint.translate(x, y);
      paint.scale(flipX, flipY);
      draw(corner);
      paint.restore();
    });
  }

  // Keeps what is near the corners and fades the rest, so the text stays easy to read.
  function fadeFromCorners(paint, width, height, reach) {
    const mask = document.createElement("canvas");
    mask.width = Math.ceil(width);
    mask.height = Math.ceil(height);
    const shade = mask.getContext("2d");
    inCorners(shade, width, height, () => {
      const fade = shade.createRadialGradient(0, 0, 0, 0, 0, reach);
      fade.addColorStop(0, "#000");
      fade.addColorStop(1, "rgba(0, 0, 0, 0)");
      shade.fillStyle = fade;
      shade.fillRect(0, 0, reach, reach);
    });
    paint.globalCompositeOperation = "destination-in";
    paint.drawImage(mask, 0, 0, width, height);
    paint.globalCompositeOperation = "source-over";
  }

  function glint(paint, x, y, size, color) {
    if (size < 0.3) return;
    paint.fillStyle = color;
    paint.beginPath();
    for (let point = 0; point < 8; point += 1) {
      const reach = point % 2 ? size * 0.16 : size;
      paint.lineTo(x + Math.cos((point / 8) * tau) * reach, y + Math.sin((point / 8) * tau) * reach);
    }
    paint.fill();
  }

  // Places for glints that light up one after another.
  function twinkles(random, count, place, colors) {
    const spots = Array.from({ length: count }, (_, index) =>
      ({ at: place(random), pace: random(0.5, 1.2), phase: random(0, tau), color: colors[index % colors.length] }));
    return (paint, time) => {
      for (const { at: [x, y], pace, phase, color } of spots) {
        glint(paint, x, y, 5.5 * Math.max(0, Math.sin(time * pace + phase)) ** 6, color);
      }
    };
  }

  function bow(paint, x, y, size, color, shade) {
    scaled(paint, x, y, size, () => {
      paint.strokeStyle = shade;
      paint.lineWidth = 0.08;
      for (const side of [-1, 1]) {
        paint.fillStyle = shade;
        paint.beginPath();
        paint.moveTo(0, 0);
        paint.quadraticCurveTo(side * 0.25, 0.6, side * 0.75, 1.15);
        paint.lineTo(side * 0.36, 1.1);
        paint.lineTo(side * 0.22, 1.35);
        paint.quadraticCurveTo(side * -0.05, 0.6, 0, 0);
        paint.fill();
        paint.fillStyle = color;
        paint.beginPath();
        paint.moveTo(0, 0);
        paint.bezierCurveTo(side * 0.5, -0.95, side * 1.35, -0.75, side * 1.1, 0);
        paint.bezierCurveTo(side * 1.2, 0.55, side * 0.5, 0.5, 0, 0);
        paint.fill();
        paint.stroke();
      }
      paint.fillStyle = shade;
      disc(paint, 0, 0, 0.24);
    });
  }

  /*
   * What each holiday does to the panels. "inside" is a still texture behind the text.
   * "edge" decorates the border: it draws the still part and returns the moving part, if any.
   * The panel starts at 0,0; "small" is for the three step icons.
   * The mouse melts the texture ("melts") or lights it up.
   */
  const panelArt = {
    christmas: {
      melts: true,
      inside(paint, width, height, random) {
        const haze = (x0, y0, x1, y1) => {
          const fade = paint.createLinearGradient(x0, y0, x1, y1);
          fade.addColorStop(0, "rgba(190, 220, 250, .13)");
          fade.addColorStop(1, "rgba(190, 220, 250, 0)");
          paint.fillStyle = fade;
          paint.fillRect(0, 0, width, height);
        };
        haze(0, 0, 0, 46);
        haze(0, height, 0, height - 60);
        haze(0, 0, 60, 0);
        haze(width, 0, width - 60, 0);

        // Ice grows like a fern: a bent stem with smaller stems on both sides.
        const grow = (x, y, angle, length, depth) => {
          const steps = Math.max(4, Math.round(length / 7));
          const bend = random(-0.035, 0.035);
          const points = [[x, y]];
          for (let step = 1; step <= steps; step += 1) {
            angle += bend;
            x += Math.cos(angle) * (length / steps);
            y += Math.sin(angle) * (length / steps);
            points.push([x, y]);
            if (depth < 2 && step < steps) {
              const side = length * (depth ? 0.3 : 0.36) * (1 - step / steps) * random(0.7, 1.15) + 2;
              grow(x, y, angle - 0.95, side, depth + 1);
              grow(x, y, angle + 0.95, side, depth + 1);
            }
          }
          paint.strokeStyle = `rgba(205, 230, 255, ${[0.34, 0.2, 0.13][depth]})`;
          paint.lineWidth = [1.3, 0.8, 0.6][depth];
          strokeLine(paint, points);
        };
        const reach = Math.min(190, width * 0.34, height * 0.75);
        inCorners(paint, width, height, () => {
          for (let index = 0; index < 5; index += 1) {
            grow(random(-4, 10), random(-4, 10), 0.08 + index * 0.35 + random(-0.08, 0.08), reach * random(0.55, 1), 0);
          }
        });
        for (let x = random(150, 230); x < width - 150; x += random(60, 130)) {
          grow(x, height + 2, -Math.PI / 2 + random(-0.5, 0.5), random(18, 46), 0);
        }
      },
      edge(paint, width, height, random, small) {
        // Icicles first, so the snow covers nothing of them.
        const tips = [];
        for (let x = small ? 9 : 16; x < width - (small ? 7 : 14); x += small ? random(6, 10) : random(5, 13)) {
          if (!small && random() < 0.16) x += random(20, 70);
          if (x > width - 12) break;
          const length = small ? random(3, 9) : random(4, 11) + random() ** 2.4 * 18;
          const half = Math.min(2.9, 1.2 + length * 0.08);
          const ice = paint.createLinearGradient(0, height, 0, height + length);
          ice.addColorStop(0, "rgba(226, 241, 255, .92)");
          ice.addColorStop(0.5, "rgba(168, 208, 244, .7)");
          ice.addColorStop(1, "rgba(225, 242, 255, .85)");
          paint.fillStyle = ice;
          paint.beginPath();
          paint.moveTo(x - half - 1.6, height - 1);
          paint.bezierCurveTo(x - half, height + 1.5, x - half * 0.75, height + length * 0.55, x - 0.5, height + length);
          paint.lineTo(x + 0.5, height + length);
          paint.bezierCurveTo(x + half * 0.75, height + length * 0.55, x + half, height + 1.5, x + half + 1.6, height - 1);
          paint.fill();
          paint.strokeStyle = "rgba(255, 255, 255, .75)";
          paint.lineWidth = 0.6;
          strokeLine(paint, [[x - half * 0.35, height + 1], [x - 0.2, height + length * 0.7]]);
          if (length > 12) tips.push([x, height + length]);
        }

        // Snow is deeper toward the ends and thin where the car drives.
        const [a, b, c] = [random(0, tau), random(0, tau), random(0, tau)];
        const depth = (x) => {
          const end = Math.min(x, width - x);
          const round = Math.min(1, Math.max(0, end + 3) / 9) ** 0.5;
          if (small) return round * (4.6 + Math.sin(x * 0.17 + a) * 1.1);
          const drift = 6.5 * Math.exp(-end / 70);
          return round * (5 + drift + Math.sin(x * 0.021 + a) * 1.5 + Math.sin(x * 0.058 + b) * 0.9);
        };
        const lip = (x) => (small ? 1.8 : 2.6) + Math.sin(x * 0.11 + c) * 1.1 + Math.sin(x * 0.043 + a) * 1.3;
        const corner = (x) => Math.max(0, 7 - Math.min(x + 2, width + 2 - x)) ** 1.5 * 0.35;
        const snow = paint.createLinearGradient(0, -12, 0, 6);
        snow.addColorStop(0, "#fff");
        snow.addColorStop(0.6, "#eef5fd");
        snow.addColorStop(1, "#b9d0e8");
        paint.fillStyle = snow;
        paint.beginPath();
        for (let x = -2; x <= width + 2; x += 1) paint.lineTo(x, corner(x) - depth(x));
        for (let x = width + 2; x >= -2; x -= 1) paint.lineTo(x, corner(x) + lip(x));
        paint.fill();
        if (small) return undefined;

        const sparkle = twinkles(random, Math.round(width / 60), (roll) => {
          const x = roll(8, width - 8);
          return roll() < 0.6 || !tips.length ? [x, -depth(x) * 0.5] : tips[Math.floor(roll(0, tips.length))];
        }, ["#fff", "#cfe8ff"]);
        return (live, time) => {
          sparkle(live, time);
          // Now and then a drop falls from one of the long icicles.
          if (!tips.length) return;
          const turn = Math.floor(time / 2.6);
          const age = time - turn * 2.6;
          const [x, y] = tips[(turn * 7) % tips.length];
          const size = Math.min(1, age / 1.6) * 1.7;
          const fall = Math.max(0, age - 1.6) ** 2 * 130;
          live.fillStyle = `rgba(205, 232, 255, ${Math.max(0, 0.95 - fall / 24)})`;
          disc(live, x, y + size * 0.5 + fall, size);
        };
      }
    },

    newyear: {
      inside(paint, width, height) {
        // Art deco fans, like on an old party invitation.
        const reach = Math.min(170, width * 0.32, height * 0.62);
        inCorners(paint, width, height, () => {
          for (let ring = 1; ring <= 6; ring += 1) {
            const radius = (reach * ring) / 6;
            paint.strokeStyle = `rgba(255, 206, 92, ${0.5 - ring * 0.055})`;
            paint.lineWidth = ring % 2 ? 1.4 : 0.7;
            paint.beginPath();
            paint.arc(0, 0, radius, 0, tau / 4);
            paint.stroke();
            const rays = 3 + ring * 2;
            paint.lineWidth = 0.7;
            for (let ray = 0; ray <= rays; ray += 1) {
              const angle = (ray / rays) * (tau / 4);
              strokeLine(paint, [
                [Math.cos(angle) * (radius - reach / 6), Math.sin(angle) * (radius - reach / 6)],
                [Math.cos(angle) * radius, Math.sin(angle) * radius]
              ]);
            }
            for (let bead = 0; bead < ring && ring % 2 === 0; bead += 1) {
              const angle = ((bead + 0.5) / ring) * (tau / 4);
              paint.fillStyle = ["rgba(255, 120, 150, .4)", "rgba(110, 200, 255, .4)", "rgba(255, 224, 150, .45)"][bead % 3];
              disc(paint, Math.cos(angle) * (radius + reach / 12), Math.sin(angle) * (radius + reach / 12), 2);
            }
          }
        });
      },
      edge(paint, width, height, random, small) {
        const colors = ["#ffce5c", "#ffe9ad", "#d9a032", "#ffce5c", "#fff6dc", "#ff8fa8", "#8fd0ff", "#ffce5c"];
        const foil = paint.createLinearGradient(0, 0, width, 0);
        for (let stop = 0; stop <= 8; stop += 1) foil.addColorStop(stop / 8, stop % 2 ? "#fff0bd" : "#c8912c");
        paint.strokeStyle = foil;
        paint.lineWidth = small ? 1.4 : 1.8;
        paint.beginPath();
        paint.roundRect(0.5, 0.5, width - 1, height - 1, small ? 9 : 10);
        paint.stroke();
        // Glitter lies on the top edge and spills over the bottom one.
        for (let index = 0; index < width * (small ? 2.4 : 1.7); index += 1) {
          const bottom = random() < 0.45;
          const spread = random() ** 2.6 * (small ? 6 : 13);
          const x = random(4, width - 4);
          paint.globalAlpha = 1 - spread / 16;
          paint.fillStyle = colors[Math.floor(random(0, colors.length))];
          const size = random(0.6, small ? 1.5 : 2.1);
          paint.fillRect(x, bottom ? height - 1 + spread : 1 - spread * 0.45, size, size);
        }
        paint.globalAlpha = 1;
        if (small) return undefined;
        return twinkles(random, Math.round(width / 38), (roll) =>
          [roll(4, width - 4), roll() < 0.5 ? roll(-3, 1) : height + roll(0, 7)], ["#fff6dc", "#ffce5c", "#ffb3c4", "#fff", "#b5e0ff"]);
      }
    },

    valentine: {
      inside(paint, width, height) {
        // A quilt: stitched diamonds with a heart in each.
        const cell = 34;
        paint.strokeStyle = "rgba(255, 150, 185, .5)";
        paint.lineWidth = 1;
        paint.setLineDash([4, 4]);
        for (let start = -Math.ceil(height / cell) * cell; start < width; start += cell) {
          strokeLine(paint, [[start, 0], [start + height, height]]);
          strokeLine(paint, [[start + height, 0], [start, height]]);
        }
        paint.setLineDash([]);
        const offset = height % cell;
        for (let row = 0; row * (cell / 2) < height + cell; row += 1) {
          for (let x = (row % 2) * (cell / 2); x < width + cell; x += cell) {
            // Hearts sit where the diamonds are, whatever the height of the panel is.
            paint.fillStyle = row % 3 ? "rgba(255, 90, 130, .42)" : "rgba(255, 190, 210, .4)";
            scaled(paint, x + (offset > cell / 2 ? 0 : cell / 2), row * (cell / 2), 4.6, () => {
              heartPath(paint);
              paint.fill();
            });
          }
        }
        fadeFromCorners(paint, width, height, Math.min(270, width * 0.55, height * 1.1));
      },
      edge(paint, width, height, random, small) {
        // Lace along the bottom, a satin edge on top and a bow.
        const count = Math.max(4, Math.round((width - 16) / (small ? 8 : 15)));
        const step = (width - 16) / count;
        const deep = small ? 5 : 11;
        for (let index = 0; index < count; index += 1) {
          const x = 8 + (index + 0.5) * step;
          paint.fillStyle = "rgba(255, 232, 240, .93)";
          paint.beginPath();
          paint.ellipse(x, height, step / 2 + 0.3, deep, 0, 0, Math.PI);
          paint.fill();
          paint.globalCompositeOperation = "destination-out";
          if (small) disc(paint, x, height + 2.3, 1);
          else {
            scaled(paint, x, height + 4.6, 2.7, () => {
              heartPath(paint);
              paint.fill();
            });
            for (const angle of [0.35, 0.95, 1.57, 2.19, 2.79]) disc(paint, x + Math.cos(angle) * step * 0.39, height + Math.sin(angle) * (deep - 1.9), 0.75);
          }
          paint.globalCompositeOperation = "source-over";
        }
        const satin = paint.createLinearGradient(0, -2, 0, 3);
        satin.addColorStop(0, "#ff9dbb");
        satin.addColorStop(1, "#d92f59");
        paint.strokeStyle = satin;
        paint.lineWidth = small ? 2.4 : 3.6;
        paint.lineCap = "round";
        strokeLine(paint, [[8, 0], [width - 8, 0]]);
        if (small) {
          bow(paint, width - 7, 1, 7, "#ff5c85", "#c9264f");
          return undefined;
        }
        bow(paint, width * 0.2, 0, 15, "#ff5c85", "#c9264f");
        return twinkles(random, Math.round(width / 80), (roll) =>
          roll() < 0.5 ? [roll(60, width - 10), 0] : [roll(10, width - 10), height + roll(2, 9)], ["#fff", "#ffd3e0"]);
      }
    },

    martisor: {
      inside(paint, width, height) {
        // Cross-stitch, as on a traditional Romanian blouse.
        const motif = [
          "...r.....r...", "..rrr...rrr..", ".rr.rr.rr.rr.", "rr.w.rrr.w.rr", ".rr.rr.rr.rr.", "..rrr.w.rrr..",
          "...r.www.r...", "..rrr.w.rrr..", ".rr.rr.rr.rr.", "rr.w.rrr.w.rr", ".rr.rr.rr.rr.", "..rrr...rrr..",
          "...r.....r...", "......w......"
        ];
        const cell = 5;
        paint.lineWidth = 1.2;
        for (let row = 0; row * cell < height; row += 1) {
          for (let column = 0; column * cell < width; column += 1) {
            // Mirrored from the middle, so both sides look the same.
            const across = Math.min(column, Math.floor(width / cell) - column);
            const down = Math.min(row, Math.floor(height / cell) - row);
            const stitch = motif[Math.max(0, down) % 14][Math.max(0, across) % 13];
            if (stitch === ".") continue;
            paint.strokeStyle = stitch === "r" ? "rgba(236, 58, 70, .62)" : "rgba(250, 244, 238, .62)";
            const [x, y] = [column * cell + 1, row * cell + 1];
            paint.beginPath();
            paint.moveTo(x, y);
            paint.lineTo(x + 3, y + 3);
            paint.moveTo(x + 3, y);
            paint.lineTo(x, y + 3);
            paint.stroke();
          }
        }
        fadeFromCorners(paint, width, height, Math.min(220, width * 0.45, height * 0.9));
      },
      edge(paint, width, height, random, small) {
        // The twisted red and white cord goes all around.
        const cord = (dash, color, thickness) => {
          paint.strokeStyle = color;
          paint.lineWidth = thickness;
          paint.setLineDash(dash);
          paint.beginPath();
          paint.roundRect(0.5, 0.5, width - 1, height - 1, small ? 9 : 10);
          paint.stroke();
        };
        const thick = small ? 2.4 : 3.6;
        cord([], "rgba(0, 0, 0, .45)", thick + 1.4);
        cord([], "#f7f3ee", thick);
        cord(small ? [4, 4] : [6, 6], "#d8303c", thick);
        paint.setLineDash([]);

        const snowdrop = (x, tall, lean) => {
          paint.strokeStyle = "#5fa964";
          paint.lineWidth = 1.5;
          paint.beginPath();
          paint.moveTo(x, 0);
          paint.quadraticCurveTo(x + lean * 0.1, -tall * 0.9, x + lean * 0.7, -tall);
          paint.quadraticCurveTo(x + lean * 1.1, -tall, x + lean * 1.15, -tall + 3);
          paint.stroke();
          paint.fillStyle = "#4c9553";
          paint.beginPath();
          paint.moveTo(x - 1, 0);
          paint.quadraticCurveTo(x - lean * 0.7, -tall * 0.4, x - lean * 0.6, -tall * 0.72);
          paint.quadraticCurveTo(x - lean * 0.1, -tall * 0.4, x + 1.4, 0);
          paint.fill();
          for (const turn of [-0.5, 0.5, 0]) {
            paint.save();
            paint.translate(x + lean * 1.15, -tall + 3);
            paint.rotate(turn);
            paint.fillStyle = turn ? "#e4ebe6" : "#fff";
            paint.beginPath();
            paint.ellipse(0, 4, 1.9, 4.2, 0, 0, tau);
            paint.fill();
            paint.restore();
          }
        };
        if (small) {
          bow(paint, width / 2, 0, 6, "#e2303c", "#a81f2a");
          return undefined;
        }
        for (const [x, tall, lean] of [[20, 14, 6], [31, 20, 7], [42, 15, 6], [54, 11, 5]]) {
          snowdrop(x, tall, lean);
          snowdrop(width - x - 6, tall * random(0.85, 1.08), -lean);
        }
        // Two tassels swing from the bottom.
        return (live, time) => {
          [["#e2303c", -7, 0], ["#f8f4f0", 7, 1.1]].forEach(([color, side, late]) => {
            live.save();
            live.translate(width * 0.5 + side * 0.4, height);
            live.rotate(Math.sin(time * 1.5 + late) * 0.14 - side * 0.035);
            live.strokeStyle = color;
            live.fillStyle = color;
            live.lineWidth = 1.2;
            strokeLine(live, [[0, 0], [0, 10]]);
            disc(live, 0, 11, 2.7);
            for (let thread = -3; thread <= 3; thread += 1) strokeLine(live, [[thread * 0.5, 13], [thread * 1.15, 24]]);
            live.strokeStyle = color === "#e2303c" ? "#f8f4f0" : "#e2303c";
            strokeLine(live, [[-2, 14], [2, 14]]);
            live.restore();
          });
          bow(live, width * 0.5, height, 6.5, "#e2303c", "#a81f2a");
        };
      }
    },

    easter: {
      inside(paint, width, height, random) {
        // Vines curl out of the corners, with leaves and pastel flowers.
        const colors = ["#ffb3c7", "#ffe08a", "#cdb8f5", "#a9dcff"];
        const vine = (x, y, angle, length, curl) => {
          const points = [[x, y]];
          const steps = Math.round(length / 4);
          for (let step = 1; step <= steps; step += 1) {
            angle += curl * (0.25 + (step / steps) ** 2 * 3.2);
            x += Math.cos(angle) * 4;
            y += Math.sin(angle) * 4;
            points.push([x, y]);
            if (step % 5 === 2 && step < steps * 0.8) {
              const side = step % 2 ? 1 : -1;
              paint.save();
              paint.translate(x, y);
              paint.rotate(angle + side * 0.9);
              paint.fillStyle = "rgba(140, 205, 130, .38)";
              paint.beginPath();
              paint.moveTo(0, 0);
              paint.quadraticCurveTo(6, -5, 13, 0);
              paint.quadraticCurveTo(6, 5, 0, 0);
              paint.fill();
              paint.restore();
            }
            if (step % 11 === 8) {
              paint.globalAlpha = 0.45;
              paint.fillStyle = colors[Math.floor(random(0, 4))];
              scaled(paint, x, y, random(5, 7.5), () => blossom(paint, "#fff3c4"));
              paint.globalAlpha = 1;
            }
          }
          paint.strokeStyle = "rgba(140, 205, 130, .42)";
          paint.lineWidth = 1.4;
          strokeLine(paint, points);
        };
        const reach = Math.min(230, width * 0.42, height * 0.85);
        inCorners(paint, width, height, () => {
          vine(0, 0, 0.35, reach, 0.05);
          vine(0, 0, 1.2, reach * 0.72, -0.05);
          vine(0, 0, 0.8, reach * 0.62, 0.075);
        });
      },
      edge(paint, width, height, random, small) {
        const blades = [];
        for (let x = 3; x < width - 3; x += small ? 1.7 : 2.3) {
          const end = Math.min(x, width - x);
          const tall = small ? random(3, 8) : random(3.5, 8) + 9 * Math.exp(-end / 60) * random(0.5, 1);
          blades.push([x, tall, random(-2.5, 2.5), ["#4f9a4c", "#6fbb5c", "#8fd070", "#3f8443"][Math.floor(random(0, 4))]]);
        }
        const eggs = small ? [[width - 9, 4.6, "#ffb3c7"]] : [
          [19, 9.5, "#ffb3c7"], [37, 8, "#a9dcff"], [width - 20, 9.5, "#ffe08a"], [width - 39, 8.4, "#cdb8f5"], [width - 56, 7, "#aee3b0"]
        ];
        const flowers = [];
        for (let x = random(60, 90); !small && x < width - 60; x += random(36, 95)) {
          flowers.push([x, random(6, 10), random(2.6, 3.6), ["#ffb3c7", "#ffe08a", "#cdb8f5", "#fff"][Math.floor(random(0, 4))]]);
        }
        for (const [x, size, color] of eggs) {
          scaled(paint, x, 1 - (size / 7) * 18.5, size / 7, () => {
            paint.fillStyle = color;
            eggPath(paint);
            paint.fill();
            paint.save();
            paint.clip();
            paint.strokeStyle = "rgba(255, 255, 255, .85)";
            paint.lineWidth = 1.4;
            strokeLine(paint, Array.from({ length: 9 }, (_, index) => [index * 2 - 8, 10 + (index % 2) * 2.4]));
            paint.restore();
          });
        }
        return (live, time) => {
          live.lineCap = "round";
          live.lineWidth = 1.5;
          for (const [x, tall, lean, color] of blades) {
            const wind = Math.sin(time * 1.3 + x * 0.022) * tall * 0.16;
            live.strokeStyle = color;
            live.beginPath();
            live.moveTo(x, 1.5);
            live.quadraticCurveTo(x, -tall * 0.6, x + lean + wind, -tall);
            live.stroke();
          }
          for (const [x, tall, size, color] of flowers) {
            const wind = Math.sin(time * 1.3 + x * 0.022) * 1.6;
            live.fillStyle = color;
            scaled(live, x + wind, -tall, size, () => blossom(live, color === "#ffe08a" ? "#f08a3c" : "#ffc94d"));
          }
        };
      }
    },

    halloween: {
      inside(paint, width, height, random) {
        // Cobwebs, one in every corner, all different.
        inCorners(paint, width, height, (corner) => {
          const reach = Math.min(185, width * 0.36, height * 0.68) * [1, 0.72, 0.62, 0.95][corner];
          const spokes = Array.from({ length: 6 }, (_, index) =>
            [(index / 5) * (tau / 4) + (index % 5 ? random(-0.06, 0.06) : 0), reach * random(0.8, 1.08)]);
          paint.strokeStyle = "rgba(222, 216, 238, .4)";
          paint.lineWidth = 0.9;
          for (const [angle, length] of spokes) strokeLine(paint, [[0, 0], [Math.cos(angle) * length, Math.sin(angle) * length]]);
          paint.lineWidth = 0.7;
          for (let ring = 1; ring <= 7; ring += 1) {
            const part = (ring / 7.4) ** 1.15;
            for (let index = 0; index < 5; index += 1) {
              // A few threads are torn.
              if (ring > 4 && random() < 0.16) continue;
              const [[a, first], [b, second]] = [spokes[index], spokes[index + 1]];
              const middle = (a + b) / 2;
              const sag = ((first + second) / 2) * part * 0.84;
              paint.beginPath();
              paint.moveTo(Math.cos(a) * first * part, Math.sin(a) * first * part);
              paint.quadraticCurveTo(Math.cos(middle) * sag, Math.sin(middle) * sag, Math.cos(b) * second * part, Math.sin(b) * second * part);
              paint.stroke();
            }
          }
        });
      },
      edge(paint, width, height, random, small) {
        const drips = [];
        for (let x = small ? 9 : 18; x < width - (small ? 6 : 14); x += small ? random(8, 12) : random(13, 40)) {
          drips.push({
            x, half: small ? 2 : random(2.4, 4.4), length: small ? random(3, 8) : 4 + random() ** 2 * 15,
            pace: random(0.35, 0.8), phase: random(0, tau)
          });
        }
        const spider = width * 0.86;
        return (live, time) => {
          const slime = live.createLinearGradient(0, height - 3, 0, height + 22);
          slime.addColorStop(0, "#5f9e2c");
          slime.addColorStop(0.45, "#8fdc45");
          slime.addColorStop(1, "#b9f56b");
          live.fillStyle = slime;
          live.beginPath();
          live.moveTo(7, height - 2);
          live.quadraticCurveTo(8, height + 2, 11, height + 2);
          for (const { x, half, length, pace, phase } of drips) {
            const tip = height + 2 + length * (1 + 0.28 * Math.sin(time * pace + phase));
            live.quadraticCurveTo(x - half, height + 2, x - half, height + 2 + (tip - height - 2) * 0.55);
            live.bezierCurveTo(x - half * 1.25, tip + half, x + half * 1.25, tip + half, x + half, height + 2 + (tip - height - 2) * 0.55);
            live.quadraticCurveTo(x + half, height + 2, x + half + 3, height + 2);
          }
          live.quadraticCurveTo(width - 8, height + 2, width - 7, height - 2);
          live.fill();
          live.fillStyle = "rgba(255, 255, 255, .55)";
          for (const { x, half, length, pace, phase } of drips) {
            if (length < 7) continue;
            live.beginPath();
            live.ellipse(x - half * 0.35, height + 1 + length * (1 + 0.28 * Math.sin(time * pace + phase)), 0.8, 1.7, 0, 0, tau);
            live.fill();
          }
          if (small) return;

          // A spider lets itself down and climbs back.
          const drop = 13 + Math.sin(time * 0.6) * 8;
          live.strokeStyle = "rgba(222, 216, 238, .7)";
          live.lineWidth = 0.8;
          strokeLine(live, [[spider, height], [spider, height + drop]]);
          live.strokeStyle = "#a184d6";
          live.lineWidth = 1.1;
          for (const side of [-1, 1]) {
            for (let leg = 0; leg < 4; leg += 1) {
              const wiggle = Math.sin(time * 5 + leg * 1.7) * 0.6;
              strokeLine(live, [[spider, height + drop + 3],
                [spider + side * 5.5, height + drop - 1 + leg * 2 + wiggle], [spider + side * 7.5, height + drop + 2.5 + leg * 2.2]]);
            }
          }
          live.fillStyle = "#7d5cba";
          disc(live, spider, height + drop + 3, 4);
          live.fillStyle = "#fff";
          disc(live, spider - 1.5, height + drop + 3.6, 1.2);
          disc(live, spider + 1.5, height + drop + 3.6, 1.2);
          live.fillStyle = "#1b1720";
          disc(live, spider - 1.4, height + drop + 4, 0.6);
          disc(live, spider + 1.4, height + drop + 4, 0.6);
        };
      }
    }
  };

  function addPanelArt() {
    const art = panelArt[name];
    const layer = (className) => {
      const canvas = document.createElement("canvas");
      canvas.className = className;
      canvas.setAttribute("aria-hidden", "true");
      return canvas;
    };
    const bitmap = (width, height) => {
      const canvas = document.createElement("canvas");
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.ceil(width * ratio);
      canvas.height = Math.ceil(height * ratio);
      const paint = canvas.getContext("2d");
      paint.scale(ratio, ratio);
      return [canvas, paint];
    };

    // The border art reaches outside the panel by these distances; holidays.css has the same ones.
    const [side, above, below] = [10, 26, 32];
    function addEdge(frame, seed, small) {
      const canvas = layer("panel-edge");
      frame.append(canvas);
      let still = null;
      let live = null;
      let size = [0, 0];
      runCanvas(canvas, {
        resize(width, height) {
          size = [width, height];
          const [picture, paint] = bitmap(width, height);
          paint.translate(side, above);
          live = art.edge(paint, width - side * 2, height - above - below, dice(seed), small);
          still = picture;
        },
        step(time) {
          const context = canvas.getContext("2d");
          context.clearRect(0, 0, ...size);
          context.drawImage(still, 0, 0, ...size);
          if (!live) return;
          context.save();
          context.translate(side, above);
          live(context, time);
          context.restore();
        }
      }, small);
    }

    /*
     * The mouse wipes a coarse grid laid over the panel. Every cell keeps its own level and
     * comes back by itself, so nothing returns at once, however much is wiped.
     * The texture is drawn again only until the last cell is back.
     */
    function addTexture(panel, seed) {
      const canvas = layer("panel-texture");
      panel.prepend(canvas);
      const context = canvas.getContext("2d");
      // Seconds until a fully wiped spot is back.
      const life = art.melts ? 5 : 1.6;
      const radius = 78;
      const cell = 6;
      const mask = document.createElement("canvas");
      const maskPaint = mask.getContext("2d");
      let texture = null;
      let lit = null;
      let litPaint = null;
      let width = 0;
      let height = 0;
      let wiped = null;
      let shown = null;
      let pixels = null;
      let last = null;
      let previous = 0;
      let frame = 0;

      function wipe(x, y) {
        const reach = radius / cell;
        const [column, row] = [x / cell - 0.5, y / cell - 0.5];
        for (let j = Math.max(0, Math.ceil(row - reach)); j <= Math.min(mask.height - 1, row + reach); j += 1) {
          for (let i = Math.max(0, Math.ceil(column - reach)); i <= Math.min(mask.width - 1, column + reach); i += 1) {
            const near = 1 - ((i - column) ** 2 + (j - row) ** 2) / reach ** 2;
            const index = j * mask.width + i;
            if (near > 0) wiped[index] = Math.max(wiped[index], Math.min(1, near * 1.25));
          }
        }
      }

      function draw(now) {
        const elapsed = Math.min((now - (previous || now)) / 1000, 0.1);
        previous = now;
        const appear = 1 - Math.exp(-14 * elapsed);
        let busy = false;
        for (let index = 0; index < wiped.length; index += 1) {
          if (!wiped[index] && !shown[index]) continue;
          wiped[index] = Math.max(0, wiped[index] - elapsed / life);
          // Quick to appear, slow to come back.
          shown[index] = wiped[index] > shown[index]
            ? shown[index] + (wiped[index] - shown[index]) * appear
            : wiped[index];
          const level = shown[index];
          pixels.data[index * 4 + 3] = level * level * (3 - 2 * level) * 242;
          if (wiped[index] || level) busy = true;
        }
        context.clearRect(0, 0, width, height);
        context.drawImage(texture, 0, 0, width, height);
        if (busy) {
          maskPaint.putImageData(pixels, 0, 0);
          const [wide, tall] = [mask.width * cell, mask.height * cell];
          if (art.melts) {
            context.globalCompositeOperation = "destination-out";
            context.drawImage(mask, 0, 0, wide, tall);
          } else {
            litPaint.globalCompositeOperation = "copy";
            litPaint.drawImage(mask, 0, 0, wide, tall);
            litPaint.globalCompositeOperation = "source-in";
            litPaint.drawImage(texture, 0, 0, width, height);
            context.globalCompositeOperation = "lighter";
            context.drawImage(lit, 0, 0, width, height);
          }
          context.globalCompositeOperation = "source-over";
        }
        frame = busy ? requestAnimationFrame(draw) : 0;
        if (!busy) previous = 0;
      }

      new ResizeObserver(() => {
        const { clientWidth, clientHeight } = canvas;
        if (!clientWidth || !clientHeight) return;
        [width, height] = [clientWidth, clientHeight];
        let paint;
        [texture, paint] = bitmap(width, height);
        art.inside(paint, width, height, dice(seed));
        if (!art.melts) [lit, litPaint] = bitmap(width, height);
        mask.width = Math.ceil(width / cell);
        mask.height = Math.ceil(height / cell);
        wiped = new Float32Array(mask.width * mask.height);
        shown = new Float32Array(wiped.length);
        pixels = maskPaint.createImageData(mask.width, mask.height);
        last = null;
        canvas.width = texture.width;
        canvas.height = texture.height;
        context.scale(texture.width / width, texture.height / height);
        cancelAnimationFrame(frame);
        previous = 0;
        draw(performance.now());
      }).observe(canvas);

      panel.addEventListener("pointermove", (event) => {
        if (motion.matches || !texture) return;
        const bounds = canvas.getBoundingClientRect();
        const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, time: event.timeStamp };
        // A fast move is filled in, so it leaves a line and not separate spots.
        const from = last && point.time - last.time < 150 ? last : point;
        const steps = Math.max(1, Math.ceil(Math.hypot(point.x - from.x, point.y - from.y) / 24));
        for (let step = 1; step <= steps; step += 1) {
          wipe(from.x + ((point.x - from.x) * step) / steps, from.y + ((point.y - from.y) * step) / steps);
        }
        last = point;
        if (!frame) frame = requestAnimationFrame(draw);
      }, { passive: true });
      panel.addEventListener("pointerleave", () => { last = null; });
    }

    document.querySelectorAll(".table-wrap, .details").forEach((panel, index) => {
      const frame = part("panel-frame");
      panel.replaceWith(frame);
      frame.append(panel);
      addTexture(panel, 11 + index * 40);
      addEdge(frame, 27 + index * 40, false);
    });
    document.querySelectorAll(".workflow-icon").forEach((icon, index) => addEdge(icon, 5 + index * 9, true));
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
  addPanelArt();
  if (holiday.fireworks) addFireworks();
})();
