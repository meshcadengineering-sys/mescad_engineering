/* MeshCAD Engineering — site.js
   Tüm içerik data.js içindeki window.SITE verisinden çizilir (data.js, Excel panelinden üretilir). */
(function () {
  "use strict";
  const D = window.SITE || { genel: {}, hizmetler: [], fiyatlar: [], teslim: [], hacim: [], ek: [], sss: [], projeler: [], notlar: [], icerik: {} };
  const page = document.body.dataset.page || "index";
  let lang = "tr";
  try { lang = localStorage.getItem("meshcad-lang") || ((navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en"); } catch (e) { /* yoksay */ }

  const T = {
    tr: {
      nav_hizmetler: "Hizmetler", nav_projeler: "Projeler", nav_fiyatlar: "Fiyatlar", nav_araclar: "Hesaplayıcılar", nav_notlar: "Atölye notları", nav_hakkimizda: "Ekibimiz", nav_iletisim: "İletişim",
      wa_msg: "Merhaba, MeshCAD ile bir proje hakkında konuşmak istiyorum.", wa: "WhatsApp'tan yaz", see_svc: "Hizmetleri gör",
      bp_cap1: "Sac parça · açınım", bp_cap2: "Ölçüler mm",
      areas_t: "Çalıştığımız alanlar",
      sv_k: "Hizmetler", sv_h: "Atölyeye giden her dosya burada hazırlanır.", sv_p: "Her hizmetin başlangıç fiyatı açık. Bir kutuya tıklayın, kapsamını ve kademelerini görün.",
      why_k: "Neden MeshCAD", why_h: "Çizimi değil, üretimi düşünürüz.", why_p: "Doğru görünen bir çizim yetmez; atölyede kesilip bükülüp kaynaklanabilmesi gerekir.",
      flow_k: "Çalışma biçimi", flow_h: "Projeniz nasıl ilerler?", flow_p: "Beş adım. Her adımda ne olacağı ve ne kadar süreceği baştan belli.",
      pr_k: "Fiyat", pr_h: "Fiyatı öğrenmek için görüşme gerekmez.", pr_p: "Başlangıç fiyatlarını ve kademe aralıklarını açık yayınlıyoruz. Hesaplayıcıyla projenizin yaklaşık tutarını hemen görün.", pr_b1: "Fiyat tablosu", pr_b2: "Hızlı tahmin",
      cta_h: "Elinizde ne varsa gönderin.", cta_p: "Fotoğraf, eskiz, eski çizim, numune... Ne olduğunu anlamak bizim işimiz. {t} içinde kapsam, süre ve net fiyat gelir.", cta_b: "Teklif iste",
      sv_h1: "Hizmetler", sv_sub: "Çizimden analize, atölyeye giden her dosya", sv_lead: "Bir hizmeti seçin; kapsamını, kademelerini ve fiyatlarını yanında görün.",
      th_tier: "Kademe", th_scope: "Kapsam", th_std: "Standart", th_pri: "Öncelikli", th_service: "Hizmet", th_unit: "Birim", th_from: "Başlangıç",
      sv_from: "başlangıç", get_quote: "Teklif iste", calc: "Hesapla",
      files_k: "Teslimat", files_h: "Her projede teslim edilen dosyalar", files_p: "Atölyeye, imalatçıya ve arşive uygun formatlar tek pakette gelir.",
      no_k: "Kapsam dışı", no_h: "Kapsamımızın dışında kalanlar", no_p: "Her işi alıp sonradan sorun çıkarmak yerine, yapmadığımız işleri baştan söylüyoruz.",
      pr_h1: "Fiyatlar", pr_sub: "Başlangıç fiyatları ve kademe aralıkları", pr_lead: "Standart: normal sıra ve teslim. Öncelikli: işinizin diğer işlerin önüne alınmasını istediğiniz durum.",
      sum_k: "Genel bakış", sum_h: "Başlangıç fiyatları", tier_k: "Kademeler", tier_h: "Bir hizmetin kademe fiyatları", per: "birim başına",
      ex_k: "Ek bilgiler", ex_h: "Hızlı teslim, toplu iş ve ek kalemler", ex_deliv: "Teslim süresi", ex_extra: "Ek kalemler", ex_vol: "Toplu iş avantajı", ex_vol_p: "Aynı siparişte çok kalem varsa, kalem sırasına göre fiyat oranı uygulanır.",
      incl: "Dahil", list_price: "Liste fiyatı", of_list: "fiyatla", faq_k: "Sorular", faq_price_h: "Fiyat hakkında merak edilenler", faq_gen_h: "Sık sorulan sorular", list_date: "Fiyat listesi tarihi",
      tl_h1: "Hesaplayıcılar", tl_sub: "Fiyat, büküm ve ağırlık hesapları", tl_lead: "Günlük işte kullandığımız hesapları herkese açıyoruz. Üyelik yok, e-posta istenmiyor, ücret yok.",
      tab1: "Hızlı fiyat tahmini", tab2: "Sac büküm hesabı", tab3: "Ağırlık hesabı",
      t1_p: "Birkaç seçimle projenizin yaklaşık fiyat aralığını anında görün.", t1_s: "Hizmet", t1_t: "Kademe", t1_q: "Adet", t1_d: "Teslim",
      t1_out: "Tahmini aralık (KDV hariç)", t1_hint: "Bu bir ön tahmindir; kesin tutar yazılı teklifte belirlenir. Çok kalemli işte toplu iş oranı uygulanmıştır.", t1_cta: "Bu tahminle teklif iste", t1_unit: "Kalem başına",
      t2_p: "Sac büküm payı, dış geri çekilme ve büküm düşümünü hesaplar. İki flanşlı parçada açınım boyunu verir.",
      t2_T: "Sac kalınlığı (mm)", t2_R: "İç büküm yarıçapı (mm)", t2_A: "Büküm açısı (°)", t2_K: "K-faktörü", t2_a: "Dış ölçü A (mm)", t2_b: "Dış ölçü B (mm)",
      t2_ba: "Büküm payı (BA)", t2_ossb: "Dış geri çekilme (OSSB)", t2_bd: "Büküm düşümü (BD)", t2_flat: "Açınım boyu (A + B − BD)",
      t2_hint: "K-faktörü malzemeye, kalıba ve büküm yöntemine göre değişir. Kesin değeri atölyenizin deneme bükümüyle doğrulayın. Dış ölçüler, düz yüzeylerin köşe noktasına kadar ölçülür.",
      t3_p: "Levha, yuvarlak dolu ve boru için hacim ve ağırlık.", t3_shape: "Şekil", t3_mat: "Malzeme", t3_qty: "Adet",
      sh_plate: "Levha / sac", sh_round: "Yuvarlak dolu", sh_tube: "Boru", L: "Uzunluk (mm)", W: "Genişlik (mm)", Th: "Kalınlık (mm)", Dia: "Çap (mm)", OD: "Dış çap (mm)", wall: "Et kalınlığı (mm)",
      m_steel: "Çelik", m_inox: "Paslanmaz çelik", m_alu: "Alüminyum", m_cu: "Bakır", m_brass: "Pirinç", t3_vol: "Hacim", t3_one: "Tek parça", t3_tot: "Toplam ağırlık",
      nt_h1: "Atölye notları", nt_sub: "Atölyede işe yarayan kısa mühendislik notları", nt_lead: "Hangi tolerans tezgâhta tutturulur, hangi büküm abkantta yapılır, hangi kaynak ağzına torç girer: kısa ve uygulamaya dönük notlar.", nt_empty: "Notlar yakında yayınlanacak.",
      pj_h1: "Projeler", pj_sub: "Tamamlanan çalışmalar", pj_lead: "Ekibimizin hazırladığı çizim ve tasarım projelerinden seçmeler.", pj_empty: "Projeler yakında yayınlanacak.", pj_size: "Gabari", pj_parts: "Parça", pj_mat: "Malzeme", pj_sw: "Yazılım",
      ab_h1: "Ekibimiz", ab_team_k: "Ekip", ab_team_h: "Çizimin arkasındaki ekip", ab_areas_h: "Çalıştığımız alanlar",
      ct_h1: "İletişim", ct_sub: "Elinizde ne varsa gönderin", ct_lead: "Fotoğraf, eskiz, eski çizim ya da numune. Ne olduğunu anlamak bizim işimiz.",
      c_wa: "WhatsApp", c_tel: "Telefon", c_mail: "E-posta", c_reg: "Bölge",
      f_name: "Ad soyad", f_contact: "E-posta veya telefon", f_service: "İhtiyacınız olan hizmet", f_msg: "Projeniz", f_ph: "Ne üretilecek? Malzeme, adet, istenen teslim süresi...", f_send: "Teklif iste", f_other: "Diğer / emin değilim",
      f_hint: "Dosya eklemek için gönderdikten sonra e-posta veya WhatsApp üzerinden iletebilirsiniz.", f_req: "Lütfen ad, iletişim bilgisi ve proje alanlarını doldurun.", f_sending: "Gönderiliyor...", f_ok: "Mesajınız alındı. En geç 24 saat içinde dönüş yapacağız.", f_err: "Gönderilemedi. Lütfen WhatsApp veya e-posta ile ulaşın.", f_mail: "E-posta uygulamanız açılıyor. Göndermeyi tamamlayın.",
      ft_serv: "Hizmetler", ft_pages: "Sayfalar", ft_cont: "İletişim", ft_rights: "Tüm hakları saklıdır.", other_lang: "English", est: "Hesaplayıcı tahmini", mailsub: "Teklif talebi"
    },
    en: {
      nav_hizmetler: "Services", nav_projeler: "Projects", nav_fiyatlar: "Pricing", nav_araclar: "Calculators", nav_notlar: "Workshop notes", nav_hakkimizda: "Our team", nav_iletisim: "Contact",
      wa_msg: "Hello, I would like to talk to MeshCAD about a project.", wa: "Message on WhatsApp", see_svc: "See services",
      bp_cap1: "Sheet part · flat pattern", bp_cap2: "Dimensions in mm",
      areas_t: "Fields we work in",
      sv_k: "Services", sv_h: "Every file that goes to the workshop is prepared here.", sv_p: "Each service has an open starting price. Click a card to see its scope and tiers.",
      why_k: "Why MeshCAD", why_h: "We think about manufacturing, not just the drawing.", why_p: "A drawing that looks right is not enough; it has to be cut, bent and welded in the workshop.",
      flow_k: "How we work", flow_h: "How does your project move?", flow_p: "Five steps. At each one you know what happens next and how long it takes.",
      pr_k: "Pricing", pr_h: "You do not need a call to learn the price.", pr_p: "We publish starting prices and tier ranges. Use the calculator to see the approximate amount of your project right away.", pr_b1: "Price table", pr_b2: "Quick estimate",
      cta_h: "Send whatever you have.", cta_p: "Photos, sketches, old drawings, a sample... Understanding it is our job. Scope, timing and a clear price arrive within {t}.", cta_b: "Request a quote",
      sv_h1: "Services", sv_sub: "From drawing to analysis, every file that goes to the workshop", sv_lead: "Pick a service; see its scope, tiers and prices side by side.",
      th_tier: "Tier", th_scope: "Scope", th_std: "Standard", th_pri: "Priority", th_service: "Service", th_unit: "Unit", th_from: "Starting at",
      sv_from: "from", get_quote: "Request a quote", calc: "Calculate",
      files_k: "Delivery", files_h: "Files delivered with every project", files_p: "Formats for the workshop, the manufacturer and your archive arrive in one package.",
      no_k: "Out of scope", no_h: "What falls outside our scope", no_p: "Rather than take every job and cause problems later, we say up front what we do not do.",
      pr_h1: "Pricing", pr_sub: "Starting prices and tier ranges", pr_lead: "Standard: normal queue and delivery. Priority: when you want the job placed ahead of other work.",
      sum_k: "Overview", sum_h: "Starting prices", tier_k: "Tiers", tier_h: "Tier prices of a service", per: "per unit",
      ex_k: "More details", ex_h: "Fast delivery, bulk jobs and extras", ex_deliv: "Delivery time", ex_extra: "Extras", ex_vol: "Bulk job benefit", ex_vol_p: "If an order has many items, a price ratio is applied by item order.",
      incl: "Included", list_price: "List price", of_list: "of list", faq_k: "Questions", faq_price_h: "What people ask about pricing", faq_gen_h: "Frequently asked questions", list_date: "Price list date",
      tl_h1: "Calculators", tl_sub: "Price, bend and weight calculations", tl_lead: "We open up the calculations we use every day. No account, no e-mail, no charge.",
      tab1: "Quick price estimate", tab2: "Sheet bend calculator", tab3: "Weight calculator",
      t1_p: "With a few selections see the approximate price range of your project instantly.", t1_s: "Service", t1_t: "Tier", t1_q: "Quantity", t1_d: "Delivery",
      t1_out: "Estimated range (excl. VAT)", t1_hint: "This is a rough estimate; the exact amount is set in the written quote. The bulk-job ratio is applied to multi-item jobs.", t1_cta: "Request a quote with this estimate", t1_unit: "Per item",
      t2_p: "Calculates sheet-metal bend allowance, outside setback and bend deduction. For a two-flange part it gives the flat length.",
      t2_T: "Sheet thickness (mm)", t2_R: "Inside bend radius (mm)", t2_A: "Bend angle (°)", t2_K: "K-factor", t2_a: "Outside dimension A (mm)", t2_b: "Outside dimension B (mm)",
      t2_ba: "Bend allowance (BA)", t2_ossb: "Outside setback (OSSB)", t2_bd: "Bend deduction (BD)", t2_flat: "Flat length (A + B − BD)",
      t2_hint: "The K-factor varies with material, tooling and bending method. Confirm the exact value with your shop's test bend. Outside dimensions are measured to the virtual sharp of the flat faces.",
      t3_p: "Volume and weight for plate, round bar and tube.", t3_shape: "Shape", t3_mat: "Material", t3_qty: "Quantity",
      sh_plate: "Plate / sheet", sh_round: "Round bar", sh_tube: "Tube", L: "Length (mm)", W: "Width (mm)", Th: "Thickness (mm)", Dia: "Diameter (mm)", OD: "Outside diameter (mm)", wall: "Wall thickness (mm)",
      m_steel: "Steel", m_inox: "Stainless steel", m_alu: "Aluminium", m_cu: "Copper", m_brass: "Brass", t3_vol: "Volume", t3_one: "Single piece", t3_tot: "Total weight",
      nt_h1: "Workshop notes", nt_sub: "Short engineering notes that help in the workshop", nt_lead: "Which tolerance a machine can hold, which bend the press brake can make, which weld joint the torch can reach: short, practical notes.", nt_empty: "Notes will be published soon.",
      pj_h1: "Projects", pj_sub: "Completed work", pj_lead: "A selection of drawing and design projects prepared by our team.", pj_empty: "Projects will be published soon.", pj_size: "Envelope", pj_parts: "Parts", pj_mat: "Material", pj_sw: "Software",
      ab_h1: "Our team", ab_team_k: "Team", ab_team_h: "The team behind the drawing", ab_areas_h: "Fields we work in",
      ct_h1: "Contact", ct_sub: "Send whatever you have", ct_lead: "Photos, sketches, old drawings or a sample. Understanding it is our job.",
      c_wa: "WhatsApp", c_tel: "Phone", c_mail: "E-mail", c_reg: "Region",
      f_name: "Full name", f_contact: "E-mail or phone", f_service: "Service you need", f_msg: "Your project", f_ph: "What will be made? Material, quantity, desired delivery time...", f_send: "Request a quote", f_other: "Other / not sure",
      f_hint: "To attach files, send them by e-mail or WhatsApp after submitting.", f_req: "Please fill in your name, contact and project.", f_sending: "Sending...", f_ok: "Message received. We will get back to you within 24 hours.", f_err: "Could not send. Please reach us on WhatsApp or e-mail.", f_mail: "Your e-mail app is opening. Please complete sending.",
      ft_serv: "Services", ft_pages: "Pages", ft_cont: "Contact", ft_rights: "All rights reserved.", other_lang: "Türkçe", est: "Calculator estimate", mailsub: "Quote request"
    }
  };
  const t = k => (T[lang][k] !== undefined ? T[lang][k] : T.tr[k]) || k;
  const L = o => (o && (o[lang] || o.tr)) || "";
  const g = k => L(D.genel[k]);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const cur = g("para") || "₺";
  const fmtN = n => Math.round(n).toLocaleString(lang === "tr" ? "tr-TR" : "en-US");
  const money = n => (lang === "tr" ? fmtN(n) + "\u00a0" + cur : cur + fmtN(n));
  const range = (a, b) => money(a) + " – " + (lang === "tr" ? fmtN(b) + "\u00a0" + cur : cur + fmtN(b));
  const dec = (n, d) => n.toLocaleString(lang === "tr" ? "tr-TR" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
  const safeUrl = u => (/^https?:\/\//i.test(u || "") ? u : "");
  const digits = () => String(g("whatsapp")).replace(/\D/g, "");
  const wa = () => "https://wa.me/" + digits() + "?text=" + encodeURIComponent(t("wa_msg"));
  const IC = k => (D.icerik && D.icerik[k]) || [];
  const svcs = D.hizmetler;
  const tiersOf = kod => D.fiyatlar.filter(x => x.kod === kod);
  const priceOf = s => (s.baslangic != null ? money(s.baslangic) : "—");
  const waIcon = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3C9.4 3 4.01 8.38 4.01 15.02c0 2.12.55 4.19 1.6 6.01L4 29l8.17-1.57a12 12 0 0 0 3.87.64h.01C22.68 28.07 28 22.69 28 16.05 28 9.4 22.68 3 16.04 3Zm5.45 14.62c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>';
  const ICONS = ['<path d="M4 4h16v16H4z"/><path d="M4 9h5M4 14h3M9 4v5M14 4v3"/>', '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>', '<path d="M3 17l6-10h12l-6 10z"/><path d="M9 7l-3 10"/>', '<path d="M3 8h18v3H3zM3 13h18v3H3z"/><path d="M8 11v2M16 11v2"/>', '<path d="M3 18c4-10 6-10 9-4s5 2 9-8"/><path d="M3 21h18"/>', '<circle cx="12" cy="12" r="3"/><path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/>'];
  const WHY = ['<path d="M5 12l5 5L20 7"/>', '<circle cx="9" cy="9" r="3.2"/><circle cx="17" cy="10" r="2.4"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 15c3 0 6 1.7 6 5"/>', '<path d="M4 5h16v14H4zM4 10h16M10 5v14"/>', '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 13h6M10 17h6"/>'];
  const ic = p => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
  const PAGES = [["hizmetler", "hizmetler.html"], ["fiyatlar", "fiyatlar.html"], ["araclar", "araclar.html"], ["projeler", "projeler.html"], ["notlar", "notlar.html"], ["hakkimizda", "hakkimizda.html"], ["iletisim", "iletisim.html"]];
  const visible = () => PAGES.filter(p => !(p[0] === "projeler" && !D.projeler.length) && !(p[0] === "notlar" && !D.notlar.length));

  /* ---------- Ortak ---------- */
  function header() {
    return `<header class="nav"><div class="wrap">
      <a class="brand" href="index.html" aria-label="${esc(g("firma_adi"))}"><img src="assets/logo-full.png" alt="${esc(g("firma_adi"))}" width="184" height="40"></a>
      <nav class="menu" id="menu" aria-label="Main">${visible().map(p => `<a class="l${page === p[0] ? " on" : ""}" href="${p[1]}">${esc(t("nav_" + p[0]))}</a>`).join("")}</nav>
      <div class="nav-r"><div class="lang" role="group" aria-label="Language"><button type="button" data-lang="tr" aria-pressed="${lang === "tr"}">TR</button><button type="button" data-lang="en" aria-pressed="${lang === "en"}">EN</button></div>
      <a class="btn btn-primary btn-sm" href="iletisim.html#form">${esc(g("cta") || "Teklif Al")}</a><button class="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu"><span></span></button></div></div></header>`;
  }
  function footer() {
    const ig = safeUrl(g("instagram")), li = safeUrl(g("linkedin"));
    return `<footer class="footer"><div class="wrap"><div class="fgrid">
      <div><img src="assets/logo-full.png" alt="${esc(g("firma_adi"))}" width="184" height="40"><p>${esc(g("ekip"))}. ${esc(g("bolge"))}.</p></div>
      <div><h4>${esc(t("ft_serv"))}</h4><ul>${svcs.map(s => `<li><a href="hizmetler.html#${esc(s.kod)}">${esc(L(s.ad))}</a></li>`).join("")}</ul></div>
      <div><h4>${esc(t("ft_pages"))}</h4><ul>${visible().map(p => `<li><a href="${p[1]}">${esc(t("nav_" + p[0]))}</a></li>`).join("")}
        <li><a href="${wa()}" target="_blank" rel="noopener">WhatsApp</a></li>${ig ? `<li><a href="${esc(ig)}" target="_blank" rel="noopener">Instagram</a></li>` : ""}${li ? `<li><a href="${esc(li)}" target="_blank" rel="noopener">LinkedIn</a></li>` : ""}
        <li><a href="#" data-lang-toggle>${esc(t("other_lang"))}</a></li></ul></div></div>
      <div class="fcopy"><span>© ${new Date().getFullYear()} ${esc(g("firma_adi"))}. ${esc(t("ft_rights"))}</span><span>${esc(g("ust_serit"))}</span></div></div></footer>
      <a class="wa" href="${wa()}" target="_blank" rel="noopener" aria-label="WhatsApp">${waIcon}</a>`;
  }
  const sech = (k, h, p) => `<div class="sec-h"><div class="lbl">${esc(k)}</div><h2>${esc(h)}</h2>${p ? `<p>${esc(p)}</p>` : ""}</div>`;
  const pagehead = (h1, sub, lead) => `<section class="pagehead"><div class="wrap"><h1>${esc(h1)}</h1><h2>${esc(sub)}</h2>${lead ? `<p>${esc(lead)}</p>` : ""}<div class="dimline"></div></div></section>`;
  const band = () => `<section class="sec" style="padding-top:40px"><div class="wrap"><div class="band glass"><div><h2>${esc(t("cta_h"))}</h2><p>${esc(t("cta_p").replace("{t}", g("teklif_suresi")))}</p></div>
    <div class="row"><a class="btn btn-primary" href="iletisim.html#form">${esc(t("cta_b"))}</a><a class="btn btn-ghost" href="${wa()}" target="_blank" rel="noopener">${waIcon}${esc(t("wa"))}</a></div></div></div></section>`;
  const faq = grup => { const r = D.sss.filter(x => x.grup === grup); return r.length ? `<div class="faq">${r.map(x => `<details><summary>${esc(L(x.q))}</summary><p>${esc(L(x.a))}</p></details>`).join("")}</div>` : ""; };
  const pct = o => (o > 0 ? "+%" + Math.round(o * 100) : t("incl"));
  const volLabel = o => (Math.abs(o - 1) < 1e-9 ? t("list_price") : "%" + Math.round(o * 100) + " " + t("of_list"));
  const bullets = s => ((s.maddeler && (s.maddeler[lang].length ? s.maddeler[lang] : s.maddeler.tr)) || []).map(m => `<li>${esc(m)}</li>`).join("");
  const tierTable = s => { const rows = tiersOf(s.kod); return rows.length ? `<table class="tbl"><thead><tr><th>${esc(t("th_tier"))}</th><th class="hm">${esc(t("th_scope"))}</th><th style="text-align:right">${esc(t("th_std"))}</th><th style="text-align:right" class="hm">${esc(t("th_pri"))}</th></tr></thead>
    <tbody>${rows.map(x => `<tr><td class="k">${esc(L(x.kademe))}</td><td class="m hm">${esc(L(x.kriter))}</td><td class="p">${range(x.min, x.max)}</td><td class="p o hm">${range(x.omin, x.omax)}</td></tr>`).join("")}</tbody></table>` : ""; };

  /* ---------- Teknik çizim (hero) ---------- */
  function blueprint() {
    return `<figure class="bp glass" style="margin:0"><svg viewBox="0 0 520 380" role="img" aria-label="${esc(t("bp_cap1"))}">
      <line class="c" x1="30" y1="190" x2="500" y2="190"/><line class="c" x1="250" y1="40" x2="250" y2="330"/>
      <path class="o draw" d="M80 70H330V130H430V290H80Z"/>
      <path class="d fade" d="M170 70V290M350 130V290" stroke-dasharray="10 4 2 4"/>
      <g class="o fade"><circle cx="118" cy="108" r="9"/><circle cx="118" cy="252" r="9"/><circle cx="388" cy="170" r="9"/><circle cx="388" cy="250" r="9"/><rect x="214" y="181" width="64" height="18" rx="9"/></g>
      <g class="d fade"><line x1="80" y1="322" x2="430" y2="322"/><line x1="80" y1="312" x2="80" y2="332"/><line x1="430" y1="312" x2="430" y2="332"/><path d="M80 322l9-3.5v7zM430 322l-9-3.5v7z" fill="#7fb0dc" stroke="none"/>
        <line x1="46" y1="70" x2="46" y2="290"/><line x1="36" y1="70" x2="56" y2="70"/><line x1="36" y1="290" x2="56" y2="290"/><path d="M46 70l-3.5 9h7zM46 290l-3.5-9h7z" fill="#7fb0dc" stroke="none"/>
        <line x1="80" y1="46" x2="330" y2="46"/><line x1="80" y1="36" x2="80" y2="56"/><line x1="330" y1="36" x2="330" y2="56"/><path d="M80 46l9-3.5v7zM330 46l-9-3.5v7z" fill="#7fb0dc" stroke="none"/>
        <path d="M388 250L452 322M452 322H500"/></g>
      <g class="fade"><text x="255" y="338" text-anchor="middle">350</text><text x="30" y="184" transform="rotate(-90 30 184)" text-anchor="middle">220</text><text x="205" y="36" text-anchor="middle">250</text>
        <text x="476" y="316" text-anchor="middle">Ø9 ×3</text><text x="356" y="124">R3 · 90°</text><text x="176" y="124">R3 · 90°</text></g></svg>
      <figcaption class="cap"><span>${esc(t("bp_cap1"))}</span><span>${esc(t("bp_cap2"))}</span></figcaption></figure>`;
  }

  /* ---------- Sayfalar ---------- */
  function pIndex() {
    const sayi = IC("sayi"), alan = IC("alan"), neden = IC("neden"), surec = IC("surec");
    return `<section class="hero"><div class="wrap hg"><div>
        ${g("durum") ? `<span class="chip"><i></i>${esc(g("durum"))}</span>` : ""}
        <h1>${esc(g("hero_baslik"))}</h1><h2>${esc(g("hero_alt"))}</h2><p class="lead">${esc(g("hero_metin"))}</p>
        <div class="hero-cta"><a class="btn btn-primary" href="iletisim.html#form">${esc(g("cta") || "Teklif Al")}</a><a class="btn btn-ghost" href="hizmetler.html">${esc(t("see_svc"))}</a></div></div>
      ${blueprint()}</div>
      <div class="wrap">${sayi.length ? `<div class="stat-row">${sayi.map(x => `<div class="stat glass"><b>${esc(L(x.deger))}</b><span>${esc(L(x.baslik))}</span></div>`).join("")}</div>` : ""}
      ${alan.length ? `<div style="margin-top:30px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span style="color:var(--mut)">${esc(t("areas_t"))}</span><ul class="chips">${alan.map(x => `<li>${esc(L(x.baslik))}</li>`).join("")}</ul></div>` : ""}</div></section>
    <section class="sec"><div class="wrap">${sech(t("sv_k"), t("sv_h"), t("sv_p"))}
      <div class="tiles">${svcs.map((s, i) => `<a class="tile glass" href="hizmetler.html#${esc(s.kod)}">${ic(ICONS[i % ICONS.length])}<h3>${esc(L(s.ad))}</h3><p>${esc(L(s.ne))}</p><div class="meta"><b>${priceOf(s)}</b><span>${esc(L(s.birim))}</span></div></a>`).join("")}</div></div></section>
    ${neden.length ? `<section class="sec"><div class="wrap">${sech(t("why_k"), t("why_h"), t("why_p"))}<div class="why">${neden.map((x, i) => `<article class="glass">${ic(WHY[i % WHY.length])}<div><h3>${esc(L(x.baslik))}</h3><p>${esc(L(x.acik))}</p></div></article>`).join("")}</div></div></section>` : ""}
    ${surec.length ? `<section class="sec"><div class="wrap flow">${sech(t("flow_k"), t("flow_h"), t("flow_p"))}<ol class="tl">${surec.map(x => `<li><h3>${esc(L(x.baslik))}</h3><p>${esc(L(x.acik))}</p>${L(x.deger) ? `<em>${esc(L(x.deger))}</em>` : ""}</li>`).join("")}</ol></div></section>` : ""}
    <section class="sec" style="padding-bottom:0"><div class="wrap"><div class="band glass"><div><div class="lbl">${esc(t("pr_k"))}</div><h2>${esc(t("pr_h"))}</h2><p>${esc(t("pr_p"))}</p></div>
      <div class="row"><a class="btn btn-primary" href="fiyatlar.html">${esc(t("pr_b1"))}</a><a class="btn btn-ghost" href="araclar.html#fiyat">${esc(t("pr_b2"))}</a></div></div></div></section>
    ${band()}`;
  }

  function pHizmetler() {
    const dosya = IC("dosya"), no = IC("yapmadik");
    const explorer = svcs.length ? `<div class="explorer"><div class="tabs glass" role="tablist" aria-label="${esc(t("sv_h1"))}">${svcs.map((s, i) => `<button role="tab" data-k="${esc(s.kod)}" aria-selected="${i === 0}">${esc(L(s.ad))}<small>${priceOf(s)}</small></button>`).join("")}</div>
      <div>${svcs.map((s, i) => `<article class="pane glass" role="tabpanel" id="p-${esc(s.kod)}" ${i ? "hidden" : ""}><h3>${esc(L(s.ad))}</h3><p>${esc(L(s.acik))}</p><ul class="ticks">${bullets(s)}</ul>${tierTable(s)}
        <div class="pane-foot"><div><b>${priceOf(s)}</b><small>${esc(L(s.birim))} · ${esc(t("sv_from"))}${L(s.not) ? " · " + esc(L(s.not)) : ""}</small></div>
        <div class="row"><a class="btn btn-ghost btn-sm" href="araclar.html#fiyat" data-svc="${esc(s.kod)}">${esc(t("calc"))}</a><a class="btn btn-primary btn-sm" href="iletisim.html#form" data-svc="${esc(s.kod)}">${esc(t("get_quote"))}</a></div></div></article>`).join("")}</div></div>` : `<div class="empty">—</div>`;
    return pagehead(t("sv_h1"), t("sv_sub"), t("sv_lead")) + `<section class="sec" style="padding-top:36px"><div class="wrap">${explorer}</div></section>` +
      (dosya.length ? `<section class="sec"><div class="wrap">${sech(t("files_k"), t("files_h"), t("files_p"))}<ul class="formats">${dosya.map(x => `<li class="glass"><b>${esc(L(x.baslik))}</b><span>${esc(L(x.acik))}</span>${L(x.deger) ? `<em>${esc(L(x.deger))}</em>` : ""}</li>`).join("")}</ul></div></section>` : "") +
      (no.length ? `<section class="sec"><div class="wrap">${sech(t("no_k"), t("no_h"), t("no_p"))}<div class="nots">${no.map(x => `<article class="glass"><h3>${esc(L(x.baslik))}</h3><p>${esc(L(x.acik))}</p></article>`).join("")}</div></div></section>` : "") + band();
  }

  function pFiyatlar() {
    const priced = svcs.filter(s => tiersOf(s.kod).length);
    const kv = rows => `<ul class="kv">${rows.map(r => `<li><span>${esc(r[0])}</span><span>${esc(r[1])}</span></li>`).join("")}</ul>`;
    const fast = D.teslim.map(x => [L(x.ad), pct(x.oran)]), extra = D.ek.map(x => [L(x.ad), L(x.deger)]);
    return pagehead(t("pr_h1"), t("pr_sub"), t("pr_lead")) +
      `<section class="sec" style="padding-top:36px"><div class="wrap">${sech(t("sum_k"), t("sum_h"))}<div class="glass box"><table class="tbl"><thead><tr><th>${esc(t("th_service"))}</th><th class="hm">${esc(t("th_unit"))}</th><th style="text-align:right">${esc(t("th_from"))}</th></tr></thead>
        <tbody>${svcs.map(s => `<tr class="row" data-href="hizmetler.html#${esc(s.kod)}"><td class="k">${esc(L(s.ad))}</td><td class="m hm">${esc(L(s.birim))}</td><td class="p">${priceOf(s)}</td></tr>`).join("")}</tbody></table>
        <p class="note">${esc(g("kdv_notu"))} ${esc(t("list_date"))}: ${esc(g("liste_tarihi"))}.</p></div></div></section>` +
      (priced.length ? `<section class="sec"><div class="wrap">${sech(t("tier_k"), t("tier_h"))}<ul class="chips" style="margin-bottom:22px">${priced.map((s, i) => `<li style="padding:0;border:0"><button type="button" data-k="${esc(s.kod)}" aria-pressed="${i === 0}">${esc(L(s.ad))}</button></li>`).join("")}</ul>
        <div class="glass box" id="tierbox"></div></div></section>` : "") +
      (fast.length || extra.length || D.hacim.length ? `<section class="sec"><div class="wrap">${sech(t("ex_k"), t("ex_h"))}<div class="two">
        <div class="glass box"><h3>${esc(t("ex_deliv"))}</h3>${kv(fast.concat(extra))}</div>
        ${D.hacim.length ? `<div class="glass box"><h3>${esc(t("ex_vol"))}</h3><p>${esc(t("ex_vol_p"))}</p>${kv(D.hacim.map(x => [L(x.ad), volLabel(x.oran)]))}</div>` : ""}</div></div></section>` : "") +
      (D.sss.some(x => x.grup === "Fiyat") ? `<section class="sec"><div class="wrap split">${sech(t("faq_k"), t("faq_price_h"))}${faq("Fiyat")}</div></section>` : "") + band();
  }

  function pAraclar() {
    const opt = (v, txt) => `<option value="${esc(v)}">${esc(txt)}</option>`;
    const priced = svcs.filter(s => tiersOf(s.kod).length);
    const fld = (id, lbl, val, extra) => `<div class="fld"><label for="${id}">${esc(lbl)}</label><input id="${id}" type="number" inputmode="decimal" step="any" value="${val}" ${extra || ""}></div>`;
    return pagehead(t("tl_h1"), t("tl_sub"), t("tl_lead")) + `<section class="sec" style="padding-top:36px"><div class="wrap">
      <div class="ttabs" role="tablist"><button role="tab" data-tool="fiyat" aria-selected="true">${esc(t("tab1"))}</button><button role="tab" data-tool="sac" aria-selected="false">${esc(t("tab2"))}</button><button role="tab" data-tool="agirlik" aria-selected="false">${esc(t("tab3"))}</button></div>
      <div class="tool glass" id="tool-fiyat"><div class="info"><h3>${esc(t("tab1"))}</h3><p>${esc(t("t1_p"))}</p></div><div class="body">
        ${priced.length ? `<div class="fld"><label for="c_s">${esc(t("t1_s"))}</label><select id="c_s">${priced.map(s => opt(s.kod, L(s.ad))).join("")}</select></div>
        <div class="fg"><div class="fld"><label for="c_t">${esc(t("t1_t"))}</label><select id="c_t"></select></div>${fld("c_q", t("t1_q"), 1, 'min="1" max="500"')}</div>
        ${D.teslim.length ? `<div class="fld"><label for="c_d">${esc(t("t1_d"))}</label><select id="c_d">${D.teslim.map((x, i) => opt(i, L(x.ad) + (x.oran > 0 ? " (+%" + Math.round(x.oran * 100) + ")" : ""))).join("")}</select></div>` : ""}
        <div class="out" aria-live="polite"><small>${esc(t("t1_out"))}</small><strong id="c_out">—</strong><div id="c_lines"></div><p class="hint">${esc(t("t1_hint"))}</p><button class="btn btn-primary" id="c_go" type="button">${esc(t("t1_cta"))}</button></div>` : `<div class="empty">—</div>`}</div></div>
      <div class="tool glass" id="tool-sac" hidden><div class="info"><h3>${esc(t("tab2"))}</h3><p>${esc(t("t2_p"))}</p></div><div class="body">
        <div class="fg">${fld("b_T", t("t2_T"), 2, 'min="0.1"')}${fld("b_R", t("t2_R"), 2, 'min="0"')}${fld("b_A", t("t2_A"), 90, 'min="1" max="179"')}${fld("b_K", t("t2_K"), 0.4, 'min="0" max="0.6"')}${fld("b_a", t("t2_a"), 50, 'min="0"')}${fld("b_b", t("t2_b"), 30, 'min="0"')}</div>
        <div class="out"><div class="ln"><span>${esc(t("t2_ba"))}</span><b id="b_ba">—</b></div><div class="ln"><span>${esc(t("t2_ossb"))}</span><b id="b_os">—</b></div><div class="ln"><span>${esc(t("t2_bd"))}</span><b id="b_bd">—</b></div>
          <small style="margin-top:16px">${esc(t("t2_flat"))}</small><strong id="b_fl">—</strong><p class="hint">${esc(t("t2_hint"))}</p></div></div></div>
      <div class="tool glass" id="tool-agirlik" hidden><div class="info"><h3>${esc(t("tab3"))}</h3><p>${esc(t("t3_p"))}</p></div><div class="body">
        <div class="fg"><div class="fld"><label for="w_s">${esc(t("t3_shape"))}</label><select id="w_s">${opt("plate", t("sh_plate"))}${opt("round", t("sh_round"))}${opt("tube", t("sh_tube"))}</select></div>
        <div class="fld"><label for="w_m">${esc(t("t3_mat"))}</label><select id="w_m">${opt("7.85", t("m_steel"))}${opt("7.93", t("m_inox"))}${opt("2.70", t("m_alu"))}${opt("8.96", t("m_cu"))}${opt("8.50", t("m_brass"))}</select></div></div>
        <div class="fg" id="w_f"></div>${fld("w_q", t("t3_qty"), 1, 'min="1"')}
        <div class="out"><div class="ln"><span>${esc(t("t3_vol"))}</span><b id="w_v">—</b></div><div class="ln"><span>${esc(t("t3_one"))}</span><b id="w_o">—</b></div><small style="margin-top:16px">${esc(t("t3_tot"))}</small><strong id="w_t">—</strong></div></div></div>
    </div></section>`;
  }

  function pNotlar() {
    return pagehead(t("nt_h1"), t("nt_sub"), t("nt_lead")) + `<section class="sec" style="padding-top:36px"><div class="wrap">${D.notlar.length ? `<div class="nots">${D.notlar.map(n => `<article class="glass" id="${esc(n.kod)}"><div class="tg"><span class="tag">${esc(L(n.konu))}</span></div><h3>${esc(L(n.baslik))}</h3><p>${esc(L(n.ozet))}</p><div class="dt">${esc(n.tarih)}</div></article>`).join("")}</div>` : `<div class="empty">${esc(t("nt_empty"))}</div>`}</div></section>` + band();
  }
  function pProjeler() {
    return pagehead(t("pj_h1"), t("pj_sub"), t("pj_lead")) + `<section class="sec" style="padding-top:36px"><div class="wrap">${D.projeler.length ? D.projeler.map(p => `<article class="proj glass" id="${esc(p.kod)}"><div class="img">${p.gorsel ? `<img src="${esc(p.gorsel)}" alt="${esc(L(p.baslik))}" loading="lazy">` : esc(p.kod)}</div>
      <div><span class="tag">${esc(p.kod)}</span><h3>${esc(L(p.baslik))}</h3><p>${esc(L(p.acik))}</p><dl>${[[t("pj_size"), p.gabari], [t("pj_parts"), p.parca], [t("pj_mat"), p.malzeme], [t("pj_sw"), p.yazilim]].filter(r => r[1]).map(r => `<div><dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd></div>`).join("")}</dl></div></article>`).join("") : `<div class="empty">${esc(t("pj_empty"))}</div>`}</div></section>` + band();
  }
  function pHakkimizda() {
    const ekip = IC("ekip"), alan = IC("alan"), sayi = IC("sayi");
    return pagehead(t("ab_h1"), g("ekip"), "") +
      `<section class="sec" style="padding-top:36px"><div class="wrap"><div class="about">${[1, 2, 3].map(i => g("hakkimizda_" + i)).filter(Boolean).map(x => `<p>${esc(x)}</p>`).join("")}</div>
        ${sayi.length ? `<div class="stat-row">${sayi.map(x => `<div class="stat glass"><b>${esc(L(x.deger))}</b><span>${esc(L(x.baslik))}</span></div>`).join("")}</div>` : ""}</div></section>` +
      (ekip.length ? `<section class="sec"><div class="wrap">${sech(t("ab_team_k"), t("ab_team_h"))}<div class="team">${ekip.map(x => `<article class="glass"><b>${esc(L(x.baslik))}</b><span>${esc(L(x.acik))}</span></article>`).join("")}</div></div></section>` : "") +
      (alan.length ? `<section class="sec"><div class="wrap">${sech(t("ab_areas_h"), "")}<ul class="chips">${alan.map(x => `<li>${esc(L(x.baslik))}</li>`).join("")}</ul></div></section>` : "") +
      (D.sss.some(x => x.grup === "Genel") ? `<section class="sec" id="sss"><div class="wrap split">${sech(t("faq_k"), t("faq_gen_h"))}${faq("Genel")}</div></section>` : "") + band();
  }
  function pIletisim() {
    const ig = safeUrl(g("instagram")), li = safeUrl(g("linkedin"));
    const rows = [[t("c_wa"), g("telefon"), wa()], [t("c_tel"), g("telefon"), "tel:+" + digits()], [t("c_mail"), g("eposta"), "mailto:" + g("eposta")]];
    if (ig) rows.push(["Instagram", ig.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@").replace(/\/$/, ""), ig]);
    if (li) rows.push(["LinkedIn", "LinkedIn", li]);
    return pagehead(t("ct_h1"), t("ct_sub"), t("ct_lead")) + `<section class="sec" style="padding-top:36px"><div class="wrap contact"><div class="channels glass">${rows.map(r => `<a href="${esc(r[2])}" ${r[2].startsWith("http") ? 'target="_blank" rel="noopener"' : ""}><span>${esc(r[0])}</span><b>${esc(r[1])}</b></a>`).join("")}<div><span>${esc(t("c_reg"))}</span><b>${esc(g("bolge"))}</b></div></div>
      <form class="formbox glass" id="form" novalidate><div class="fg"><div class="fld"><label for="f_n">${esc(t("f_name"))}</label><input id="f_n" name="name" type="text" autocomplete="name" required></div><div class="fld"><label for="f_c">${esc(t("f_contact"))}</label><input id="f_c" name="contact" type="text" autocomplete="email" required></div></div>
      <div class="fld"><label for="f_s">${esc(t("f_service"))}</label><select id="f_s" name="service">${svcs.map(s => `<option value="${esc(s.kod)}">${esc(L(s.ad))}</option>`).join("")}<option value="">${esc(t("f_other"))}</option></select></div>
      <div class="fld"><label for="f_m">${esc(t("f_msg"))}</label><textarea id="f_m" name="message" placeholder="${esc(t("f_ph"))}" required></textarea></div>
      <input class="hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn btn-primary" type="submit">${esc(t("f_send"))}</button><p class="status" id="f_st" role="status"></p><p class="hint-s">${esc(t("f_hint"))}</p></form></div></section>`;
  }

  /* ---------- Etkileşimler ---------- */
  function meshBg() {
    const cv = $("#mesh"), ctx = cv.getContext("2d"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, nodes = []; const LINK = 150;
    function size() { const dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = Array.from({ length: Math.min(80, Math.round(w * h / 20000)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 })); }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const a of nodes) if (!reduce) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1; }
      for (let i = 0; i < nodes.length; i++) { const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) { const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) { ctx.strokeStyle = "rgba(160,185,215," + ((1 - d / LINK) * .32) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); } }
        ctx.fillStyle = "rgba(210,220,235,.55)"; ctx.fillRect(a.x - 1, a.y - 1, 2, 2); }
      if (!reduce) requestAnimationFrame(frame);
    }
    size(); frame(); let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { size(); if (reduce) frame(); }, 200); });
  }
  function bindCommon() {
    $$("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
    const tg = $("[data-lang-toggle]"); if (tg) tg.addEventListener("click", e => { e.preventDefault(); setLang(lang === "tr" ? "en" : "tr"); });
    const bg = $(".burger"), mn = $("#menu");
    if (bg) bg.addEventListener("click", () => { const o = mn.classList.toggle("open"); bg.setAttribute("aria-expanded", String(o)); });
    $$("tr.row[data-href]").forEach(r => r.addEventListener("click", () => { location.href = r.dataset.href; }));
    $$("[data-svc]").forEach(a => a.addEventListener("click", () => { try { sessionStorage.setItem("meshcad-svc", a.dataset.svc); } catch (e) { /* yoksay */ } }));
  }
  function bindExplorer() {
    const tabs = $$(".tabs button"); if (!tabs.length) return;
    const pick = k => { const ok = tabs.some(b => b.dataset.k === k); if (!ok) k = tabs[0].dataset.k; tabs.forEach(b => b.setAttribute("aria-selected", String(b.dataset.k === k))); $$(".pane").forEach(p => { p.hidden = p.id !== "p-" + k; }); return k; };
    tabs.forEach(b => b.addEventListener("click", () => { pick(b.dataset.k); history.replaceState(null, "", "#" + b.dataset.k); }));
    pick(decodeURIComponent(location.hash.slice(1)));
  }
  function bindTiers() {
    const box = $("#tierbox"); if (!box) return; const chips = $$(".chips button[data-k]");
    const show = k => { const s = svcs.find(x => x.kod === k) || svcs.find(x => tiersOf(x.kod).length); chips.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.k === s.kod)));
      box.innerHTML = `<h3>${esc(L(s.ad))}</h3><p>${esc(L(s.not))}</p>${tierTable(s)}<p class="note">${esc(t("th_unit"))}: ${esc(L(s.birim))}</p>`; };
    chips.forEach(b => b.addEventListener("click", () => show(b.dataset.k))); show(decodeURIComponent(location.hash.slice(1)));
  }
  function volRatio(i) { const h = D.hacim.find(x => i >= x.bas && i <= x.bit); return h ? h.oran : 1; }
  function bindTools() {
    const tabs = $$(".ttabs button"); if (!tabs.length) return;
    const pick = k => { if (!["fiyat", "sac", "agirlik"].includes(k)) k = "fiyat"; tabs.forEach(b => b.setAttribute("aria-selected", String(b.dataset.tool === k))); ["fiyat", "sac", "agirlik"].forEach(x => { $("#tool-" + x).hidden = x !== k; }); };
    tabs.forEach(b => b.addEventListener("click", () => { pick(b.dataset.tool); history.replaceState(null, "", "#" + b.dataset.tool); })); pick(location.hash.slice(1));
    const cs = $("#c_s");
    if (cs) {
      const ct = $("#c_t"), cq = $("#c_q"), cd = $("#c_d"), out = $("#c_out"), lines = $("#c_lines"); let last = null;
      try { const s = sessionStorage.getItem("meshcad-svc"); if (s && svcs.some(x => x.kod === s && tiersOf(s).length)) cs.value = s; } catch (e) { /* yoksay */ }
      const fillTier = () => { ct.innerHTML = tiersOf(cs.value).map((x, i) => `<option value="${i}">${esc(L(x.kademe))}</option>`).join(""); };
      const run = () => {
        const tier = tiersOf(cs.value)[+ct.value || 0]; if (!tier) return;
        const q = Math.max(1, Math.min(500, parseInt(cq.value, 10) || 1)), ek = cd ? (D.teslim[+cd.value] || { oran: 0 }).oran : 0; let a = 0, b = 0;
        for (let i = 1; i <= q; i++) { a += tier.min * volRatio(i); b += tier.max * volRatio(i); }
        a = Math.round(a * (1 + ek) / 50) * 50; b = Math.round(b * (1 + ek) / 50) * 50; out.textContent = range(a, b);
        lines.innerHTML = `<div class="ln"><span>${esc(t("t1_unit"))}</span><b>${range(tier.min, tier.max)}</b></div>`;
        last = { s: svcs.find(s => s.kod === cs.value), tier, q, a, b, d: cd ? L(D.teslim[+cd.value].ad) : "" };
      };
      fillTier(); run(); cs.addEventListener("change", () => { fillTier(); run(); }); [ct, cq, cd].forEach(e => e && e.addEventListener("input", run));
      $("#c_go").addEventListener("click", () => { if (!last) return;
        try { sessionStorage.setItem("meshcad-msg", `${t("est")}: ${L(last.s.ad)} · ${L(last.tier.kademe)} · ${last.q} · ${last.d} · ${range(last.a, last.b)}`); sessionStorage.setItem("meshcad-svc", last.s.kod); } catch (e) { /* yoksay */ }
        location.href = "iletisim.html#form"; });
    }
    const v = id => parseFloat(($("#" + id).value || "0").toString().replace(",", ".")) || 0;
    const bend = () => { const T_ = v("b_T"), R = v("b_R"), A = v("b_A"), K = v("b_K"), a = v("b_a"), b = v("b_b"), rad = A * Math.PI / 180;
      const ba = rad * (R + K * T_), os = Math.tan(rad / 2) * (R + T_), bd = 2 * os - ba;
      $("#b_ba").textContent = dec(ba, 3) + " mm"; $("#b_os").textContent = dec(os, 3) + " mm"; $("#b_bd").textContent = dec(bd, 3) + " mm"; $("#b_fl").textContent = dec(a + b - bd, 2) + " mm"; };
    ["b_T", "b_R", "b_A", "b_K", "b_a", "b_b"].forEach(id => $("#" + id).addEventListener("input", bend)); bend();
    const wf = $("#w_f"), ws = $("#w_s");
    const inp = (id, l, val) => `<div class="fld"><label for="${id}">${esc(t(l))}</label><input id="${id}" type="number" inputmode="decimal" step="any" min="0" value="${val}"></div>`;
    const weigh = () => { const g_ = id => (($("#" + id) || {}).value || "0").toString().replace(",", ".") * 1 || 0, rho = parseFloat($("#w_m").value), q = Math.max(1, parseInt($("#w_q").value, 10) || 1); let vmm = 0;
      if (ws.value === "plate") vmm = g_("w_L") * g_("w_W") * g_("w_T"); else if (ws.value === "round") vmm = Math.PI * Math.pow(g_("w_D") / 2, 2) * g_("w_L");
      else { const od = g_("w_D"), id = Math.max(0, od - 2 * g_("w_t")); vmm = Math.PI / 4 * (od * od - id * id) * g_("w_L"); }
      const cm3 = vmm / 1000, kg = cm3 * rho / 1000; $("#w_v").textContent = dec(cm3, 1) + " cm³"; $("#w_o").textContent = dec(kg, 3) + " kg"; $("#w_t").textContent = dec(kg * q, 2) + " kg"; };
    const shape = () => { wf.innerHTML = ws.value === "plate" ? inp("w_L", "L", 1000) + inp("w_W", "W", 500) + inp("w_T", "Th", 3) : ws.value === "round" ? inp("w_D", "Dia", 20) + inp("w_L", "L", 1000) : inp("w_D", "OD", 40) + inp("w_t", "wall", 2) + inp("w_L", "L", 1000);
      $$("input", wf).forEach(e => e.addEventListener("input", weigh)); weigh(); };
    ws.addEventListener("change", shape); $("#w_m").addEventListener("input", weigh); $("#w_q").addEventListener("input", weigh); shape();
  }
  function bindForm() {
    const f = $("#form"); if (!f) return;
    try { const m = sessionStorage.getItem("meshcad-msg"), s = sessionStorage.getItem("meshcad-svc"); if (s && [...f.elements.service.options].some(o => o.value === s)) f.elements.service.value = s; if (m) f.elements.message.value = m; } catch (e) { /* yoksay */ }
    f.addEventListener("submit", async e => {
      e.preventDefault(); const st = $("#f_st"), val = n => f.elements[n].value.trim(); st.className = "status";
      if (f.elements._gotcha.value) return;
      if (!val("name") || !val("contact") || !val("message")) { st.textContent = t("f_req"); st.classList.add("err"); return; }
      const svc = f.elements.service.selectedOptions[0].textContent, ep = safeUrl(g("form_adresi"));
      if (ep) { st.textContent = t("f_sending");
        try { const r = await fetch(ep, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ name: val("name"), contact: val("contact"), service: svc, message: val("message"), _subject: g("firma_adi") + " – " + t("mailsub") }) });
          if (!r.ok) throw new Error(r.status); st.textContent = t("f_ok"); st.classList.add("ok"); f.reset(); try { sessionStorage.removeItem("meshcad-msg"); } catch (x) { /* yoksay */ } }
        catch (err) { st.textContent = t("f_err"); st.classList.add("err"); }
      } else { const body = `${t("f_name")}: ${val("name")}\n${t("f_contact")}: ${val("contact")}\n${t("f_service")}: ${svc}\n\n${val("message")}`;
        location.href = `mailto:${g("eposta")}?subject=${encodeURIComponent(g("firma_adi") + " – " + t("mailsub") + " – " + val("name"))}&body=${encodeURIComponent(body)}`; st.textContent = t("f_mail"); st.classList.add("ok"); }
    });
  }

  const RENDER = { index: pIndex, hizmetler: pHizmetler, fiyatlar: pFiyatlar, araclar: pAraclar, notlar: pNotlar, projeler: pProjeler, hakkimizda: pHakkimizda, iletisim: pIletisim };
  const TITLE = { hizmetler: "nav_hizmetler", fiyatlar: "nav_fiyatlar", araclar: "nav_araclar", notlar: "nav_notlar", projeler: "nav_projeler", hakkimizda: "nav_hakkimizda", iletisim: "nav_iletisim" };
  function render() {
    document.documentElement.lang = lang;
    document.body.insertAdjacentHTML("afterbegin", '<div class="bg" aria-hidden="true"><div class="bg-grid"></div><canvas id="mesh"></canvas><div class="bg-vig"></div></div>');
    $("#hdr").innerHTML = header(); $("#app").innerHTML = (RENDER[page] || pIndex)(); $("#ftr").innerHTML = footer();
    document.title = page === "index" ? (g("seo_baslik") || g("firma_adi")) : t(TITLE[page]) + " | " + g("firma_adi");
    const md = $('meta[name="description"]'); if (md && g("seo_aciklama")) md.setAttribute("content", g("seo_aciklama"));
    meshBg(); bindCommon(); bindExplorer(); bindTiers(); bindTools(); bindForm();
    if (location.hash && !["hizmetler", "fiyatlar", "araclar"].includes(page)) { const el = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el) setTimeout(() => el.scrollIntoView(), 30); }
  }
  function setLang(l) { lang = l; try { localStorage.setItem("meshcad-lang", l); } catch (e) { /* yoksay */ } location.reload(); }
  render();
})();
