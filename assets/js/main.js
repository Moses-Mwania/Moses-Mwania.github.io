/* Moses Mwania ePortfolio: interactions */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const IMG = "assets/img/";

  /* ---------- nav, progress, back to top ---------- */
  const menu = $("#menu");
  $(".menu-btn").addEventListener("click", () => menu.classList.toggle("open"));
  $$("#menu a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
  const prog = $("#progress"), toTop = $(".toTop");
  const sections = $$("main section[id]");
  function onScroll() {
    const h = document.documentElement;
    prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
    toTop.classList.toggle("show", h.scrollTop > 700);
    let cur = "";
    sections.forEach(s => { if (s.getBoundingClientRect().top < 120) cur = s.id; });
    $$("#menu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  }
  addEventListener("scroll", onScroll, { passive: true });
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- reveal on scroll + counters ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    $$("[data-count]", e.target).forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: .12 });
  $$(".reveal").forEach(el => io.observe(el));
  function countUp(el) {
    const end = +el.dataset.count, suf = el.dataset.suffix || "";
    let t0 = null;
    const step = t => { t0 ??= t; const p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }

  /* ---------- typed subtitle ---------- */
  const phrases = ["Geospatial Data Analyst", "Earth Observation & SAR", "Humanitarian GIS", "Erasmus Mundus scholar"];
  const typed = $("#typed");
  let pi = 0, ci = 0, del = false;
  (function type() {
    const w = phrases[pi];
    typed.textContent = w.slice(0, ci);
    if (!del && ci < w.length) ci++;
    else if (!del) { del = true; return setTimeout(type, 1600); }
    else if (ci > 0) ci--;
    else { del = false; pi = (pi + 1) % phrases.length; }
    setTimeout(type, del ? 35 : 70);
  })();

  /* ---------- hero canvas: drifting graticule + orbit ---------- */
  const cv = $("#heroCanvas"), cx = cv.getContext("2d");
  let W, H, t = 0;
  function size() { W = cv.width = cv.offsetWidth * devicePixelRatio; H = cv.height = cv.offsetHeight * devicePixelRatio; }
  size(); addEventListener("resize", size);
  (function draw() {
    cx.clearRect(0, 0, W, H);
    const R = Math.min(W, H) * .62, ox = W * .78, oy = H * .52;
    cx.lineWidth = devicePixelRatio;
    cx.strokeStyle = "rgba(11,110,138,.16)";
    for (let i = -80; i <= 80; i += 20) { // latitude lines
      const y = oy - R * Math.sin(i * Math.PI / 180), rx = R * Math.cos(i * Math.PI / 180);
      cx.beginPath(); cx.ellipse(ox, y, rx, rx * .12, 0, 0, Math.PI * 2); cx.stroke();
    }
    for (let k = 0; k < 12; k++) { // meridians rotating
      const a = (k / 12) * Math.PI + t * .002;
      cx.beginPath(); cx.ellipse(ox, oy, Math.abs(R * Math.cos(a)), R, 0, 0, Math.PI * 2); cx.stroke();
    }
    // orbiting satellite
    const oa = t * .006, sx = ox + R * 1.18 * Math.cos(oa), sy = oy + R * .35 * Math.sin(oa);
    cx.strokeStyle = "rgba(224,137,43,.35)"; cx.setLineDash([4 * devicePixelRatio, 6 * devicePixelRatio]);
    cx.beginPath(); cx.ellipse(ox, oy, R * 1.18, R * .35, 0, 0, Math.PI * 2); cx.stroke(); cx.setLineDash([]);
    cx.fillStyle = "#e0892b"; cx.beginPath(); cx.arc(sx, sy, 4 * devicePixelRatio, 0, Math.PI * 2); cx.fill();
    // scan footprint
    cx.fillStyle = "rgba(224,137,43,.08)"; cx.beginPath(); cx.moveTo(sx, sy); cx.lineTo(sx - 40 * devicePixelRatio, oy + R * .1); cx.lineTo(sx + 40 * devicePixelRatio, oy + R * .1); cx.closePath(); cx.fill();
    t++;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(draw);
  })();

  /* ---------- projects grid + filters ---------- */
  const P = window.PROJECTS, grid = $("#projectGrid");
  const thumbOf = p => p.compare ? p.compare[1] : (p.images[0] ? p.images[0][0] : null);
  grid.innerHTML = P.map(p => `
    <article class="card reveal" data-cat="${p.cat.join(" ")}" data-id="${p.id}" tabindex="0" aria-label="${p.title}">
      <div class="thumb">${thumbOf(p) ? `<img src="${IMG + thumbOf(p)}" alt="" loading="lazy">` : `<div class="ph-art" data-id="${p.id}"></div>`}
        <span class="tag">${p.tag}</span>${p.live ? '<span class="live">LIVE DATA</span>' : ""}</div>
      <div class="card-body">
        <div class="course">${p.course}</div>
        <h3>${p.title}</h3>
        <p>${p.summary}</p>
        <div class="tools">${p.tools.slice(0, 4).map(t => `<span>${t}</span>`).join("")}</div>
        <div class="more">Read more →</div>
      </div>
    </article>`).join("");
  $$(".card", grid).forEach(c => io.observe(c));
  // generated art for cards without images
  $$(".ph-art").forEach(el => { el.style.cssText = "width:100%;height:100%;" + artFor(el.dataset.id); });
  function artFor(id) {
    const m = { syria: "background:linear-gradient(135deg,#fde9c8,#f4a259 45%,#c8553d)", malaria: "background:radial-gradient(circle at 30% 40%,#bfe3d0,#2e9e6b 60%,#0a4d68)", python: "background:linear-gradient(135deg,#0f1e2b,#0b6e8a)", infoneeds: "background:linear-gradient(135deg,#e9f4f7,#9cc9d6 50%,#0b6e8a)" };
    return m[id] || "background:linear-gradient(135deg,#e9f4f7,#0b6e8a)";
  }
  // labels on art cards
  $$(".ph-art").forEach(el => {
    const lab = { syria: "+1.1 °C", malaria: "SAR × Health", python: "def suitability():", infoneeds: "Who needs which map?" }[el.dataset.id];
    if (lab) el.innerHTML = `<div style="height:100%;display:grid;place-items:center;font:700 30px 'Space Grotesk';color:${el.dataset.id === "syria" ? "#5a1f10" : "#fff"}">${lab}</div>`;
  });

  const counts = { all: P.length, rs: 0, hum: 0, code: 0 };
  P.forEach(p => p.cat.forEach(c => counts[c]++));
  $$(".filters button").forEach(b => {
    b.insertAdjacentHTML("beforeend", `<span class="count">${counts[b.dataset.f]}</span>`);
    b.addEventListener("click", () => applyFilter(b.dataset.f));
  });
  function applyFilter(f) {
    $$(".filters button").forEach(x => x.classList.toggle("on", x.dataset.f === f));
    $$(".card", grid).forEach(c => c.classList.toggle("hide", f !== "all" && !c.dataset.cat.split(" ").includes(f)));
  }
  // module pills jump to projects
  $$("[data-open]").forEach(el => el.addEventListener("click", () => openProject(el.dataset.open)));
  $$("[data-filter]").forEach(el => el.addEventListener("click", () => { applyFilter(el.dataset.filter); $("#projects").scrollIntoView(); }));

  /* ---------- project modal ---------- */
  const modal = $("#modal"), mbox = $("#modalContent");
  grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openProject(c.dataset.id); });
  grid.addEventListener("keydown", e => { if (e.key === "Enter") { const c = e.target.closest(".card"); if (c) openProject(c.dataset.id); } });
  function openProject(id) {
    const p = P.find(x => x.id === id); if (!p) return;
    if (id === "syria") { /* show the live explorer too */ }
    let gi = 0;
    mbox.innerHTML = `
      <div class="modal-top"><div><div class="kicker">${p.course} · ${p.date}</div><h3>${p.title}</h3></div>
        <button class="close" aria-label="Close">×</button></div>
      <div class="modal-body">
        ${p.compare ? compareHTML(p.compare) : ""}
        ${p.images.length ? `<div class="gallery"><img id="gImg" src="${IMG + p.images[0][0]}" alt="${p.images[0][1]}"><div class="cap" id="gCap">${p.images[0][1]}</div>
          ${p.images.length > 1 ? '<button class="nav-btn prev" aria-label="Previous">‹</button><button class="nav-btn next" aria-label="Next">›</button>' : ""}</div>
          ${p.images.length > 1 ? `<div class="thumbs">${p.images.map((im, i) => `<img src="${IMG + im[0]}" data-i="${i}" class="${i ? "" : "on"}" alt="">`).join("")}</div>` : ""}` : ""}
        ${id === "syria" ? `<p style="margin:6px 0 16px"><a class="btn primary" href="#syria-explorer" data-close>Open the live temperature explorer ↓</a></p>` : ""}
        <div class="facts">${p.facts.map(f => `<div class="fact"><small>${f[0]}</small><b>${f[1]}</b></div>`).join("")}</div>
        ${p.body}
        ${p.links ? `<h4>Links</h4><ul>${p.links.map(l => `<li><a href="${l[1]}" target="_blank" rel="noopener">${l[0]} ↗</a></li>`).join("")}</ul>` : ""}
        <h4>Tools</h4><div class="tools">${p.tools.map(t => `<span>${t}</span>`).join("")}</div>
        ${p.reflect ? `<div class="reflect"><h4>What I learned</h4><p>${p.reflect}</p></div>` : ""}
      </div>`;
    modal.classList.add("open"); document.body.style.overflow = "hidden";
    history.replaceState(null, "", "#project-" + id);
    const show = i => { gi = (i + p.images.length) % p.images.length; $("#gImg").src = IMG + p.images[gi][0]; $("#gCap").textContent = p.images[gi][1]; $$(".thumbs img", mbox).forEach((t, k) => t.classList.toggle("on", k === gi)); };
    $(".prev", mbox)?.addEventListener("click", () => show(gi - 1));
    $(".next", mbox)?.addEventListener("click", () => show(gi + 1));
    $$(".thumbs img", mbox).forEach(t => t.addEventListener("click", () => show(+t.dataset.i)));
    $(".close", mbox).addEventListener("click", closeModal);
    $$("[data-close]", mbox).forEach(a => a.addEventListener("click", closeModal));
    if (p.compare) initCompare($(".compare", mbox));
    if (id === "python") initCalc();
  }
  function closeModal() { modal.classList.remove("open"); document.body.style.overflow = ""; history.replaceState(null, "", location.pathname); }
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  if (location.hash.startsWith("#project-")) openProject(location.hash.slice(9));

  /* before/after toggle (images are not co-registered, so crossfade instead of a slider) */
  function compareHTML(c) {
    return `<div class="compare"><img src="${IMG + c[0]}" alt="${c[2]}"><img class="after-img" src="${IMG + c[1]}" alt="${c[3]}">
      <div class="ba-switch"><button class="on" data-v="0">${c[2]}</button><button data-v="1">${c[3]}</button></div></div>
      <p class="muted" style="font-size:13px;margin:-8px 0 16px">Switch between before and after (true colour, Sentinel-2). Tip: hold the After button to flicker.</p>`;
  }
  function initCompare(el) {
    const after = $(".after-img", el), btns = $$(".ba-switch button", el);
    const set = v => { after.style.opacity = v; btns.forEach(b => b.classList.toggle("on", +b.dataset.v === v)); };
    btns.forEach(b => b.addEventListener("click", () => set(+b.dataset.v)));
    set(1); let i = 0; const t = setInterval(() => { if (!document.body.contains(el) || ++i > 3) return clearInterval(t); set(i % 2 ? 0 : 1); }, 1400);
  }
  /* solar suitability calculator (port of my Python script) */
  function initCalc() {
    const s = $("#cSlope"), su = $("#cSun"), la = $("#cLat"), res = $("#cRes");
    const run = () => {
      $("#oSlope").textContent = s.value; $("#oSun").textContent = su.value; $("#oLat").textContent = la.value;
      const slope = +s.value, sun = +su.value, lat = +la.value;
      const a = (slope > 0 && slope <= 45) ? 1 : 2;
      const b = sun > 1500 ? 1 : sun > 500 ? 2 : 3;
      const c = (lat > -15 && lat < 15) ? 1 : (Math.abs(lat) < 30 ? 2 : 3);
      const f = a + b + c;
      const [txt, bg, col] = f <= 3 ? ["Very suitable", "#e3f5ec", "#1d6b47"] : f <= 5 ? ["Suitable", "#e9f4f7", "#0a4d68"] : ["Not good", "#fdecea", "#9b2c1f"];
      res.textContent = `Score ${f} → ${txt}`; res.style.background = bg; res.style.color = col;
    };
    [s, su, la].forEach(x => x.addEventListener("input", run)); run();
  }

  /* ---------- earlier work lightbox ---------- */
  $("#earlier").innerHTML = window.EARLIER.map((e, i) => `<figure data-i="${i}"><img src="${IMG + e.img}" alt="${e.cap}" loading="lazy"><figcaption>${e.cap}</figcaption></figure>`).join("");
  $$("#earlier figure").forEach(f => f.addEventListener("click", () => {
    const e = window.EARLIER[+f.dataset.i];
    mbox.innerHTML = `<div class="modal-top"><h3 style="font-size:20px">${e.cap}</h3><button class="close" aria-label="Close">×</button></div>
      <div class="modal-body"><div class="gallery"><img src="${IMG + e.img}" alt="${e.cap}"></div>${e.link ? `<a class="btn ghost" href="${e.link}" target="_blank" rel="noopener">Open live dashboard ↗</a>` : ""}
      <p class="muted" style="font-size:13px;margin-top:10px">Produced during my work with the UN Operations and Crisis Centre and other projects. Sensitive data removed. UN content remains the property of the United Nations.</p></div>`;
    modal.classList.add("open"); document.body.style.overflow = "hidden";
    $(".close", mbox).addEventListener("click", closeModal);
  }));

  /* ---------- Syria temperature explorer ---------- */
  fetch("assets/data/syria.json").then(r => r.json()).then(D => {
    const Y0 = 1981, years = D.T[Object.keys(D.T)[0]].length;
    const nice = n => n.replace(/_/g, " ").replace("City Damascus", "Damascus City").replace("Dayr Az Zor", "Deir ez-Zor").replace("Hassakeh", "Al-Hasakah");
    const map = L.map("syriaMap", { zoomControl: true, scrollWheelZoom: false, attributionControl: true }).setView([35, 38.5], 6);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png", { attribution: "© OpenStreetMap, © CARTO", subdomains: "abcd", maxZoom: 10 }).addTo(map);
    let mode = "year", year = 2025, selected = null;
    const ramp = (v, lo, hi, stops) => { const t = Math.max(0, Math.min(1, (v - lo) / (hi - lo))); const i = Math.min(stops.length - 2, Math.floor(t * (stops.length - 1))); const f = t * (stops.length - 1) - i; const a = stops[i], b = stops[i + 1]; return `rgb(${a.map((x, k) => Math.round(x + (b[k] - x) * f)).join(",")})`; };
    const TEMP = [[255, 247, 236], [253, 212, 158], [252, 141, 89], [215, 48, 31], [127, 0, 0]];
    const WARM = [[255, 245, 235], [253, 190, 133], [253, 141, 60], [217, 72, 1], [140, 45, 4]];
    const color = code => mode === "year" ? ramp(D.T[code][year - Y0], 15, 22.5, TEMP) : ramp(D.S[code].warm, .9, 1.45, WARM);
    const layer = L.geoJSON(D.fc, {
      style: f => ({ fillColor: color(f.properties.code), fillOpacity: .88, color: "#fff", weight: 1.2 }),
      onEachFeature: (f, l) => {
        l.on({
          mouseover: e => { e.target.setStyle({ weight: 2.5, color: "#0a4d68" }); e.target.bringToFront(); },
          mouseout: e => layer.resetStyle(e.target) || (selected === f.properties.code && e.target.setStyle({ weight: 2.5, color: "#0a4d68" })),
          click: () => select(f.properties.code)
        });
        l.bindTooltip(() => { const c = f.properties.code; return `<b>${nice(f.properties.name)}</b><br>${mode === "year" ? `${year}: ${D.T[c][year - Y0].toFixed(1)} °C` : `Warming: +${D.S[c].warm.toFixed(2)} °C`}`; }, { sticky: true });
      }
    }).addTo(map);
    map.fitBounds(layer.getBounds(), { padding: [10, 10] });
    const refresh = () => { layer.setStyle(f => ({ fillColor: color(f.properties.code), fillOpacity: .88, color: selected === f.properties.code ? "#0a4d68" : "#fff", weight: selected === f.properties.code ? 2.5 : 1.2 })); legend(); };
    function legend() {
      const lg = $("#syriaLegend");
      lg.innerHTML = mode === "year"
        ? `<span>15 °C</span><div class="bar" style="background:linear-gradient(90deg,${TEMP.map(c => `rgb(${c})`).join(",")})"></div><span>22.5 °C</span>`
        : `<span>+0.9 °C</span><div class="bar" style="background:linear-gradient(90deg,${WARM.map(c => `rgb(${c})`).join(",")})"></div><span>+1.45 °C</span>`;
    }
    // year slider + play
    const sl = $("#yearSlider"), yl = $("#yearLabel"), play = $("#playBtn"); let timer = null;
    sl.addEventListener("input", () => { year = +sl.value; yl.textContent = year; if (mode !== "year") setMode("year"); refresh(); chart.update("none"); });
    play.addEventListener("click", () => {
      if (timer) { clearInterval(timer); timer = null; play.textContent = "▶"; return; }
      if (mode !== "year") setMode("year");
      if (year >= 2025) year = 1980;
      play.textContent = "❚❚";
      timer = setInterval(() => { year++; sl.value = year; yl.textContent = year; refresh(); chart.update("none"); if (year >= 2025) { clearInterval(timer); timer = null; play.textContent = "▶"; } }, 260);
    });
    $$("#modeSeg button").forEach(b => b.addEventListener("click", () => setMode(b.dataset.m)));
    function setMode(m) { mode = m; $$("#modeSeg button").forEach(b => b.classList.toggle("on", b.dataset.m === m)); refresh(); }
    // chart
    const labels = Array.from({ length: years }, (_, i) => Y0 + i);
    const codes = Object.keys(D.T);
    const national = labels.map((_, i) => codes.reduce((s, c) => s + D.T[c][i], 0) / codes.length);
    const lin = arr => { const n = arr.length, xs = labels; const mx = xs.reduce((a, b) => a + b) / n, my = arr.reduce((a, b) => a + b) / n; let num = 0, den = 0; xs.forEach((x, i) => { num += (x - mx) * (arr[i] - my); den += (x - mx) ** 2; }); const b = num / den; return xs.map(x => my + b * (x - mx)); };
    const yearLine = { id: "yl", afterDraw(c) { const x = c.scales.x.getPixelForValue(year - Y0); const { top, bottom } = c.chartArea; const g = c.ctx; g.save(); g.strokeStyle = "rgba(224,137,43,.7)"; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(x, top); g.lineTo(x, bottom); g.stroke(); g.restore(); } };
    const chart = new Chart($("#syriaChart"), {
      type: "line",
      data: { labels, datasets: [
        { label: "Syria (mean of governorates)", data: national, borderColor: "#0b6e8a", backgroundColor: "rgba(11,110,138,.08)", fill: true, tension: .25, pointRadius: 0, borderWidth: 2 },
        { label: "Linear trend", data: lin(national), borderColor: "#e0892b", borderDash: [6, 4], pointRadius: 0, borderWidth: 1.5 }
      ] },
      options: { responsive: true, maintainAspectRatio: false, interaction: { mode: "index", intersect: false },
        plugins: { legend: { labels: { boxWidth: 12, font: { size: 11 } } }, tooltip: { callbacks: { label: c => `${c.dataset.label}: ${c.parsed.y.toFixed(2)} °C` } } },
        scales: { y: { title: { display: true, text: "Mean annual temperature (°C)" }, grid: { color: "#eef2f5" } }, x: { ticks: { maxTicksLimit: 10 }, grid: { display: false } } } },
      plugins: [yearLine]
    });
    function select(code) {
      selected = selected === code ? null : code;
      const arr = selected ? D.T[selected] : national;
      const name = selected ? nice(D.fc.features.find(f => f.properties.code == selected).properties.name) : "Syria (mean of governorates)";
      chart.data.datasets[0].data = arr; chart.data.datasets[0].label = name; chart.data.datasets[1].data = lin(arr); chart.update();
      const s = selected ? D.S[selected] : { pre: avg(national.slice(0, 30)), post: avg(national.slice(30)), trend: 0 };
      if (!selected) { s.warm = s.post - s.pre; s.trend = (lin(national)[1] - lin(national)[0]) * 10; }
      $("#kName").textContent = name;
      $("#kWarm").textContent = "+" + s.warm.toFixed(2) + " °C";
      $("#kTrend").textContent = "+" + s.trend.toFixed(2) + " °C";
      $("#kNow").textContent = s.post.toFixed(1) + " °C";
      $("#resetSel").style.display = selected ? "inline-flex" : "none";
      refresh();
    }
    const avg = a => a.reduce((x, y) => x + y) / a.length;
    $("#resetSel").addEventListener("click", () => select(selected));
    // ranking list
    $("#rankList").innerHTML = codes.sort((a, b) => D.S[b].warm - D.S[a].warm).map(c => {
      const n = nice(D.fc.features.find(f => f.properties.code == c).properties.name), w = D.S[c].warm;
      return `<button class="rank" data-c="${c}"><span>${n}</span><span class="rbar"><i style="width:${(w / 1.45) * 100}%"></i></span><b>+${w.toFixed(2)}</b></button>`;
    }).join("");
    $$("#rankList .rank").forEach(b => b.addEventListener("click", () => { setMode("warm"); select(b.dataset.c); }));
    select(null); legend();
  }).catch(() => { $("#syriaMap").innerHTML = '<p style="padding:20px">The map could not load. Please refresh the page.</p>'; });

  /* ---------- footprint world map ---------- */
  const wm = L.map("worldMap", { scrollWheelZoom: false, worldCopyJump: true }).setView([20, 20], 2);
  L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", { attribution: "© OpenStreetMap, © CARTO", subdomains: "abcd", maxZoom: 12 }).addTo(wm);
  const pts = [
    ["work", [-1.286, 36.817], "Nairobi, Kenya", "Esri Eastern Africa (intern) · Highland Surveyors · Digireg · Technical University of Kenya (BTech)"],
    ["work", [9.03, 38.74], "Addis Ababa, Ethiopia", "GIS Consultant, Esri Eastern Africa: enterprise GIS for Ethiopian Electric Power"],
    ["work", [2.046, 45.318], "Mogadishu, Somalia", "GIS Analyst, Nova Technologies"],
    ["work", [40.749, -73.968], "New York, USA", "GIS Intern, UN Operations and Crisis Centre (UNOCC), UN HQ"],
    ["study", [47.81, 13.055], "Salzburg, Austria", "Copernicus Master in Digital Earth, Paris Lodron University Salzburg (2026–27)"],
    ["study", [49.594, 17.251], "Olomouc, Czech Republic", "Copernicus Master in Digital Earth, Palacký University Olomouc (2027–28)"],
    ["proj", [4.736, 45.204], "Beledweyne, Somalia", "Sentinel-1 SAR flood mapping", "beledweyne"],
    ["proj", [35.0, 38.5], "Syria", "Temperature change 1981–2025 (hackathon)", "syria"],
    ["proj", [-29.999, -51.31], "Eldorado do Sul, Brazil", "Sentinel-2 flood detection", "brazil"],
    ["proj", [31.53, 35.1], "Hebron, West Bank", "Population distribution 2020–2026", "westbank"],
    ["proj", [45.63, 12.57], "San Donà di Piave, Italy", "Health access & flood exposure", "sandona"],
    ["proj", [-5.194, -80.632], "Piura, Peru", "Urban growth from building footprints", "piura"],
    ["proj", [27.7, 85.3], "Nepal", "AI building extraction test", "aibuildings"],
    ["proj", [-0.385, 34.66], "Kendu Bay, Kenya", "Barren Soil Index", "kendu"],
    ["proj", [-21.29, 47.64], "Ifanadiana, Madagascar", "SAR malaria early-warning proposal", "malaria"],
    ["proj", [18.82, 95.22], "Shwedaung, Myanmar", "Humanitarian information needs", "infoneeds"],
    ["proj", [-1.52, 37.26], "Machakos, Kenya", "BTech thesis: fall armyworm risk mapping (MaxEnt)"]
  ];
  const col = { work: "#0b6e8a", study: "#2e9e6b", proj: "#e0892b" };
  const groups = { work: L.layerGroup(), study: L.layerGroup(), proj: L.layerGroup() };
  pts.forEach(([k, ll, name, txt, pid]) => {
    const m = L.circleMarker(ll, { radius: k === "proj" ? 7 : 9, color: "#fff", weight: 2, fillColor: col[k], fillOpacity: .95 })
      .bindPopup(`<b>${name}</b><br>${txt}${pid ? `<br><a href="#" data-open-proj="${pid}">View project →</a>` : ""}`);
    m.addTo(groups[k]);
  });
  Object.values(groups).forEach(g => g.addTo(wm));
  wm.on("popupopen", e => { const a = e.popup.getElement().querySelector("[data-open-proj]"); if (a) a.addEventListener("click", ev => { ev.preventDefault(); openProject(a.dataset.openProj); }); });
  $$(".map-legend input").forEach(cb => cb.addEventListener("change", () => cb.checked ? groups[cb.value].addTo(wm) : wm.removeLayer(groups[cb.value])));
})();

/* hide the CV button until files/Moses_Mwania_CV.pdf is uploaded */
fetch("files/Moses_Mwania_CV.pdf", { method: "HEAD" }).then(r => { if (!r.ok) document.querySelectorAll('a[href="files/Moses_Mwania_CV.pdf"]').forEach(a => a.style.display = "none"); }).catch(() => {});
