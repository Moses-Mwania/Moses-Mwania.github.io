/* Moses Mwania Mulyungi ePortfolio: page logic */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const IMG = "assets/img/";
  const SDG = Object.fromEntries(window.SDGS.map(s => [s[0], s]));
  const ALL = [...window.CDE.map(p => ({ ...p, kind: "cde" })), ...window.PRO.map(p => ({ ...p, kind: "pro" }))];
  $("#yr").textContent = new Date().getFullYear();

  /* ---------- one page per tab ---------- */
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

  /* ---------- home quick links ---------- */
  $("#qProj").textContent = ALL.length;
  $("#qExp").textContent = window.EXP.length;
  $("#qCert").textContent = window.CERTS.length;

  /* ---------- about: skill logos ---------- */
  $("#skillGrid").innerHTML = window.SKILLS.map(([f, n]) => `<div class="skill"><img src="${IMG}icons/${f}" alt="${n}"><span>${n}</span></div>`).join("");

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

  /* ---------- artwork for projects without a picture ---------- */
  const ART = {
    climate: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="cw" x1="0" x2="1"><stop offset="0" stop-color="#e8f2fa"/><stop offset="1" stop-color="#fdeee2"/></linearGradient></defs><rect width="320" height="180" fill="url(#cw)"/>
      <g transform="translate(112,34)"><rect x="8" y="0" width="18" height="84" rx="9" fill="#fff" stroke="#173a5e" stroke-width="3"/><rect x="13" y="30" width="8" height="54" fill="#d9480f"/><circle cx="17" cy="96" r="17" fill="#d9480f" stroke="#173a5e" stroke-width="3"/>
      <g stroke="#173a5e" stroke-width="2"><line x1="30" y1="14" x2="38" y2="14"/><line x1="30" y1="30" x2="38" y2="30"/><line x1="30" y1="46" x2="38" y2="46"/><line x1="30" y1="62" x2="38" y2="62"/></g></g>
      <path d="M200 52c0 0-26 30-26 48a26 26 0 0 0 52 0c0-18-26-48-26-48z" fill="#0072bc" opacity=".9"/><path d="M190 100a10 10 0 0 0 10 10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
      <text x="160" y="166" text-anchor="middle" font-family="Calibri,Carlito,Arial" font-size="15" font-weight="700" fill="#173a5e">CLIMATE · WATER · SYRIA</text></svg>`,
    infoneeds: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><rect width="320" height="180" fill="#eef4f9"/>
      <g font-family="Calibri,Carlito,Arial" font-size="13" font-weight="700" fill="#173a5e" text-anchor="middle">
      <g transform="translate(58,62)"><circle cx="0" cy="-14" r="10" fill="#173a5e"/><path d="M-18 16a18 18 0 0 1 36 0z" fill="#173a5e"/><text y="38">Users</text></g>
      <g transform="translate(160,62)"><rect x="-26" y="-28" width="52" height="44" rx="3" fill="#fff" stroke="#173a5e" stroke-width="2.5"/><path d="M-16 -16h32M-16 -6h32M-16 4h20" stroke="#0072bc" stroke-width="3"/><text y="38">Needs</text></g>
      <g transform="translate(262,62)"><path d="M-28 -24l18-6 20 6 18-6v42l-18 6-20-6-18 6z" fill="#fff" stroke="#173a5e" stroke-width="2.5"/><path d="M-10 -30v42M10 -24v42" stroke="#173a5e" stroke-width="1.5"/><circle cx="2" cy="-4" r="5" fill="#E5243B"/><text y="38">Maps</text></g>
      <path d="M86 60h40M196 60h36" stroke="#0072bc" stroke-width="3" marker-end="url(#ar)"/></g>
      <defs><marker id="ar" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0L8 4L0 8z" fill="#0072bc"/></marker></defs>
      <text x="160" y="156" text-anchor="middle" font-family="Calibri,Carlito,Arial" font-size="15" font-weight="700" fill="#173a5e">FLOOD RESPONSE · MYANMAR</text></svg>`
  };

  /* ---------- cards ---------- */
  const sdgIcons = list => list.map(n => `<img src="${IMG}sdg/sdg${n}.png" alt="SDG ${n}" title="SDG ${n}: ${SDG[n][1]}">`).join("");
  const thumb = p => {
    if (p.cover) return `<img class="logoart" src="${IMG + p.cover}" alt="CDL GEOHUM">`;
    if (p.art && ART[p.art]) return ART[p.art];
    if (p.compare) return `<img src="${IMG + p.compare[1]}" alt="" loading="lazy">`;
    if (p.images && p.images.length) return `<img src="${IMG + p.images[0][0]}" alt="" loading="lazy">`;
    if (p.art) return `<img class="logoart" src="${IMG + p.art}" alt="">`;
    return `<span class="txt">${p.title.split(":")[0]}</span>`;
  };
  const card = p => `<article class="card" data-id="${p.id}" tabindex="0">
      <div class="th">${thumb(p)}</div>
      <div class="body"><div class="org">${p.course || p.org}</div><h4>${p.title}</h4><p>${p.short}</p>
      <div class="sdgs">${sdgIcons(p.sdg)}</div></div></article>`;

  const courseClass = {};
  function renderSem(s) {
    $$("#semTabs button").forEach(b => b.classList.toggle("on", +b.dataset.s === s));
    const list = window.CDE.filter(p => p.sem === s);
    $("#semNote").textContent = s <= 2 ? `${s === 1 ? "Winter semester 2026/27" : "Summer semester 2027"} · Paris Lodron University Salzburg` : "Palacký University Olomouc";
    if (!list.length) { $("#cdeGrid").innerHTML = `<div class="empty">Semester ${s} projects will be added as the semester progresses.</div>`; return; }
    const courses = [...new Set(list.map(p => p.course.split(" · ")[0]))];
    courses.forEach((c, i) => courseClass[c] = "c" + ((i % 3) + 1));
    $("#cdeGrid").innerHTML = courses.map(c => `<div><span class="course-h ${courseClass[c]}">${c}</span></div><div class="grid">${list.filter(p => p.course.startsWith(c)).map(card).join("")}</div>`).join("");
  }
  $$("#semTabs button").forEach(b => b.addEventListener("click", () => renderSem(+b.dataset.s)));
  renderSem(1);
  $("#proGrid").innerHTML = window.PRO.map(card).join("");
  $$("#projTabs button").forEach(b => b.addEventListener("click", () => {
    $$("#projTabs button").forEach(x => x.classList.toggle("on", x === b));
    $("#cdePane").hidden = b.dataset.t !== "cde"; $("#proPane").hidden = b.dataset.t !== "pro";
  }));

  /* ---------- SDG filter (official icons) ---------- */
  const count = n => ALL.filter(p => p.sdg.includes(n)).length;
  $("#sdgGrid").innerHTML = window.SDGS.map(([n, name]) => {
    const c = count(n);
    return `<button class="sdg-tile ${c ? "" : "off"}" data-n="${n}" ${c ? "" : "disabled"} title="SDG ${n}: ${name}${c ? ` (${c})` : ""}"><img src="${IMG}sdg/sdg${n}.png" alt="SDG ${n}">${c ? `<span class="cnt">${c}</span>` : ""}</button>`;
  }).join("");
  const clearSdg = () => { $$(".sdg-tile").forEach(x => x.classList.remove("sel")); $("#sdgResult").hidden = true; $("#projMain").hidden = false; $("#sdgClear").hidden = true; };
  $("#sdgClear").addEventListener("click", clearSdg);
  $$(".sdg-tile:not(.off)").forEach(t => t.addEventListener("click", () => {
    const n = +t.dataset.n;
    if (t.classList.contains("sel")) return clearSdg();
    $$(".sdg-tile").forEach(x => x.classList.toggle("sel", x === t));
    $("#sdgResult").innerHTML = `<div class="res-h"><img src="${IMG}sdg/sdg${n}.png" alt="">SDG ${n}: ${SDG[n][1]}</div><div class="grid">${ALL.filter(p => p.sdg.includes(n)).map(card).join("")}</div>`;
    $("#sdgResult").hidden = false; $("#projMain").hidden = true; $("#sdgClear").hidden = false;
  }));

  /* ---------- modal ---------- */
  const modal = $("#modal"), box = $("#modalBox");
  document.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openProject(c.dataset.id); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); if (e.key === "Enter" && e.target.classList?.contains("card")) openProject(e.target.dataset.id); });
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  function close() { modal.classList.remove("open"); document.body.style.overflow = ""; box.innerHTML = ""; }
  function show(html, cls) { box.className = "modal-box" + (cls ? " " + cls : ""); box.innerHTML = html; modal.classList.add("open"); document.body.style.overflow = "hidden"; $(".close", box).addEventListener("click", close); }

  function openProject(id) {
    const p = ALL.find(x => x.id === id); if (!p) return;
    const imgs = p.images || [];
    show(`<div class="m-head"><div><div class="org">${p.course || p.org}</div><h3>${p.title}</h3><div class="sdgs" style="margin-top:8px">${sdgIcons(p.sdg)}</div></div><button class="close" aria-label="Close">×</button></div>
      <div class="m-body">
        ${p.compare ? `<div class="compare"><img src="${IMG + p.compare[0]}" alt="${p.compare[2]}"><img class="after" src="${IMG + p.compare[1]}" alt="${p.compare[3]}"><div class="switch"><button data-v="0">${p.compare[2]}</button><button data-v="1" class="on">${p.compare[3]}</button></div></div>` : ""}
        ${imgs.length ? `<div class="gal"><img id="gI" src="${IMG + imgs[0][0]}" alt=""><div class="cap" id="gC">${imgs[0][1]}${imgs.length > 1 ? ` <span style="float:right">1 / ${imgs.length}</span>` : ""}</div>${imgs.length > 1 ? '<button class="nb pv" aria-label="Previous">‹</button><button class="nb nx" aria-label="Next">›</button>' : ""}</div>` : ""}
        <div class="kv">
          ${p.aim ? `<b>Aim</b><div>${p.aim}</div>` : ""}
          ${p.method ? `<b>Method</b><div>${p.method}</div>` : `<b>About</b><div>${p.short}</div>`}
          <b>Result</b><div>${p.result}</div>
          <b>Tools</b><div>${p.tools.join(" · ")}</div>
          ${p.link ? `<b>Link</b><div><a href="${p.link[1]}" target="_blank" rel="noopener">${p.link[0]} ↗</a></div>` : ""}
        </div>
      </div>`);
    let gi = 0;
    const go = i => { gi = (i + imgs.length) % imgs.length; $("#gI").src = IMG + imgs[gi][0]; $("#gC").innerHTML = `${imgs[gi][1]} <span style="float:right">${gi + 1} / ${imgs.length}</span>`; };
    $(".pv", box)?.addEventListener("click", () => go(gi - 1));
    $(".nx", box)?.addEventListener("click", () => go(gi + 1));
    $$(".switch button", box).forEach(b => b.addEventListener("click", () => { $(".compare .after", box).style.opacity = b.dataset.v; $$(".switch button", box).forEach(x => x.classList.toggle("on", x === b)); }));
  }

  /* ---------- certificates ---------- */
  $("#certGrid").innerHTML = window.CERTS.map(([f, name, by, id]) => `<div class="cert" data-f="${f}" data-id="${id}" data-name="${name}"><img src="${IMG}certs/${f}.jpg" alt="${name}" loading="lazy"><div><b>${name}</b><span>${by}</span></div></div>`).join("");
  $$(".cert").forEach(c => c.addEventListener("click", () => show(`<div class="m-head"><h3>${c.dataset.name}</h3><button class="close" aria-label="Close">×</button></div>
    <div class="m-body"><div class="gal"><img src="${IMG}certs/${c.dataset.f}.jpg" alt=""></div>${c.dataset.id ? `<a class="btn" href="https://drive.google.com/file/d/${c.dataset.id}/view" target="_blank" rel="noopener">View original ↗</a>` : ""}</div>`, "certbox")));
})();
