/* =========================================================
   MeshCAD Engineering — script.js
   FİYATLARI VE FORM AYARINI BURADAN DÜZENLEYİN
   ========================================================= */
const CONFIG = {
  // Hizmet başlangıç fiyatları (TL, KDV hariç). Sadece rakamları değiştirmeniz yeterli.
  prices: {
    drawing: 750,    // İmalat resmi        — pafta başı
    model3d: 1700,   // 3D modelleme        — parça başı
    sheet:   1000,   // Sac metal açınım    — parça başı
    weld:    5000,   // Kaynaklı konstr.    — proje başı
    fea:     5000,   // Mukavemet analizi   — analiz başı
    reverse: 2500    // Tersine mühendislik — parça başı
  },
  // Formspree'den aldığınız adres (örn. "https://formspree.io/f/abcdwxyz").
  // Boş bırakırsanız form, ziyaretçinin e-posta uygulamasını açar.
  formEndpoint: "",
  email: "meshcad.engineering@gmail.com",
  whatsapp: "905466624411"
};

/* ---------------- İngilizce metinler (Türkçe metinler HTML içindedir) ---------------- */
const EN = {
  "skip": "Skip to content",
  "top.avail": "Available for new projects", "top.region": "Remote · Worldwide",
  "nav.services": "Services", "nav.why": "Why MeshCAD", "nav.process": "Process", "nav.pricing": "Pricing", "nav.faq": "FAQ", "nav.contact": "Contact", "nav.cta": "Get a quote",
  "hero.title": "Design that can be built. Engineering from the shop floor.",
  "hero.lead": "Manufacturing drawings, 3D modelling, sheet-metal flat patterns, welded structures and strength analysis. Our four-person mechanical engineering team draws with the workshop in mind.",
  "hero.cta1": "Get a quote", "hero.cta2": "Message on WhatsApp",
  "fact1.v": "8–24 hours", "fact1.l": "Quote turnaround",
  "fact2.v": "4 engineers", "fact2.l": "Engineering team",
  "fact3.v": "Remote", "fact3.l": "Working worldwide",
  "draw.cap1": "Sheet 01 · Gear mechanism", "draw.cap2": "Dimensions in mm · Material: 42CrMo4",
  "sectors.t": "Fields we work in", "sectors.1": "Steel structures", "sectors.2": "Machinery & equipment", "sectors.3": "Sheet-metal fabrication", "sectors.4": "Industrial plants", "sectors.5": "Prototypes & product development",
  "services.k": "Services", "services.h": "What can you have us do?", "services.p": "Six services, six clear starting prices. If anything falls outside the scope, we ask you first.",
  "s.drawing.n": "Manufacturing drawings", "s.drawing.t": "Manufacturing & technical drawings", "s.drawing.d": "Sheets the workshop can read without a second question: dimensions, tolerances and material notes complete.",
  "s.drawing.b1": "Dimensioning, tolerances and surface symbols", "s.drawing.b2": "Weld symbols and bill of materials (BOM)", "s.drawing.b3": "Part and assembly drawings, PDF and DWG output",
  "s.model3d.n": "3D modelling", "s.model3d.t": "3D solid modelling & assemblies", "s.model3d.d": "Parametric models built for manufacturing, not for rendering.",
  "s.model3d.b1": "Parametric models that can be revised later", "s.model3d.b2": "Assembly set-up and interference checks", "s.model3d.b3": "STEP, SLDPRT and STL outputs",
  "s.sheet.n": "Sheet-metal flat patterns", "s.sheet.t": "Sheet-metal design & flat patterns", "s.sheet.d": "Bends the press brake can hold and DXF files that go straight to the laser or plasma.",
  "s.sheet.b1": "K-factor and bend allowance calculation", "s.sheet.b2": "DXF flat patterns with bend lines", "s.sheet.b3": "Bend sequence and tooling feasibility check",
  "s.weld.n": "Welded structures", "s.weld.t": "Welded structure engineering", "s.weld.d": "Complete projects with cutting lists for frames, platforms, railings and steel structures.",
  "s.weld.b1": "Profile and plate cutting lists", "s.weld.b2": "Weld preparation and weld symbols", "s.weld.b3": "Assembly sequence and connection details",
  "s.fea.n": "Strength analysis (FEA)", "s.fea.t": "Strength analysis (FEA)", "s.fea.d": "Will it break, will it bend? Find out with finite element analysis before you manufacture.",
  "s.fea.b1": "Static stress and displacement analysis", "s.fea.b2": "Safety factor report", "s.fea.b3": "Lightweighting and improvement suggestions",
  "s.reverse.n": "Reverse engineering", "s.reverse.t": "Reverse engineering", "s.reverse.d": "A working 3D model and manufacturing drawing from a sample, a photo or measurements.",
  "s.reverse.b1": "Measuring and geometry extraction", "s.reverse.b2": "Re-modelling of missing or old parts", "s.reverse.b3": "A production-ready file package",
  "why.k": "Why MeshCAD", "why.h": "Everyone sells drawings. We sell manufacturability.", "why.p": "A correct drawing is not enough; it has to be buildable in the workshop. Can it be cut, can it be bent, will the torch fit into that weld joint?",
  "why.1t": "Checked with a manufacturing eye", "why.1d": "Before delivery, every drawing is reviewed with questions like “will this cut on that machine, can the press brake make this bend?”",
  "why.2t": "Four engineers, one contact", "why.2d": "The workload is shared inside the team while you talk to a single person. Large projects move in parallel.",
  "why.3t": "Clear scope, open pricing", "why.3d": "You see price ranges on the site. The quote states scope, timing and total in writing; there are no surprise line items.",
  "why.4t": "The files are yours", "why.4d": "All files, including the source models, are delivered. If you want to continue with another team, you hold working files.",
  "process.k": "Process", "process.h": "How do we work?", "process.p": "Five steps. At each one you know what happens next and how long it takes.",
  "p1.t": "Describe the project", "p1.d": "Send photos, sketches, old drawings or a sample. Even a phone-photo sketch is enough.", "p1.m": "Same day",
  "p2.t": "Get the quote", "p2.d": "Scope, delivery date and a clear price arrive in writing.", "p2.m": "Within 8–24 hours",
  "p3.t": "Modelling and drawing", "p3.d": "A parametric model is built and manufacturing drawings are produced. Tolerances and material notes follow the production method.", "p3.m": "Depends on project",
  "p4.t": "Manufacturability check", "p4.d": "The drawing is reviewed with a manufacturing eye before it reaches you.", "p4.m": "On every project",
  "p5.t": "Delivery and revisions", "p5.d": "All formats arrive in one package. The revision scope is stated in the quote.", "p5.m": "Per quote",
  "pricing.k": "Pricing", "pricing.h": "Know the price before you ask.", "pricing.p": "We publish starting prices. Use the calculator to see the approximate range of your project without talking to us first.",
  "tbl.service": "Service", "tbl.unit": "Unit", "tbl.from": "Starting at", "tbl.note": "Prices are starting values, excluding VAT. The exact amount is set in the quote according to part complexity.",
  "calc.t": "Price calculator", "calc.service": "Service", "calc.level": "Complexity", "calc.l1": "Simple", "calc.l2": "Medium", "calc.l3": "Complex", "calc.qty": "Quantity",
  "calc.est": "Estimated range (excl. VAT)", "calc.hint": "This is a rough estimate; the exact price is given in the quote.", "calc.cta": "Request a quote with this estimate",
  "del.k": "Delivery", "del.h": "Files delivered with every project", "del.p": "Formats for the workshop, the manufacturer and your archive arrive in one package.",
  "del.1": "Source model, can be revised later", "del.2": "Universal format for sending to manufacturers", "del.3": "Approval, archive and workshop printout", "del.4": "Laser, plasma cutting and press brake", "del.5": "AutoCAD compatibility", "del.6": "3D printing and prototypes",
  "del.in": "Included", "del.cut": "For cutting and bending jobs", "del.req": "On request",
  "faq.k": "FAQ", "faq.h": "Frequently asked questions",
  "q1": "How fast does the quote arrive?", "a1": "Usually within 8–24 hours. If the project is complex, we may ask extra questions to pin down the scope.",
  "q2": "Which files should I send?", "a2": "Whatever you have: photos, hand sketches, old drawings, STEP or DWG files, sample measurements. Even a sketch photographed with a phone is enough to start.",
  "q3": "Can you work with clients abroad?", "a3": "Yes. We work entirely remotely and communicate in Turkish and English.",
  "q4": "Are revisions included?", "a4": "The revision scope is written in the quote. If a change falls outside it, we ask you before starting.",
  "q5": "Will my projects stay confidential?", "a5": "Your projects are not shared with third parties. We sign a non-disclosure agreement (NDA) if you ask.",
  "q6": "How does payment work?", "a6": "The payment plan is shared in writing together with the quote.",
  "c.h": "Send whatever you have.", "c.p": "Photos, sketches, old drawings, a sample... Understanding it is our job. Scope, timing and a clear price arrive within 8–24 hours.",
  "c.wa": "WhatsApp", "c.tel": "Phone", "c.mail": "E-mail", "c.region": "Region", "c.regionv": "Remote, worldwide",
  "f.name": "Full name", "f.contact": "E-mail or phone", "f.service": "Service you need", "f.msg": "Your project", "f.ph": "What will be made? Material, quantity, desired delivery time...", "f.send": "Request a quote",
  "f.hint": "To attach files, send them by e-mail or WhatsApp after submitting.",
  "foot.p": "Manufacturing drawings, 3D modelling, sheet-metal flat patterns, welded structures and strength analysis. A four-person mechanical engineering team.", "foot.s": "Services", "foot.c": "Contact", "foot.r": "All rights reserved."
};
const UI = {
  tr: { from: "başlangıç", units: { drawing: "pafta başı", model3d: "parça başı", sheet: "parça başı", weld: "proje başı", fea: "analiz başı", reverse: "parça başı" },
        other: "Diğer / emin değilim", sending: "Gönderiliyor...", ok: "Mesajınız alındı. En geç 24 saat içinde dönüş yapacağız.", err: "Gönderilemedi. Lütfen WhatsApp veya e-posta ile ulaşın.",
        req: "Lütfen ad, iletişim bilgisi ve proje alanlarını doldurun.", mail: "E-posta uygulamanız açılıyor. Göndermeyi tamamlayın.",
        subj: "Teklif talebi", lName: "Ad soyad", lContact: "İletişim", lService: "Hizmet", lMsg: "Proje", est: "Hesaplayıcı tahmini",
        title: "MeshCAD Engineering | İmalat Resmi, 3D Modelleme ve Mukavemet Analizi", lvl: ["basit", "orta", "karmaşık"], qty: "adet" },
  en: { from: "starting", units: { drawing: "per sheet", model3d: "per part", sheet: "per part", weld: "per project", fea: "per analysis", reverse: "per part" },
        other: "Other / not sure", sending: "Sending...", ok: "Message received. We will get back to you within 24 hours.", err: "Could not send. Please reach us on WhatsApp or e-mail.",
        req: "Please fill in your name, contact and project.", mail: "Your e-mail app is opening. Please complete sending.",
        subj: "Quote request", lName: "Name", lContact: "Contact", lService: "Service", lMsg: "Project", est: "Calculator estimate",
        title: "MeshCAD Engineering | Manufacturing Drawings, 3D Modelling & FEA", lvl: ["simple", "medium", "complex"], qty: "pcs" }
};

let lang = "tr";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const KEYS = Object.keys(CONFIG.prices);
const t = key => (lang === "en" && EN[key]) || (TR[key] ?? key);

/* Türkçe metinleri HTML'den topla */
const TR = {};
$$("[data-i18n]").forEach(el => { TR[el.dataset.i18n] = TR[el.dataset.i18n] ?? el.innerHTML; });
$$("[data-i18n-ph]").forEach(el => { TR["ph:" + el.dataset.i18nPh] = el.getAttribute("placeholder"); });

const fmt = n => (lang === "en" ? "₺" + n.toLocaleString("en-US") : n.toLocaleString("tr-TR") + " ₺");

function applyLang(l) {
  lang = l;
  document.documentElement.lang = l;
  $$("[data-i18n]").forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach(el => { el.placeholder = l === "en" ? EN[el.dataset.i18nPh] : TR["ph:" + el.dataset.i18nPh]; });
  $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === l)));
  document.title = UI[l].title;
  renderPrices(); buildSelects(); calc();
  try { localStorage.setItem("meshcad-lang", l); } catch (e) {}
}

/* ---------------- Fiyatlar ---------------- */
function renderPrices() {
  $$("[data-price]").forEach(el => { el.textContent = el.tagName === "SMALL" ? fmt(CONFIG.prices[el.dataset.price]) + "+" : fmt(CONFIG.prices[el.dataset.price]); });
  $$("[data-unit]").forEach(el => { el.textContent = UI[lang].units[el.dataset.unit] + " · " + UI[lang].from; });
  $("#priceRows").innerHTML = KEYS.map(k =>
    `<tr><td>${t("s." + k + ".n")}</td><td><small>${UI[lang].units[k]}</small></td><td><b>${fmt(CONFIG.prices[k])}</b></td></tr>`).join("");
}

function buildSelects() {
  const cs = $("#cService"), fs = $("#fService");
  const cv = cs.value, fv = fs.value;
  const opts = KEYS.map(k => `<option value="${k}">${t("s." + k + ".n")}</option>`).join("");
  cs.innerHTML = opts;
  fs.innerHTML = opts + `<option value="other">${UI[lang].other}</option>`;
  if (cv) cs.value = cv;
  if (fv) fs.value = fv;
}

function calc() {
  const k = $("#cService").value || KEYS[0];
  const mult = parseFloat(($("input[name=lvl]:checked") || {}).value || 1);
  const qty = Math.max(1, Math.min(500, parseInt($("#cQty").value, 10) || 1));
  const lo = Math.round(CONFIG.prices[k] * mult * qty / 50) * 50;
  const hi = Math.round(lo * 1.3 / 50) * 50;
  $("#cOut").textContent = fmt(lo) + " – " + fmt(hi);
  return { k, mult, qty, lo, hi };
}

/* ---------------- Sekmeler ---------------- */
const tabs = $$(".tab");
function selectTab(tab, focus) {
  tabs.forEach(b => {
    const on = b === tab;
    b.setAttribute("aria-selected", String(on));
    b.tabIndex = on ? 0 : -1;
    const p = $("#" + b.getAttribute("aria-controls"));
    p.hidden = !on; p.classList.toggle("on", on);
  });
  if (focus) tab.focus();
}
tabs.forEach((b, i) => {
  b.addEventListener("click", () => selectTab(b));
  b.addEventListener("keydown", e => {
    const map = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (e.key in map) { e.preventDefault(); selectTab(tabs[(i + map[e.key] + tabs.length) % tabs.length], true); }
    if (e.key === "Home") { e.preventDefault(); selectTab(tabs[0], true); }
    if (e.key === "End") { e.preventDefault(); selectTab(tabs[tabs.length - 1], true); }
  });
});

/* ---------------- Hero: birbirine geçen dişliler ---------------- */
function gearPath(cx, cy, Z, m) {
  const rp = m * Z / 2, ro = rp + m, rr = rp - 1.25 * m, p = 360 / Z;
  const rh = p * 0.26, th = p * 0.13, rad = Math.PI / 180;
  const pt = (a, r) => [(cx + r * Math.cos(a * rad)).toFixed(2), (cy + r * Math.sin(a * rad)).toFixed(2)];
  let d = "";
  for (let i = 0; i < Z; i++) {
    const a = i * p;
    const s = pt(a - rh, rr), t1 = pt(a - th, ro), t2 = pt(a + th, ro), e = pt(a + rh, rr);
    d += (i === 0 ? "M" : "L") + s.join(" ") + "L" + t1.join(" ") + "L" + t2.join(" ") + "L" + e.join(" ");
    const n = pt((i + 1) * p - rh, rr);
    d += "A" + rr + " " + rr + " 0 0 1 " + n.join(" ");
  }
  return d + "Z";
}
(function buildGears() {
  $("#gearAPath").setAttribute("d", gearPath(210, 236, 24, 12));
  $("#gearBPath").setAttribute("d", gearPath(426, 236, 12, 12));
  const holes = $("#gearAHoles");
  for (let i = 0; i < 6; i++) {
    const a = i * 60 * Math.PI / 180;
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", (210 + 84 * Math.cos(a)).toFixed(2));
    c.setAttribute("cy", (236 + 84 * Math.sin(a)).toFixed(2));
    c.setAttribute("r", 20);
    holes.appendChild(c);
  }
})();

/* ---------------- Arka plan: yavaş hareket eden mesh ağı ---------------- */
(function meshBg() {
  const cv = $("#mesh"), ctx = cv.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, dpr, nodes = [];
  const LINK = 150;
  function size() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = innerWidth; h = innerHeight;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.min(80, Math.round(w * h / 20000));
    nodes = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 }));
  }
  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (const a of nodes) {
      if (!reduce) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1; }
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
        if (d < LINK) { ctx.strokeStyle = `rgba(160,185,215,${(1 - d / LINK) * .32})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      ctx.fillStyle = "rgba(210,220,235,.55)"; ctx.fillRect(a.x - 1, a.y - 1, 2, 2);
    }
    if (!reduce) requestAnimationFrame(frame);
  }
  size(); frame();
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { size(); if (reduce) frame(); }, 200); });
})();

/* ---------------- Menü ---------------- */
const burger = $(".burger"), menu = $("#menu");
burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", String(o)); });
$$("#menu a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); }));
const links = $$("#menu a[href^='#']");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => io.observe(s));
}
$$("[data-lang]").forEach(b => b.addEventListener("click", () => applyLang(b.dataset.lang)));
$("#year").textContent = new Date().getFullYear();

/* ---------------- Hesaplayıcı ---------------- */
["#cService", "#cQty"].forEach(s => $(s).addEventListener("input", calc));
$$("input[name=lvl]").forEach(r => r.addEventListener("change", calc));
$("#cQuote").addEventListener("click", () => {
  const c = calc();
  $("#fService").value = c.k;
  const lv = UI[lang].lvl[[1, 1.8, 3].indexOf(c.mult)];
  const line = `${UI[lang].est}: ${t("s." + c.k + ".n")} · ${lv} · ${c.qty} ${UI[lang].qty} · ${fmt(c.lo)} – ${fmt(c.hi)}`;
  const ta = $("#fMsg");
  ta.value = ta.value ? ta.value + "\n\n" + line : line;
  location.hash = "#contact";
  setTimeout(() => $("#fName").focus({ preventScroll: true }), 400);
});

/* ---------------- İletişim formu ---------------- */
$("#quoteForm").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, st = $("#formStatus"), v = n => f.elements[n].value.trim();
  st.className = "form-status";
  if (f.elements._gotcha.value) return;
  if (!v("name") || !v("contact") || !v("message")) { st.textContent = UI[lang].req; st.classList.add("err"); return; }
  const svc = f.elements.service.selectedOptions[0].textContent;
  if (CONFIG.formEndpoint) {
    st.textContent = UI[lang].sending;
    try {
      const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ name: v("name"), contact: v("contact"), service: svc, message: v("message"), _subject: "MeshCAD " + UI[lang].subj }) });
      if (!r.ok) throw new Error(r.status);
      st.textContent = UI[lang].ok; st.classList.add("ok"); f.reset();
    } catch (err) { st.textContent = UI[lang].err; st.classList.add("err"); }
  } else {
    const body = `${UI[lang].lName}: ${v("name")}\n${UI[lang].lContact}: ${v("contact")}\n${UI[lang].lService}: ${svc}\n\n${UI[lang].lMsg}:\n${v("message")}`;
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("MeshCAD " + UI[lang].subj + " – " + v("name"))}&body=${encodeURIComponent(body)}`;
    st.textContent = UI[lang].mail; st.classList.add("ok");
  }
});

/* ---------------- Başlangıç ---------------- */
let saved = null;
try { saved = localStorage.getItem("meshcad-lang"); } catch (e) {}
const start = saved || ((navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en");
renderPrices(); buildSelects(); calc();
if (start === "en") applyLang("en");
