// Secretaryat in a web page, for the portfolio's sandbox: stands in for the desktop app's bridge.
// Tasks start from a few examples and nothing is saved; a finished horse runs off across the
// pasture (or across the whole page it's shown in) instead of out onto the desktop, and the
// stable opens inside the window.
(() => {
  const SEED = ["sketch thumbnails", "email the printer", "water the plants", "finish the case study"];
  let stable = [];
  const listeners = new Set();

  // Shown inside the portfolio's project page: the page around it is see-through, and a
  // finished horse runs out across the whole page (the page draws it) instead of the desktop.
  const embedded = window.parent !== window;
  if (embedded) document.documentElement.classList.add("embedded");

  function runOff({ strip, frameCount, frameW, frameH, fps, direction }) {
    const horse = document.querySelector('.horse[data-state="leaving"]');
    const rect = horse?.getBoundingClientRect() ?? { left: 0, top: 0, width: 108, height: 78 };
    if (horse) horse.style.visibility = "hidden";
    const run = {
      strip: new URL(strip, location.href).href,
      frameCount,
      frameW,
      frameH,
      fps,
      direction,
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      height: rect.height,
    };
    if (embedded) {
      window.parent.postMessage({ type: "secretaryat:run", run }, location.origin);
      return new Promise((resolve) => window.setTimeout(resolve, 1200));
    }
    return runHere(run);
  }

  function runHere({ strip, frameCount, frameW, frameH, fps, direction, x, y, height }) {
    return new Promise((resolve) => {
      const width = (frameW / frameH) * height;
      const el = document.createElement("div");
      el.className = "web-runner";
      Object.assign(el.style, {
        left: `${x - width / 2}px`,
        top: `${y - height / 2}px`,
        width: `${width}px`,
        height: `${height}px`,
        backgroundImage: `url(${strip})`,
        backgroundSize: `${width * frameCount}px ${height}px`,
        transform: `scaleX(${direction})`,
      });
      document.body.append(el);
      let frame = 0;
      const step = window.setInterval(() => {
        frame = (frame + 1) % frameCount;
        el.style.backgroundPositionX = `${-frame * width}px`;
      }, 1000 / fps);
      const distance = direction > 0 ? window.innerWidth - x + width : x + width;
      const anim = el.animate([{ translate: "0 0" }, { translate: `${direction * distance}px 0` }], {
        duration: (distance / 260) * 1000,
        easing: "ease-in",
      });
      anim.onfinish = () => {
        window.clearInterval(step);
        el.remove();
        resolve();
      };
    });
  }

  function showStable() {
    document.querySelector(".web-stable")?.remove();
    const panel = document.createElement("div");
    panel.className = "web-stable";
    const title = document.createElement("p");
    title.className = "scribble";
    title.textContent = "stable";
    panel.append(title);
    const list = document.createElement("ul");
    if (!stable.length) {
      const li = document.createElement("li");
      li.textContent = "No horses home yet. Check off a task.";
      list.append(li);
    }
    for (const horse of stable) {
      const li = document.createElement("li");
      li.textContent = horse.text;
      list.append(li);
    }
    panel.append(list);
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "Close";
    close.addEventListener("click", () => panel.remove());
    panel.append(close);
    document.querySelector(".app").append(panel);
  }

  window.pasture = {
    minimize() {},
    close() {},
    loadTasks: async () => SEED.map((text, i) => ({ id: `seed-${i}`, text })),
    saveTasks: async () => {},
    loadStable: async () => stable,
    saveStable: async (horses) => {
      stable = horses;
    },
    openStable: async () => showStable(),
    onStableChanged: (callback) => {
      listeners.add(callback);
      return () => listeners.delete(callback);
    },
    escapeHorse: (payload) => runOff(payload),
  };
})();
