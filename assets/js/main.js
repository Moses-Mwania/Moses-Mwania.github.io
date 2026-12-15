/* Moses Mwania ePortfolio: page logic */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const IMG = "assets/img/";
  const SDG = Object.fromEntries(window.SDGS.map(s => [s[0], s]));
  const ALL = [...window.CDE.map(p => ({ ...p, kind: "cde" })), ...window.PRO.map(p => ({ ...p, kind: "pro" }))];
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- tab pages ---------- */
  const pages = $$(".page").map(p => p.id);
  function route() {
    let id = location.hash.slice(1) || "home";
    if (!pages.includes(id)) id = "home";
    $$(".page").forEach(p => p.classList.toggle("show", p.id === id));
    $$("nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + id));
    $("#menu").classList.remove("open");
    scrollTo(0, 0);
  }
  addEventListener("hashchange", route); route();
  $(".menu-btn").addEventListener("click", () => $("#menu").classList.toggle("open"));

  /* ---------- education & experience ---------- */
  const logoHTML = e => e.logo
    ? (e.url ? `<a href="${e.url}" target="_blank" rel="noopener"><img src="${IMG}logos/${e.logo}" alt="${e.org}"></a>` : `<img src="${IMG}logos/${e.logo}" alt="${e.org}">`)
    : `<div class="mono" title="${e.org}">${e.mono}</div>`;
  $("#eduList").innerHTML = window.EDU.map(e => `
    <div class="entry"><div class="logo">${logoHTML(e)}</div>
      <div><h3>${e.title.replace("Copernicus Master in Digital Earth", '<a href="https://master-cde.eu/" target="_blank" rel="noopener">Copernicus Master in Digital Earth</a>')}</h3>
        <div class="when"><span class="org">${e.org}</span> · ${e.place} · ${e.when}</div>
        <div class="chips">${e.courses.map(c => `<span>${c}</span>`).join("")}</div></div></div>`).join("");
  $("#expList").innerHTML = window.EXP.map(e => `
    <div class="entry"><div class="logo">${logoHTML(e)}</div>
      <div><h3>${e.title}</h3>
        <div class="when"><span class="org">${e.org}</span> · ${e.place} · ${e.when}</div>
        <ul>${e.pts.map(p => `<li>${p}</li>`).join("")}</ul></div></div>`).join("");

  /* ---------- project cards ---------- */
  const sdgBadges = list => list.map(n => `<span class="sdg" style="background:${SDG[n][2]}" title="SDG ${n}: ${SDG[n][1]}">SDG ${n}</span>`).join("");
  const thumb = p => {
    if (p.compare) return `<img src="${IMG + p.compare[1]}" alt="" loading="lazy">`;
    if (p.images && p.images.length) return `<img src="${IMG + p.images[0][0]}" alt="" loading="lazy">`;
    if (p.art) return `<img class="logoart" src="${IMG + p.art}" alt="">`;
    if (p.id === "syria") return `<span class="txt">+1.1 °C</span>`;
    return `<span class="txt" style="font-size:24px;text-align:center;padding:0 16px">${p.id === "infoneeds" ? "Who needs which map?" : p.title.split(":")[0]}</span>`;
  };
  const card = p => `<article class="card" data-id="${p.id}" tabindex="0">
      <div class="th">${thumb(p)}</div>
      <div class="body"><div class="org">${p.course || p.org}</div><h4>${p.title}</h4><p>${p.short}</p>
      <div class="sdgs">${sdgBadges(p.sdg)}</div></div></article>`;

  function renderSem(s) {
    $$("#semTabs button").forEach(b => b.classList.toggle("on", +b.dataset.s === s));
    const list = window.CDE.filter(p => p.sem === s);
    $("#semNote").textContent = s === 1 ? "Winter semester 2026/27 · Paris Lodron University Salzburg" : s === 2 ? "Summer semester 2027 · Paris Lodron University Salzburg" : "Palacký University Olomouc";
    if (!list.length) { $("#cdeGrid").innerHTML = `<div class="empty">Projects for Semester ${s} will be added as the semester progresses.</div>`; return; }
    const courses = [...new Set(list.map(p => p.course.split(" · ")[0]))];
    $("#cdeGrid").innerHTML = courses.map(c => `<div class="course-h">${c}</div><div class="grid">${list.filter(p => p.course.startsWith(c)).map(card).join("")}</div>`).join("");
  }
  $$("#semTabs button").forEach(b => b.addEventListener("click", () => renderSem(+b.dataset.s)));
  renderSem(1);
  $("#proGrid").innerHTML = window.PRO.map(card).join("");
  $$("#projTabs button").forEach(b => b.addEventListener("click", () => {
    $$("#projTabs button").forEach(x => x.classList.toggle("on", x === b));
    $("#cdePane").hidden = b.dataset.t !== "cde"; $("#proPane").hidden = b.dataset.t !== "pro";
  }));

  /* ---------- SDG browser ---------- */
  const count = n => ALL.filter(p => p.sdg.includes(n)).length;
  $("#sdgGrid").innerHTML = window.SDGS.map(([n, name, col]) => {
    const c = count(n);
    return `<button class="sdg-tile ${c ? "" : "off"}" data-n="${n}" style="background:${col}" ${c ? "" : "disabled"} title="SDG ${n}: ${name}"><b>${n}</b><span>${name}</span><span class="n">${c ? c + (c > 1 ? " projects" : " project") : ""}</span></button>`;
  }).join("");
  $$(".sdg-tile:not(.off)").forEach(t => t.addEventListener("click", () => {
    const n = +t.dataset.n, was = t.classList.contains("sel");
    $$(".sdg-tile").forEach(x => x.classList.remove("sel"));
    if (was) { $("#sdgResult").innerHTML = ""; return; }
    t.classList.add("sel");
    $("#sdgResult").innerHTML = `<div class="course-h" style="color:${SDG[n][2]}">SDG ${n}: ${SDG[n][1]}</div><div class="grid">${ALL.filter(p => p.sdg.includes(n)).map(card).join("")}</div>`;
  }));

  /* ---------- project modal ---------- */
  const modal = $("#modal"), box = $("#modalBox");
  document.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openProject(c.dataset.id); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); if (e.key === "Enter" && e.target.classList?.contains("card")) openProject(e.target.dataset.id); });
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  function close() { modal.classList.remove("open"); document.body.style.overflow = ""; box.innerHTML = ""; }
  function show(html) { box.innerHTML = html; modal.classList.add("open"); document.body.style.overflow = "hidden"; $(".close", box).addEventListener("click", close); }

  function openProject(id) {
    const p = ALL.find(x => x.id === id); if (!p) return;
    const imgs = p.images || [];
    show(`<div class="m-head"><div><div class="org">${p.course || p.org}</div><h3>${p.title}</h3><div class="sdgs" style="margin-top:6px">${sdgBadges(p.sdg)}</div></div><button class="close" aria-label="Close">×</button></div>
      <div class="m-body">
        ${p.compare ? `<div class="compare"><img src="${IMG + p.compare[0]}" alt="${p.compare[2]}"><img class="after" src="${IMG + p.compare[1]}" alt="${p.compare[3]}"><div class="switch"><button data-v="0">${p.compare[2]}</button><button data-v="1" class="on">${p.compare[3]}</button></div></div>` : ""}
        ${p.interactive ? `<div id="sMap"></div><div class="legend"><span>+0.9 °C</span><i style="background:linear-gradient(90deg,#fff5eb,#fdbe85,#fd8d3c,#d94801,#8c2d04)"></i><span>+1.45 °C</span></div><div class="chartbox" style="margin-top:12px"><canvas id="sChart"></canvas></div><p class="meta">Warming 2011–2025 vs 1981–2010 by governorate (ERA5-Land, ~9 km). Click a governorate to see its trend.</p>` : ""}
        ${imgs.length ? `<div class="gal"><img id="gI" src="${IMG + imgs[0][0]}" alt=""><div class="cap" id="gC">${imgs[0][1]}</div>${imgs.length > 1 ? '<button class="nb pv">‹</button><button class="nb nx">›</button>' : ""}</div>` : ""}
        <div class="kv">
          ${p.aim ? `<b>Aim</b><div>${p.aim}</div>` : ""}
          ${p.method ? `<b>Method</b><div>${p.method}</div>` : `<b>About</b><div>${p.short}</div>`}
          <b>Result</b><div>${p.result}</div>
          <b>Tools</b><div>${p.tools.join(" · ")}</div>
          ${p.link ? `<b>Link</b><div><a href="${p.link[1]}" target="_blank" rel="noopener">${p.link[0]} ↗</a></div>` : ""}
        </div>
      </div>`);
    let gi = 0;
    const go = i => { gi = (i + imgs.length) % imgs.length; $("#gI").src = IMG + imgs[gi][0]; $("#gC").textContent = imgs[gi][1]; };
    $(".pv", box)?.addEventListener("click", () => go(gi - 1));
    $(".nx", box)?.addEventListener("click", () => go(gi + 1));
    $$(".switch button", box).forEach(b => b.addEventListener("click", () => { $(".compare .after", box).style.opacity = b.dataset.v; $$(".switch button", box).forEach(x => x.classList.toggle("on", x === b)); }));
    if (p.interactive) syria();
  }

  /* ---------- Syria interactive (inside the project) ---------- */
  function syria() {
    fetch("assets/data/syria.json").then(r => r.json()).then(D => {
      const nice = n => n.replace(/_/g, " ").replace("City Damascus", "Damascus City").replace("Dayr Az Zor", "Deir ez-Zor").replace("Hassakeh", "Al-Hasakah");
      const stops = [[255, 245, 235], [253, 190, 133], [253, 141, 60], [217, 72, 1], [140, 45, 4]];
      const col = v => { const t = Math.max(0, Math.min(1, (v - .9) / .55)), i = Math.min(3, Math.floor(t * 4)), f = t * 4 - i, a = stops[i], b = stops[i + 1]; return `rgb(${a.map((x, k) => Math.round(x + (b[k] - x) * f))})`; };
      const map = L.map("sMap", { scrollWheelZoom: false });
      L.tileLayer("https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png", { attribution: "© OpenStreetMap, © CARTO", subdomains: "abcd" }).addTo(map);
      const years = Array.from({ length: 45 }, (_, i) => 1981 + i), codes = Object.keys(D.T);
      const nat = years.map((_, i) => codes.reduce((s, c) => s + D.T[c][i], 0) / codes.length);
      const chart = new Chart($("#sChart"), { type: "line", data: { labels: years, datasets: [{ label: "Syria (mean of governorates)", data: nat, borderColor: "#173a5e", pointRadius: 0, borderWidth: 2, tension: .25 }] },
        options: { maintainAspectRatio: false, plugins: { legend: { labels: { boxWidth: 10 } } }, scales: { y: { title: { display: true, text: "°C" } }, x: { ticks: { maxTicksLimit: 9 } } } } });
      const lyr = L.geoJSON(D.fc, { style: f => ({ fillColor: col(D.S[f.properties.code].warm), fillOpacity: .9, color: "#fff", weight: 1 }),
        onEachFeature: (f, l) => { const c = f.properties.code; l.bindTooltip(`<b>${nice(f.properties.name)}</b><br>+${D.S[c].warm.toFixed(2)} °C`, { sticky: true });
          l.on("click", () => { chart.data.datasets[0].data = D.T[c]; chart.data.datasets[0].label = nice(f.properties.name); chart.update(); }); } }).addTo(map);
      setTimeout(() => { map.invalidateSize(); map.fitBounds(lyr.getBounds()); }, 50);
    });
  }

  /* ---------- certificates ---------- */
  $("#certGrid").innerHTML = window.CERTS.map(([f, name, by, id]) => `<div class="cert" data-f="${f}" data-id="${id}" data-name="${name}"><img src="${IMG}certs/${f}.jpg" alt="${name}" loading="lazy"><div><b>${name}</b><span>${by}</span></div></div>`).join("");
  $$(".cert").forEach(c => c.addEventListener("click", () => show(`<div class="m-head"><h3>${c.dataset.name}</h3><button class="close" aria-label="Close">×</button></div>
    <div class="m-body"><div class="gal"><img src="${IMG}certs/${c.dataset.f}.jpg" alt=""></div><a class="btn" href="https://drive.google.com/file/d/${c.dataset.id}/view" target="_blank" rel="noopener">View original ↗</a></div>`)));
})();
