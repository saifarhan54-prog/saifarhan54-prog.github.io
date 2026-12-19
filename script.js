// 1. Expanding Custom Cursor
(() => {
  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!dot || !ring || window.matchMedia("(pointer: coarse)").matches) return;

  let mx = -100, my = -100, rx = -100, ry = -100;
  window.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + "px"; dot.style.top = my + "px";
  });
  function animateRing() {
    rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
    ring.style.left = rx + "px"; ring.style.top = ry + "px";
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("a, button, .card, .repo-card")) document.body.classList.add("cursor-hover");
  });
  document.addEventListener("mouseout", (e) => {
    if (e.target.closest("a, button, .card, .repo-card")) document.body.classList.remove("cursor-hover");
  });
})();

// 2. Interactive Elastic String Physics (Cuberto-inspired)
(() => {
  const wrap = document.getElementById("stringWrap");
  const path = document.getElementById("elasticPath");
  if (!wrap || !path) return;

  let targetX = 600, targetY = 60, curY = 60, velY = 0;
  let dragging = false;

  wrap.addEventListener("mousemove", (e) => {
    const rect = wrap.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width) * 1200;
    targetY = Math.max(10, Math.min(110, ((e.clientY - rect.top) / rect.height) * 120));
    dragging = true;
  });
  wrap.addEventListener("mouseleave", () => {
    dragging = false;
    targetX = 600;
    targetY = 60;
  });

  function tick() {
    const k = dragging ? 0.25 : 0.14;
    const damp = dragging ? 0.72 : 0.84;
    velY = (velY + (targetY - curY) * k) * damp;
    curY += velY;
    path.setAttribute("d", `M 0 60 Q ${targetX.toFixed(1)} ${curY.toFixed(1)} 1200 60`);
    requestAnimationFrame(tick);
  }
  tick();
})();

// 3. Scroll Reveal Observer
(() => {
  const els = document.querySelectorAll(".reveal");
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) en.target.classList.add("visible"); });
  }, { threshold: 0.1 });
  els.forEach((el) => obs.observe(el));
})();

// 4. Live GitHub Repos Fetcher
(() => {
  const USER = "saifarhan54-prog";
  const grid = document.getElementById("reposGrid");
  const countEl = document.getElementById("repoCountMetric");
  const LANG_COLORS = {
    Python: "#3572A5", JavaScript: "#f1e05a", TypeScript: "#3178c6",
    "C++": "#f34b7d", C: "#555555", HTML: "#e34c26", CSS: "#563d7c", Jupyter: "#DA5B0B"
  };

  fetch(`https://api.github.com/users/${USER}/repos?sort=updated&per_page=18`)
    .then((r) => r.ok ? r.json() : Promise.reject(r.status))
    .then((repos) => {
      const publicRepos = repos.filter((r) => !r.fork && r.name !== `${USER}.github.io`);
      if (countEl) countEl.textContent = String(repos.length).padStart(2, "0");
      if (!publicRepos.length) {
        grid.innerHTML = `<div class="repo-skeleton">Visit <a href="https://github.com/${USER}" style="color:#ff2e4c">github.com/${USER}</a> to explore repositories.</div>`;
        return;
      }
      grid.innerHTML = publicRepos.slice(0, 9).map((repo) => {
        const lang = repo.language || "Code";
        const color = LANG_COLORS[lang] || "#00E5FF";
        const desc = (repo.description || "Engineering repository — click to inspect architecture and source.").replace(/</g, "&lt;");
        return `
          <a class="repo-card" href="${repo.html_url}" target="_blank" rel="noopener">
            <div>
              <h4><span>${repo.name}</span><span>↗</span></h4>
              <p>${desc}</p>
            </div>
            <div class="repo-meta">
              <span><i class="lang-dot" style="background:${color}"></i>${lang}</span>
              <span>★ ${repo.stargazers_count}</span>
            </div>
          </a>`;
      }).join("");
    })
    .catch(() => {
      if (countEl) countEl.textContent = "LIVE";
      grid.innerHTML = `<div class="repo-skeleton">Explore all live repositories at <a href="https://github.com/${USER}" style="color:#ff2e4c">github.com/${USER} ↗</a></div>`;
    });
})();

// 5. Live F1 2027 Pit-Wall Countdown
(() => {
  const F1_2027 = [
    { r: "PRE-SEASON TEST", name: "Bahrain Pre-Season Testing", loc: "Bahrain International Circuit • Sakhir", date: "2027-02-24T07:00:00Z" },
    { r: "ROUND 01 / 24",   name: "Bahrain Grand Prix",         loc: "Bahrain International Circuit • Sakhir", date: "2027-03-14T15:00:00Z" },
    { r: "ROUND 02 / 24",   name: "Saudi Arabian Grand Prix",   loc: "Jeddah Corniche Circuit • Jeddah",       date: "2027-03-21T17:00:00Z" },
    { r: "ROUND 03 / 24",   name: "Australian Grand Prix",      loc: "Albert Park Circuit • Melbourne",        date: "2027-04-04T05:00:00Z" },
    { r: "ROUND 04 / 24",   name: "Japanese Grand Prix",        loc: "Suzuka Circuit • Suzuka",                date: "2027-04-11T05:00:00Z" },
    { r: "ROUND 05 / 24",   name: "Chinese Grand Prix",         loc: "Shanghai International Circuit",         date: "2027-04-18T07:00:00Z" },
    { r: "ROUND 06 / 24",   name: "Miami Grand Prix",           loc: "Miami International Autodrome • USA",    date: "2027-05-02T20:00:00Z" },
    { r: "ROUND 07 / 24",   name: "Canadian Grand Prix",        loc: "Circuit Gilles-Villeneuve • Montreal",   date: "2027-05-23T18:00:00Z" },
    { r: "ROUND 08 / 24",   name: "Monaco Grand Prix",          loc: "Circuit de Monaco • Monte Carlo",        date: "2027-06-06T13:00:00Z" },
    { r: "ROUND 10 / 24",   name: "British Grand Prix",         loc: "Silverstone Circuit • UK",               date: "2027-07-04T14:00:00Z" },
    { r: "ROUND 12 / 24",   name: "Belgian Grand Prix",         loc: "Spa-Francorchamps • Belgium",            date: "2027-07-25T13:00:00Z" },
    { r: "ROUND 14 / 24",   name: "Italian Grand Prix",         loc: "Autodromo Nazionale Monza • Italy",      date: "2027-09-05T13:00:00Z" },
    { r: "ROUND 18 / 24",   name: "Singapore Grand Prix",       loc: "Marina Bay Street Circuit",              date: "2027-10-10T12:00:00Z" },
    { r: "ROUND 24 / 24",   name: "Abu Dhabi Grand Prix",       loc: "Yas Marina Circuit • UAE",               date: "2027-12-12T13:00:00Z" }
  ];

  function updateClock() {
    const now = Date.now();
    const next = F1_2027.find((e) => Date.parse(e.date) > now) || F1_2027[F1_2027.length - 1];
    document.getElementById("f1Round").textContent = "F1 PIT-WALL // " + next.r;
    document.getElementById("f1RaceName").textContent = next.name;
    document.getElementById("f1Circuit").textContent = next.loc;

    const diff = Math.max(0, Date.parse(next.date) - now);
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    document.getElementById("f1Days").textContent = String(d).padStart(2, "0");
    document.getElementById("f1Hours").textContent = String(h).padStart(2, "0");
    document.getElementById("f1Mins").textContent = String(m).padStart(2, "0");
    document.getElementById("f1Secs").textContent = String(s).padStart(2, "0");
  }
  updateClock();
  setInterval(updateClock, 1000);
})();
