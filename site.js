/* MeshCAD Engineering — site.js (v4)
   Tüm içerik data.js içindeki window.SITE verisinden çizilir. */
(function () {
  "use strict";
  const D = window.SITE || { genel: {}, hizmetler: [], girdiler: [], fiyatlar: [], teslim: [], hacim: [], ek: [], sss: [], projeler: [], notlar: [], icerik: {} };
  const page = document.body.dataset.page || "index";
  let lang = "tr";
  try { lang = localStorage.getItem("meshcad-lang") || ((navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en"); } catch (e) {}

  /* Fiyat yapılandırıcı durumu */
  const Q = { svc: "IR-01", inp: "cad2d", tierIdx: 0, qty: 1, delivIdx: 0, nda: true, fmtPack: false, report: false, extraRev: false };
  let bendMode = "L";

  /* 23 Endüstriyel Çelik ve Metal Malzeme (g/cm3) */
  const MAT_GROUPS = [
    {
      g: { tr: "Yapı ve Genel Çelikler", en: "Structural & Mild Steels" },
      items: [
        { id: "st35", rho: 7.85, name: { tr: "St35 (E235 / S235) — 7.85 g/cm³", en: "St35 (E235 / S235) — 7.85 g/cm³" } },
        { id: "st37", rho: 7.85, name: { tr: "St37 (S235JR) Yapı Çeliği — 7.85 g/cm³", en: "St37 (S235JR) Structural Steel — 7.85 g/cm³" } },
        { id: "st44", rho: 7.85, name: { tr: "St44 (S275JR) Yapı Çeliği — 7.85 g/cm³", en: "St44 (S275JR) Structural Steel — 7.85 g/cm³" } },
        { id: "st52", rho: 7.85, name: { tr: "St52 (S355JR) Yüksek Mukavemet — 7.85 g/cm³", en: "St52 (S355JR) High-Strength — 7.85 g/cm³" } },
        { id: "dkp", rho: 7.85, name: { tr: "DKP / HRP Sac (DC01 / DD11) — 7.85 g/cm³", en: "CR / HR Sheet (DC01 / DD11) — 7.85 g/cm³" } }
      ]
    },
    {
      g: { tr: "İmalat, Islah ve Aşınma Çelikleri", en: "Machining, Alloy & Wear Steels" },
      items: [
        { id: "c45", rho: 7.85, name: { tr: "C45 (1045) İmalat Çeliği — 7.85 g/cm³", en: "C45 (1045) Carbon Steel — 7.85 g/cm³" } },
        { id: "4140", rho: 7.85, name: { tr: "4140 (42CrMo4) Islah Çeliği — 7.85 g/cm³", en: "4140 (42CrMo4) Alloy Steel — 7.85 g/cm³" } },
        { id: "8620", rho: 7.85, name: { tr: "8620 (21NiCrMo2) Sementasyon — 7.85 g/cm³", en: "8620 Case-Hardening Steel — 7.85 g/cm³" } },
        { id: "hardox", rho: 7.85, name: { tr: "Hardox 450 Aşınma Plakası — 7.85 g/cm³", en: "Hardox 450 Wear Plate — 7.85 g/cm³" } },
        { id: "s700", rho: 7.85, name: { tr: "S700MC Yüksek Mukavemet Sac — 7.85 g/cm³", en: "S700MC High-Yield Sheet — 7.85 g/cm³" } }
      ]
    },
    {
      g: { tr: "Paslanmaz Çelikler", en: "Stainless Steels" },
      items: [
        { id: "304", rho: 7.93, name: { tr: "AISI 304 (1.4301) Paslanmaz — 7.93 g/cm³", en: "AISI 304 (1.4301) Stainless — 7.93 g/cm³" } },
        { id: "316l", rho: 8.00, name: { tr: "AISI 316 / 316L (1.4404) — 8.00 g/cm³", en: "AISI 316 / 316L (1.4404) — 8.00 g/cm³" } },
        { id: "430", rho: 7.75, name: { tr: "AISI 430 (1.4016) Ferritik — 7.75 g/cm³", en: "AISI 430 (1.4016) Ferritic — 7.75 g/cm³" } },
        { id: "310s", rho: 7.98, name: { tr: "AISI 310S Isıya Dayanıklı — 7.98 g/cm³", en: "AISI 310S Heat-Resistant — 7.98 g/cm³" } }
      ]
    },
    {
      g: { tr: "Demir Dışı ve Mühendislik Malzemeleri", en: "Non-Ferrous & Engineering Materials" },
      items: [
        { id: "al6061", rho: 2.70, name: { tr: "Alüminyum 6061 / 6082 — 2.70 g/cm³", en: "Aluminium 6061 / 6082 — 2.70 g/cm³" } },
        { id: "al5083", rho: 2.66, name: { tr: "Alüminyum 5083 / 5754 — 2.66 g/cm³", en: "Aluminium 5083 / 5754 — 2.66 g/cm³" } },
        { id: "al7075", rho: 2.81, name: { tr: "Alüminyum 7075 — 2.81 g/cm³", en: "Aluminium 7075 — 2.81 g/cm³" } },
        { id: "cu", rho: 8.96, name: { tr: "Bakır (Cu-ETP) — 8.96 g/cm³", en: "Copper (Cu-ETP) — 8.96 g/cm³" } },
        { id: "brass", rho: 8.47, name: { tr: "Pirinç (Ms58 / CuZn39Pb3) — 8.47 g/cm³", en: "Brass (Ms58 / CuZn39Pb3) — 8.47 g/cm³" } },
        { id: "bronze", rho: 8.80, name: { tr: "Bronz (CuSn8) — 8.80 g/cm³", en: "Bronze (CuSn8) — 8.80 g/cm³" } },
        { id: "ti", rho: 4.43, name: { tr: "Titanyum Grade 5 (Ti6Al4V) — 4.43 g/cm³", en: "Titanium Grade 5 — 4.43 g/cm³" } },
        { id: "pa6", rho: 1.15, name: { tr: "Polyamid (PA6) — 1.15 g/cm³", en: "Polyamide (PA6) — 1.15 g/cm³" } },
        { id: "pom", rho: 1.41, name: { tr: "Delrin / Asetal (POM) — 1.41 g/cm³", en: "Delrin / Acetal (POM) — 1.41 g/cm³" } }
      ]
    }
  ];

  /* Sac Büküm Malzeme Önayarı (K-faktörü ve Çekme Dayanımı Rm MPa) */
  const BEND_MATS = [
    { id: "st37", k: 0.40, rm: 400, name: { tr: "St37 / DKP Sac (S235JR) · K=0.40 · Rm=400 MPa", en: "St37 / Mild Steel (S235JR) · K=0.40 · Rm=400 MPa" } },
    { id: "st52", k: 0.42, rm: 520, name: { tr: "St52 (S355JR) · K=0.42 · Rm=520 MPa", en: "St52 (S355JR) · K=0.42 · Rm=520 MPa" } },
    { id: "304", k: 0.44, rm: 600, name: { tr: "Paslanmaz AISI 304 · K=0.44 · Rm=600 MPa", en: "Stainless AISI 304 · K=0.44 · Rm=600 MPa" } },
    { id: "316l", k: 0.45, rm: 580, name: { tr: "Paslanmaz AISI 316L · K=0.45 · Rm=580 MPa", en: "Stainless AISI 316L · K=0.45 · Rm=580 MPa" } },
    { id: "al", k: 0.35, rm: 240, name: { tr: "Alüminyum 5754 / 6061 · K=0.35 · Rm=240 MPa", en: "Aluminium 5754 / 6061 · K=0.35 · Rm=240 MPa" } },
    { id: "hardox", k: 0.46, rm: 1400, name: { tr: "Hardox 450 · K=0.46 · Rm=1400 MPa", en: "Hardox 450 · K=0.46 · Rm=1400 MPa" } },
    { id: "cu", k: 0.41, rm: 250, name: { tr: "Bakır / Pirinç · K=0.41 · Rm=250 MPa", en: "Copper / Brass · K=0.41 · Rm=250 MPa" } }
  ];

  const T = {
    tr: {
      nav_hizmetler: "Hizmetler", nav_projeler: "Projeler", nav_fiyatlar: "Fiyat Hesapla", nav_araclar: "Hesaplayıcılar", nav_notlar: "Atölye notları", nav_hakkimizda: "Ekibimiz", nav_iletisim: "İletişim",
      wa_msg: "Merhaba, MeshCAD ile bir proje hakkında görüşmek istiyorum.", wa: "WhatsApp'tan yaz", see_svc: "Hizmetleri gör",
      bp_cap1: "Sac parça · açınım", bp_cap2: "Ölçüler mm", areas_t: "Çalıştığımız alanlar",
      sv_k: "Hizmetler", sv_h: "Atölyeye giden her dosya burada hazırlanır.", sv_p: "Her hizmetin kapsamı ve başlangıç fiyatı şeffaftır. Detayları görmek için bir hizmet seçin.",
      dfm_k: "Kalite Güvencesi", dfm_h: "6 Noktalı Üretilebilirlik (DFM) Denetimi", dfm_p: "Teslim edilen her dosya atölyede sürpriz çıkmaması için ikinci bir mühendis tarafından şu altı başlıkta kontrol edilir:",
      why_k: "Neden MeshCAD", why_h: "Çizimi değil, üretimi düşünürüz.", why_p: "Doğru görünen bir çizim yetmez; atölyede kesilip bükülüp kaynaklanabilmesi gerekir.",
      flow_k: "Çalışma biçimi", flow_h: "Projeniz nasıl ilerler?", flow_p: "Beş adım. Her adımda ne olacağı ve ne kadar süreceği baştan belli.",
      pr_k: "Şeffaf Fiyatlandırma", pr_h: "Görüşme öncesinde işinize göre tahmini fiyatları görüntüleyin", pr_p: "Hizmetinizi, göndereceğiniz dosya türünü, adedi ve teslim hızını seçerek projenizin tahmini bütçesini saniyeler içinde hesaplayın.", pr_b1: "Ayrıntılı Fiyat Hesapla", pr_b2: "Mühendislik Hesaplayıcıları",
      cta_h: "Elinizdeki verileri gönderiniz.", cta_p: "Fotoğraf, eskiz, eski çizim, 3D model veya numune ölçüleri... Projenizi inceleyip {t} içinde kapsam, süre ve net yazılı teklif ile dönüş yapalım.", cta_b: "Teklif iste",
      sv_h1: "Hizmetler", sv_sub: "Çizimden analize, atölyeye giden her dosya", sv_lead: "Bir hizmeti seçin; kapsamını, kademelerini ve teslimat detaylarını yanında görün.",
      th_tier: "Kademe", th_scope: "Kapsam", th_std: "Standart", th_pri: "Öncelikli", sv_from: "başlangıç", get_quote: "Teklif iste", calc_this: "Fiyat hesapla",
      files_k: "Teslimat", files_h: "Her projede teslim edilen dosyalar", files_p: "Atölyeye, imalatçıya ve arşive uygun formatlar tek pakette gelir.",
      no_k: "Kapsam dışı", no_h: "Kapsamımızın dışında kalanlar", no_p: "Her işi alıp sonradan sorun çıkarmak yerine, yapmadığımız işleri baştan söylüyoruz.",
      pr_h1: "Ayrıntılı Fiyat Hesaplayıcı", pr_sub: "Görüşme öncesinde işinize göre tahmini fiyatları görüntüleyin", pr_lead: "Projenizin hizmet türünü, bize göndereceğiniz veri formatını ve teslim tercihlerinizi seçin; tahmini tutar anında hesaplansın.",
      st1: "Hizmet seçin", st2: "Bize ne göndereceksiniz?", st2_sub: "Gönderdiğiniz verinin türü çalışma süresini ve tahmini fiyatı doğrudan etkiler.",
      st2_note: "Seçtiğiniz hizmet 3D model üretimini kapsadığı için hazır 3D CAD modeli girdi olarak seçilemez.",
      st3: "Karmaşıklık kademesi, adet ve teslim hızı", st4: "Ek seçenekler ve güvenceler",
      qty_lbl: "Parça / Pafta / Proje Adedi", qty_hint: "11 ve üzeri adetlerde kademeli toplu iş indirimi otomatik uygulanır.",
      deliv_lbl: "Teslim hızı",
      ad_nda: "Gizlilik Sözleşmesi (NDA)", ad_nda_s: "Verileriniz üçüncü kişilerle paylaşılmaz; yazılı ön sözleşme imzalanır.",
      ad_dfm: "Çift Göz Üretilebilirlik (DFM) Kontrolü", ad_dfm_s: "Teslim öncesinde ikinci bir mühendis tarafından imalat uygunluğu denetlenir.",
      ad_fmt: "Ek Dosya Format Paketi (DWG + DXF + STL)", ad_fmt_s: "Standart STEP/SLDPRT/PDF paketine ek olarak tüm dönüşümler hazırlanır.",
      ad_rep: "Teknik Rapor / Mühendislik Görüş Yazısı", ad_rep_s: "İmalat notları, malzeme önerisi ve değerlendirme dokümanı.",
      ad_rev: "Ek Revizyon Paketi (+2 Revizyon Turu)", ad_rev_s: "Standart kapsam içi düzeltmelere ek iki ilave revizyon hakkı.",
      free: "Ücretsiz / Dahil",
      sum_h: "Tahmini Proje Özeti", sum_svc: "Hizmet", sum_inp: "Gönderilecek veri", sum_tier: "Kademe", sum_qty: "Adet", sum_vol: "Toplu iş avantajı", sum_deliv: "Teslim hızı", sum_add: "Ek seçenekler",
      sum_out: "Tahmini Toplam (KDV hariç)", sum_btn1: "Bu özeti teklif formuna aktar", sum_btn2: "WhatsApp ile özeti gönder",
      sum_t1: "8–24 saat içinde yazılı, sabit fiyatlı teklif", sum_t2: "Gizlilik sözleşmesi (NDA) talep üzerine ücretsiz", sum_t3: "Kaynak CAD modelleri dahil eksiksiz teslimat",
      faq_k: "Sorular", faq_price_h: "Fiyatlandırma hakkında merak edilenler", faq_gen_h: "Sık sorulan sorular",
      tl_h1: "Mühendislik Hesaplayıcıları", tl_sub: "Sac büküm, abkant tonajı ve malzeme ağırlık hesapları", tl_lead: "Atölye ve tasarım sürecinde kullandığımız profesyonel mühendislik hesaplayıcıları. Üyelik yok, ücretsiz.",
      tab2: "Sac Büküm & Abkant Hesabı", tab3: "Ağırlık & Malzeme Hesabı",
      t2_p: "DIN 6935 / standart K-faktörü prensibine göre büküm payı (BA), dış geri çekilme (OSSB), büküm düşümü (BD), açınım boyu ve gerekli abkant tonajını hesaplar.",
      m_L: "L Büküm (1 Büküm)", m_U: "U / Z Kanal (2 Büküm)", m_N: "Çoklu Büküm (N)",
      t2_mat: "Sac malzemesi (otomatik K ve Rm)", t2_T: "Sac kalınlığı T (mm)", t2_R: "İç yarıçap R (mm)", t2_A: "Büküm açısı (°)", t2_K: "K-faktörü",
      t2_len: "Büküm boyu L (mm)", t2_v: "V-Kalıp açıklığı V (mm)", t2_n: "Büküm adedi (N)",
      t2_a: "Dış ölçü A (mm)", t2_b: "Dış ölçü B (mm)", t2_c: "Dış ölçü C (mm)", t2_sum: "Dış kenarlar toplamı (mm)",
      t2_ba: "Büküm payı (BA)", t2_ossb: "Dış geri çekilme (OSSB)", t2_bd: "Büküm düşümü (BD)", t2_flat: "Açınım boyu",
      t2_ton: "Gerekli Abkant Tonajı", t2_vrec: "Önerilen V-Kalıp", t2_minf: "Minimum Flanş Boyu",
      t2_warn: "Uyarı: Girilen dış ölçülerden biri minimum flanş boyundan ({min} mm) kısa! Abkant V-kalıbına oturmayabilir.",
      t2_hint: "Kesin K-faktörü atölyenizin abkant takımı ve sac hadde yönüne göre değişebilir; seri üretim öncesi deneme bükümü önerilir.",
      t3_p: "En çok kullanılan St35, St37, St44, St52, C45, 4140, Hardox, 304/316L paslanmaz ve alüminyum türleri için kesit, hacim, boya alanı ve ağırlık hesabı.",
      t3_shape: "Profil / Şekil", t3_mat: "Malzeme / Çelik Türü", t3_qty: "Adet",
      sh_plate: "Levha / Sac", sh_round: "Yuvarlak Dolu Mil", sh_tube: "Dairesel Boru", sh_box: "Kutu Profil (RHS / SHS)", sh_flat: "Lama / Dikdörtgen Dolu", sh_hex: "Altıköşe Dolu", sh_angle: "Eşit Kenar Köşebent (L)",
      L: "Uzunluk L (mm)", W: "Genişlik W (mm)", Th: "Kalınlık T (mm)", Dia: "Çap Ø (mm)", OD: "Dış Çap Ø (mm)", wall: "Et Kalınlığı t (mm)",
      A_side: "Kenar A (mm)", B_side: "Kenar B (mm)", hex_s: "Anahtar Ağzı s (mm)",
      t3_area: "Kesit Alanı", t3_kgm: "Birim Ağırlık", t3_vol: "Hacim (1 adet)", t3_surf: "Dış Yüzey / Boya Alanı", t3_one: "Tek Parça Ağırlığı", t3_tot: "Toplam Ağırlık",
      nt_h1: "Atölye notları", nt_sub: "Atölyede işe yarayan kısa mühendislik notları", nt_lead: "Tolerans, büküm ve kaynak üzerine kısa mühendislik notları.", nt_empty: "Notlar yakında yayınlanacak.",
      pj_h1: "Projeler", pj_sub: "Tamamlanan çalışmalar", pj_lead: "Ekibimizin hazırladığı çizim ve tasarım projelerinden seçmeler.", pj_empty: "Projeler yakında yayınlanacak.",
      ab_h1: "Ekibimiz", ab_team_k: "Ekip", ab_team_h: "Çizimin arkasındaki ekip", ab_areas_h: "Çalıştığımız alanlar",
      ct_h1: "İletişim", ct_sub: "Elinizdeki verileri gönderiniz.", ct_lead: "Fotoğraf, eskiz, 2D/3D çizim ya da numune ölçülerinizi paylaşın; 8–24 saat içinde yazılı ve net teklif ile dönelim.",
      c_wa: "WhatsApp", c_tel: "Telefon", c_mail: "E-posta", c_reg: "Bölge", copy: "Kopyala", copied: "Kopyalandı",
      guide_h: "Hızlı teklif için ne göndermelisiniz?",
      g1: "Elinizdeki en güncel dosya (STEP, DWG, PDF veya ölçülü fotoğraf)",
      g2: "Varsa malzeme türü, sac kalınlığı ve yaklaşık adet bilgisi",
      g3: "İstenen teslim tarihi ve varsa gizlilik sözleşmesi (NDA) talebi",
      f_name: "Ad soyad", f_contact: "E-posta veya telefon", f_service: "İhtiyacınız olan hizmet", f_input: "Bize göndereceğiniz veri türü",
      f_msg: "Proje detayları", f_ph: "Ne üretilecek? Malzeme, adet, istenen teslim süresi...", f_nda: "Projeye başlamadan önce ücretsiz gizlilik sözleşmesi (NDA) talep ediyorum.",
      f_send: "E-posta ile teklif iste", f_send_wa: "WhatsApp ile gönder", f_other: "Diğer / emin değilim",
      f_hint: "Büyük CAD dosyalarınızı e-posta veya WhatsApp mesajına ekleyerek iletebilirsiniz.",
      f_req: "Lütfen ad soyad, iletişim bilgisi ve proje detayları alanlarını doldurunuz.",
      f_sending: "Gönderiliyor...", f_ok: "Mesajınız alındı. En geç 24 saat içinde dönüş yapacağız.", f_err: "Gönderilemedi. Aşağıdaki e-posta veya WhatsApp seçeneklerini kullanabilirsiniz.",
      mail_ready: "Teklif talebiniz hazırlandı. Bilgisayarınızda varsayılan e-posta uygulaması açılmadıysa aşağıdaki seçeneklerden tek tıkla gönderebilirsiniz:",
      m_gmail: "Gmail (Web) ile Gönder", m_outlook: "Outlook (Web) ile Gönder", m_app: "E-posta Uygulamasını Aç", m_copy: "Teklif Metnini Kopyala",
      ft_serv: "Hizmetler", ft_pages: "Sayfalar", ft_rights: "Tüm hakları saklıdır.", other_lang: "English", est: "Fiyat Hesaplayıcı Özeti", mailsub: "Teklif Talebi"
    },
    en: {
      nav_hizmetler: "Services", nav_projeler: "Projects", nav_fiyatlar: "Price Calculator", nav_araclar: "Calculators", nav_notlar: "Workshop notes", nav_hakkimizda: "Our team", nav_iletisim: "Contact",
      wa_msg: "Hello, I would like to discuss a project with MeshCAD.", wa: "Message on WhatsApp", see_svc: "See services",
      bp_cap1: "Sheet part · flat pattern", bp_cap2: "Dimensions in mm", areas_t: "Fields we work in",
      sv_k: "Services", sv_h: "Every file that goes to the workshop is prepared here.", sv_p: "Scope and starting price are transparent for every service. Pick a service to inspect details.",
      dfm_k: "Quality Assurance", dfm_h: "6-Point Manufacturability (DFM) Review", dfm_p: "Before delivery, a second engineer reviews every file against six shop-floor checkpoints:",
      why_k: "Why MeshCAD", why_h: "We think about manufacturing, not just the drawing.", why_p: "A drawing that looks right is not enough; it must be cut, bent and welded cleanly in the workshop.",
      flow_k: "How we work", flow_h: "How does your project move?", flow_p: "Five clear steps. At every stage you know what happens next and how long it takes.",
      pr_k: "Transparent Pricing", pr_h: "View estimated pricing for your project before a call", pr_p: "Select your service, the file type you will provide, quantity and delivery speed to estimate your budget instantly.", pr_b1: "Open Price Calculator", pr_b2: "Engineering Calculators",
      cta_h: "Please send your available data.", cta_p: "Photos, sketches, old drawings, 3D models or sample dimensions... We review your project and send scope, schedule and a fixed written quote within {t}.", cta_b: "Request a quote",
      sv_h1: "Services", sv_sub: "From drawing to analysis, every file that goes to the workshop", sv_lead: "Select a service to view its scope, complexity tiers and deliverable formats.",
      th_tier: "Tier", th_scope: "Scope", th_std: "Standard", th_pri: "Priority", sv_from: "starting", get_quote: "Request a quote", calc_this: "Calculate price",
      files_k: "Delivery", files_h: "Files delivered with every project", files_p: "Formats for the workshop, manufacturer and your archive arrive in one package.",
      no_k: "Out of scope", no_h: "What falls outside our scope", no_p: "Rather than taking every job and creating issues later, we clarify upfront what we do not do.",
      pr_h1: "Detailed Price Calculator", pr_sub: "View estimated pricing for your project before a call", pr_lead: "Choose your service, the data format you will send and delivery options to see an instant estimate.",
      st1: "Select a service", st2: "What will you send us?", st2_sub: "Your input data format directly affects modelling effort and estimated price.",
      st2_note: "Since this service involves creating a 3D model, a ready 3D CAD file cannot be selected as input.",
      st3: "Complexity tier, quantity & delivery speed", st4: "Additional options & guarantees",
      qty_lbl: "Part / Sheet / Project Quantity", qty_hint: "Tiered volume discounts apply automatically for 11+ items.",
      deliv_lbl: "Delivery speed",
      ad_nda: "Non-Disclosure Agreement (NDA)", ad_nda_s: "Your files are kept strictly confidential; written NDA signed on request.",
      ad_dfm: "Dual-Engineer DFM Check", ad_dfm_s: "Reviewed by a second engineer for shop-floor manufacturability before delivery.",
      ad_fmt: "Extra Format Pack (DWG + DXF + STL)", ad_fmt_s: "Additional CAD conversions alongside standard STEP/SLDPRT/PDF files.",
      ad_rep: "Technical Report / Engineering Note", ad_rep_s: "Written manufacturing notes, material recommendation and assessment.",
      ad_rev: "Extra Revision Pack (+2 Rounds)", ad_rev_s: "Two extra revision rounds beyond standard in-scope corrections.",
      free: "Free / Included",
      sum_h: "Estimated Project Summary", sum_svc: "Service", sum_inp: "Input data", sum_tier: "Tier", sum_qty: "Quantity", sum_vol: "Volume discount", sum_deliv: "Delivery", sum_add: "Add-ons",
      sum_out: "Estimated Total (excl. VAT)", sum_btn1: "Transfer summary to quote form", sum_btn2: "Send summary via WhatsApp",
      sum_t1: "Fixed written quote within 8–24 hours", sum_t2: "Free NDA signed on request", sum_t3: "Complete source CAD files included",
      faq_k: "Questions", faq_price_h: "Pricing questions", faq_gen_h: "Frequently asked questions",
      tl_h1: "Engineering Calculators", tl_sub: "Sheet bending, press brake tonnage & weight tools", tl_lead: "Practical shop-floor engineering calculators we use daily. Free, no sign-up.",
      tab2: "Sheet Bend & Press Brake", tab3: "Weight & Material Calculator",
      t2_p: "Calculates bend allowance (BA), outside setback (OSSB), bend deduction (BD), flat pattern length and required press brake tonnage.",
      m_L: "L Bend (1 Bend)", m_U: "U / Z Channel (2 Bends)", m_N: "Multi-Bend (N)",
      t2_mat: "Sheet material (auto K & Rm)", t2_T: "Thickness T (mm)", t2_R: "Inside radius R (mm)", t2_A: "Bend angle (°)", t2_K: "K-factor",
      t2_len: "Bend length L (mm)", t2_v: "V-Die opening V (mm)", t2_n: "Number of bends (N)",
      t2_a: "Outside A (mm)", t2_b: "Outside B (mm)", t2_c: "Outside C (mm)", t2_sum: "Sum of outer legs (mm)",
      t2_ba: "Bend allowance (BA)", t2_ossb: "Outside setback (OSSB)", t2_bd: "Bend deduction (BD)", t2_flat: "Flat pattern length",
      t2_ton: "Required Press Tonnage", t2_vrec: "Recommended V-Die", t2_minf: "Minimum Flange",
      t2_warn: "Warning: One of the entered flanges is shorter than the minimum flange ({min} mm) and may slip into the V-die.",
      t2_hint: "Verify exact K-factor with a test bend on your press brake tooling prior to batch production.",
      t3_p: "Cross-section area, volume, painting surface area and weight for St35, St37, St44, St52, C45, 4140, Hardox, 304/316L stainless and aluminium grades.",
      t3_shape: "Profile / Shape", t3_mat: "Material / Steel Grade", t3_qty: "Quantity",
      sh_plate: "Plate / Sheet", sh_round: "Round Bar", sh_tube: "Round Tube", sh_box: "Rectangular / Square Tube", sh_flat: "Flat Bar", sh_hex: "Hex Bar", sh_angle: "Equal Angle (L)",
      L: "Length L (mm)", W: "Width W (mm)", Th: "Thickness T (mm)", Dia: "Diameter Ø (mm)", OD: "Outer Dia Ø (mm)", wall: "Wall t (mm)",
      A_side: "Side A (mm)", B_side: "Side B (mm)", hex_s: "Across Flats s (mm)",
      t3_area: "Cross Section", t3_kgm: "Unit Weight", t3_vol: "Volume (1 pc)", t3_surf: "Surface / Paint Area", t3_one: "Single Piece", t3_tot: "Total Weight",
      nt_h1: "Workshop notes", nt_sub: "Short practical engineering notes", nt_lead: "Practical notes on tolerances, bending and welding.", nt_empty: "Notes will be published soon.",
      pj_h1: "Projects", pj_sub: "Completed work", pj_lead: "Selected drawing and engineering projects.", pj_empty: "Projects will be published soon.",
      ab_h1: "Our team", ab_team_k: "Team", ab_team_h: "The team behind the drawings", ab_areas_h: "Fields we work in",
      ct_h1: "Contact", ct_sub: "Please send your available data.", ct_lead: "Share photos, sketches, 2D/3D files or sample measurements for a clear written quote within 8–24 hours.",
      c_wa: "WhatsApp", c_tel: "Phone", c_mail: "E-mail", c_reg: "Region", copy: "Copy", copied: "Copied",
      guide_h: "What should you send for a fast quote?",
      g1: "Your latest file (STEP, DWG, PDF or dimensioned photo)",
      g2: "Material grade, thickness and approximate quantity if known",
      g3: "Desired delivery date and whether you require a free NDA",
      f_name: "Full name", f_contact: "E-mail or phone", f_service: "Service you need", f_input: "Data type you will send",
      f_msg: "Project details", f_ph: "What will be manufactured? Material, quantity, desired delivery...", f_nda: "I request a free Non-Disclosure Agreement (NDA) before starting.",
      f_send: "Request via E-mail", f_send_wa: "Send via WhatsApp", f_other: "Other / not sure",
      f_hint: "You can attach large CAD files directly in your e-mail or WhatsApp message.",
      f_req: "Please fill in your name, contact information and project details.",
      f_sending: "Sending...", f_ok: "Message received. We will reply within 24 hours.", f_err: "Could not send. Please use the e-mail or WhatsApp options below.",
      mail_ready: "Your quote message is ready. If your desktop e-mail app did not open automatically, use one of the options below:",
      m_gmail: "Send via Gmail (Web)", m_outlook: "Send via Outlook (Web)", m_app: "Open Mail App", m_copy: "Copy Quote Text",
      ft_serv: "Services", ft_pages: "Pages", ft_rights: "All rights reserved.", other_lang: "Türkçe", est: "Price Calculator Summary", mailsub: "Quote Request"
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
  const dec = (n, d) => (isFinite(n) ? n.toLocaleString(lang === "tr" ? "tr-TR" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d }) : "—");
  const safeUrl = u => (/^https?:\/\//i.test(u || "") ? u : "");
  const digits = () => String(g("whatsapp")).replace(/\D/g, "");
  const wa = txt => "https://wa.me/" + digits() + "?text=" + encodeURIComponent(txt || t("wa_msg"));
  const IC = k => (D.icerik && D.icerik[k]) || [];
  const svcs = D.hizmetler || [];
  const inputs = D.girdiler || [];
  const tiersOf = kod => (D.fiyatlar || []).filter(x => x.kod === kod);
  const priceOf = s => (s.baslangic != null ? money(s.baslangic) : "—");
  const validInputsFor = kod => inputs.filter(x => !(x.haric || []).includes(kod));
  const waIcon = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.04 3C9.4 3 4.01 8.38 4.01 15.02c0 2.12.55 4.19 1.6 6.01L4 29l8.17-1.57a12 12 0 0 0 3.87.64h.01C22.68 28.07 28 22.69 28 16.05 28 9.4 22.68 3 16.04 3Zm5.45 14.62c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.67-2.08-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z"/></svg>';
  const checkIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>';
  const ICONS = ['<path d="M4 4h16v16H4z"/><path d="M4 9h5M4 14h3M9 4v5M14 4v3"/>', '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>', '<path d="M3 17l6-10h12l-6 10z"/><path d="M9 7l-3 10"/>', '<path d="M3 8h18v3H3zM3 13h18v3H3z"/><path d="M8 11v2M16 11v2"/>', '<path d="M3 18c4-10 6-10 9-4s5 2 9-8"/><path d="M3 21h18"/>', '<circle cx="12" cy="12" r="3"/><path d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/>'];
  const WHY = ['<path d="M5 12l5 5L20 7"/>', '<circle cx="9" cy="9" r="3.2"/><circle cx="17" cy="10" r="2.4"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 15c3 0 6 1.7 6 5"/>', '<path d="M4 5h16v14H4zM4 10h16M10 5v14"/>', '<path d="M7 3h8l4 4v14H7z"/><path d="M15 3v4h4M10 13h6M10 17h6"/>'];
  const ic = p => '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + p + "</svg>";
  const PAGES = [["hizmetler", "hizmetler.html"], ["fiyatlar", "fiyatlar.html"], ["araclar", "araclar.html"], ["projeler", "projeler.html"], ["notlar", "notlar.html"], ["hakkimizda", "hakkimizda.html"], ["iletisim", "iletisim.html"]];
  const visible = () => PAGES.filter(p => !(p[0] === "projeler" && !D.projeler.length) && !(p[0] === "notlar" && !D.notlar.length));

  function copyText(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (e) {
      if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
    }
  }

  /* ---------- Ortak Bileşenler ---------- */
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
      <button class="btt" id="btt" type="button" aria-label="Yukarı çık">↑</button><a class="wa" href="${wa()}" target="_blank" rel="noopener" aria-label="WhatsApp">${waIcon}</a>`;
  }
  const sech = (k, h, p) => `<div class="sec-h"><div class="lbl">${esc(k)}</div><h2>${esc(h)}</h2>${p ? `<p>${esc(p)}</p>` : ""}</div>`;
  const pagehead = (h1, sub, lead) => `<section class="pagehead"><div class="wrap"><h1>${esc(h1)}</h1><h2>${esc(sub)}</h2>${lead ? `<p>${esc(lead)}</p>` : ""}<div class="dimline"></div></div></section>`;
  const band = () => `<section class="sec" style="padding-top:36px"><div class="wrap"><div class="band glass"><div><h2>${esc(t("cta_h"))}</h2><p>${esc(t("cta_p").replace("{t}", g("teklif_suresi")))}</p></div>
    <div class="row"><a class="btn btn-primary" href="iletisim.html#form">${esc(t("cta_b"))}</a><a class="btn btn-ghost" href="${wa()}" target="_blank" rel="noopener">${waIcon}${esc(t("wa"))}</a></div></div></div></section>`;
  const faq = grup => { const r = (D.sss || []).filter(x => x.grup === grup); return r.length ? `<div class="faq">${r.map(x => `<details><summary>${esc(L(x.q))}</summary><p>${esc(L(x.a))}</p></details>`).join("")}</div>` : ""; };
  const bullets = s => ((s.maddeler && (s.maddeler[lang].length ? s.maddeler[lang] : s.maddeler.tr)) || []).map(m => `<li>${esc(m)}</li>`).join("");
  const tierTable = s => {
    const rows = tiersOf(s.kod);
    return rows.length ? `<table class="tbl"><thead><tr><th>${esc(t("th_tier"))}</th><th class="hm">${esc(t("th_scope"))}</th><th style="text-align:right">${esc(t("th_std"))}</th><th style="text-align:right" class="hm">${esc(t("th_pri"))}</th></tr></thead>
      <tbody>${rows.map(x => `<tr><td class="k">${esc(L(x.kademe))}</td><td class="m hm">${esc(L(x.kriter))}</td><td class="p">${range(x.min, x.max)}</td><td class="p o hm">${range(x.omin, x.omax)}</td></tr>`).join("")}</tbody></table>` : "";
  };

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

  /* ---------- 1. ANA SAYFA ---------- */
  function pIndex() {
    const sayi = IC("sayi"), guven = IC("guven"), alan = IC("alan"), neden = IC("neden"), dfm = IC("dfm"), surec = IC("surec");
    return `<section class="hero"><div class="wrap hg"><div>
        <h1>${esc(g("hero_baslik"))}</h1><h2>${esc(g("hero_alt"))}</h2><p class="lead">${esc(g("hero_metin"))}</p>
        <div class="hero-cta"><a class="btn btn-primary" href="fiyatlar.html">${esc(t("pr_b1"))}</a><a class="btn btn-ghost" href="hizmetler.html">${esc(t("see_svc"))}</a></div></div>
      ${blueprint()}</div>
      <div class="wrap">
        ${sayi.length ? `<div class="stat-row">${sayi.map(x => `<div class="stat glass"><b>${esc(L(x.deger))}</b><span>${esc(L(x.baslik))}</span></div>`).join("")}</div>` : ""}
        ${guven.length ? `<div class="trust-grid">${guven.map(x => `<div class="trust-card glass"><b>${checkIcon}${esc(L(x.baslik))}</b><p>${esc(L(x.acik))}</p></div>`).join("")}</div>` : ""}
        ${alan.length ? `<div style="margin-top:28px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span style="color:var(--mut)">${esc(t("areas_t"))}</span><ul class="chips">${alan.map(x => `<li>${esc(L(x.baslik))}</li>`).join("")}</ul></div>` : ""}
      </div></section>
    <section class="sec"><div class="wrap">${sech(t("sv_k"), t("sv_h"), t("sv_p"))}
      <div class="tiles">${svcs.map((s, i) => `<a class="tile glass" href="hizmetler.html#${esc(s.kod)}">${ic(ICONS[i % ICONS.length])}<h3>${esc(L(s.ad))}</h3><p>${esc(L(s.ne))}</p><div class="meta"><b>${priceOf(s)}</b><span>${esc(L(s.birim))}</span></div></a>`).join("")}</div></div></section>
    ${dfm.length ? `<section class="sec"><div class="wrap">${sech(t("dfm_k"), t("dfm_h"), t("dfm_p"))}<div class="dfm-grid">${dfm.map((x, i) => `<article class="dfm-card glass"><span class="dfm-num">0${i + 1}</span><h3>${esc(L(x.baslik))}</h3><p>${esc(L(x.acik))}</p></article>`).join("")}</div></div></section>` : ""}
    ${neden.length ? `<section class="sec"><div class="wrap">${sech(t("why_k"), t("why_h"), t("why_p"))}<div class="why">${neden.map((x, i) => `<article class="glass">${ic(WHY[i % WHY.length])}<div><h3>${esc(L(x.baslik))}</h3><p>${esc(L(x.acik))}</p></div></article>`).join("")}</div></div></section>` : ""}
    ${surec.length ? `<section class="sec"><div class="wrap flow">${sech(t("flow_k"), t("flow_h"), t("flow_p"))}<ol class="tl">${surec.map(x => `<li><h3>${esc(L(x.baslik))}</h3><p>${esc(L(x.acik))}</p>${L(x.deger) ? `<em>${esc(L(x.deger))}</em>` : ""}</li>`).join("")}</ol></div></section>` : ""}
    <section class="sec" style="padding-bottom:0"><div class="wrap"><div class="band glass"><div><div class="lbl">${esc(t("pr_k"))}</div><h2>${esc(t("pr_h"))}</h2><p>${esc(t("pr_p"))}</p></div>
      <div class="row"><a class="btn btn-primary" href="fiyatlar.html">${esc(t("pr_b1"))}</a><a class="btn btn-ghost" href="araclar.html">${esc(t("pr_b2"))}</a></div></div></div></section>
    ${band()}`;
  }

  /* ---------- 2. HİZMETLER ---------- */
  function pHizmetler() {
    const dosya = IC("dosya"), no = IC("yapmadik"), dfm = IC("dfm");
    const explorer = svcs.length ? `<div class="explorer"><div class="tabs glass" role="tablist" aria-label="${esc(t("sv_h1"))}">${svcs.map((s, i) => `<button role="tab" data-k="${esc(s.kod)}" aria-selected="${i === 0}">${esc(L(s.ad))}<small>${priceOf(s)}</small></button>`).join("")}</div>
      <div>${svcs.map((s, i) => `<article class="pane glass" role="tabpanel" id="p-${esc(s.kod)}" ${i ? "hidden" : ""}><h3>${esc(L(s.ad))}</h3><p>${esc(L(s.acik))}</p><ul class="ticks">${bullets(s)}</ul>${tierTable(s)}
        <div class="pane-foot"><div><b>${priceOf(s)}</b><small>${esc(L(s.birim))} · ${esc(t("sv_from"))}${L(s.not) ? " · " + esc(L(s.not)) : ""}</small></div>
        <div class="row"><a class="btn btn-ghost btn-sm" href="fiyatlar.html" data-svc="${esc(s.kod)}">${esc(t("calc_this"))}</a><a class="btn btn-primary btn-sm" href="iletisim.html#form" data-svc="${esc(s.kod)}">${esc(t("get_quote"))}</a></div></div></article>`).join("")}</div></div>` : '<div class="empty">—</div>';
    return pagehead(t("sv_h1"), t("sv_sub"), t("sv_lead")) + `<section class="sec" style="padding-top:32px"><div class="wrap">${explorer}</div></section>` +
      (dosya.length ? `<section class="sec"><div class="wrap">${sech(t("files_k"), t("files_h"), t("files_p"))}<ul class="formats">${dosya.map(x => `<li class="glass"><b>${esc(L(x.baslik))}</b><span>${esc(L(x.acik))}</span>${L(x.deger) ? `<em>${esc(L(x.deger))}</em>` : ""}</li>`).join("")}</ul></div></section>` : "") +
      (dfm.length ? `<section class="sec"><div class="wrap">${sech(t("dfm_k"), t("dfm_h"), t("dfm_p"))}<div class="dfm-grid">${dfm.map((x, i) => `<article class="dfm-card glass"><span class="dfm-num">0${i + 1}</span><h3>${esc(L(x.baslik))}</h3><p>${esc(L(x.acik))}</p></article>`).join("")}</div></div></section>` : "") +
      (no.length ? `<section class="sec"><div class="wrap">${sech(t("no_k"), t("no_h"), t("no_p"))}<div class="nots">${no.map(x => `<article class="glass"><h3>${esc(L(x.baslik))}</h3><p>${esc(L(x.acik))}</p></article>`).join("")}</div></div></section>` : "") + band();
  }

  /* ---------- 3. FİYAT HESAPLAYICI (v4) ---------- */
  function pFiyatlar() {
    try {
      const savedSvc = sessionStorage.getItem("meshcad-svc");
      if (savedSvc && svcs.some(s => s.kod === savedSvc)) Q.svc = savedSvc;
    } catch (e) {}
    return pagehead(t("pr_h1"), t("pr_sub"), t("pr_lead")) + `
      <section class="sec" style="padding-top:28px"><div class="wrap">
        <div class="calc-layout">
          <div class="calc-steps">
            <div class="cstep glass">
              <div class="cstep-h"><span class="cstep-num">1</span><h3>${esc(t("st1"))}</h3></div>
              <div class="opt-grid" id="q_svcs"></div>
            </div>
            <div class="cstep glass">
              <div class="cstep-h"><span class="cstep-num">2</span><h3>${esc(t("st2"))}</h3></div>
              <p class="cstep-sub">${esc(t("st2_sub"))}</p>
              <div class="opt-grid" id="q_inps"></div>
              <div class="info-note" id="q_inp_note" hidden>${esc(t("st2_note"))}</div>
            </div>
            <div class="cstep glass">
              <div class="cstep-h"><span class="cstep-num">3</span><h3>${esc(t("st3"))}</h3></div>
              <div class="opt-grid opt-grid-3" id="q_tiers"></div>
              <div class="fg" style="margin-top:20px">
                <div class="fld" style="margin-bottom:0">
                  <label for="q_qty">${esc(t("qty_lbl"))}</label>
                  <input id="q_qty" type="number" min="1" max="500" value="${Q.qty}">
                  <small style="color:var(--mut);font-size:13px;margin-top:4px">${esc(t("qty_hint"))}</small>
                </div>
                <div class="fld" style="margin-bottom:0">
                  <label for="q_deliv">${esc(t("deliv_lbl"))}</label>
                  <select id="q_deliv">${D.teslim.map((x, i) => `<option value="${i}"${i === Q.delivIdx ? " selected" : ""}>${esc(L(x.ad))}${x.oran > 0 ? " (+%" + Math.round(x.oran * 100) + ")" : ""}</option>`).join("")}</select>
                </div>
              </div>
            </div>
            <div class="cstep glass">
              <div class="cstep-h"><span class="cstep-num">4</span><h3>${esc(t("st4"))}</h3></div>
              <div class="addon-list">
                <label class="addon-item"><input type="checkbox" id="q_nda" ${Q.nda ? "checked" : ""}><div class="a-txt"><b>${esc(t("ad_nda"))}</b><small>${esc(t("ad_nda_s"))}</small></div><span class="a-price free">${esc(t("free"))}</span></label>
                <div class="addon-item" style="cursor:default"><input type="checkbox" checked disabled><div class="a-txt"><b>${esc(t("ad_dfm"))}</b><small>${esc(t("ad_dfm_s"))}</small></div><span class="a-price free">${esc(t("free"))}</span></div>
                <label class="addon-item"><input type="checkbox" id="q_fmt" ${Q.fmtPack ? "checked" : ""}><div class="a-txt"><b>${esc(t("ad_fmt"))}</b><small>${esc(t("ad_fmt_s"))}</small></div><span class="a-price">+${money(500)}</span></label>
                <label class="addon-item"><input type="checkbox" id="q_rep" ${Q.report ? "checked" : ""}><div class="a-txt"><b>${esc(t("ad_rep"))}</b><small>${esc(t("ad_rep_s"))}</small></div><span class="a-price">+${money(3500)}</span></label>
                <label class="addon-item"><input type="checkbox" id="q_rev" ${Q.extraRev ? "checked" : ""}><div class="a-txt"><b>${esc(t("ad_rev"))}</b><small>${esc(t("ad_rev_s"))}</small></div><span class="a-price">+%10</span></label>
              </div>
            </div>
          </div>
          <aside class="summary-box glass" aria-live="polite">
            <h3>${esc(t("sum_h"))}</h3>
            <div class="sum-rows" id="q_sum_rows"></div>
            <div class="sum-total">
              <small>${esc(t("sum_out"))}</small>
              <strong id="q_total">—</strong>
              <p style="font-size:13.5px;color:var(--mut)">${esc(g("kdv_notu"))}</p>
            </div>
            <div class="sum-actions">
              <button type="button" class="btn btn-primary" id="q_to_form">${esc(t("sum_btn1"))}</button>
              <button type="button" class="btn btn-wa" id="q_to_wa">${waIcon}${esc(t("sum_btn2"))}</button>
            </div>
            <div class="sum-trust">
              <span><i></i>${esc(t("sum_t1"))}</span>
              <span><i></i>${esc(t("sum_t2"))}</span>
              <span><i></i>${esc(t("sum_t3"))}</span>
            </div>
          </aside>
        </div>
      </div></section>
      ${D.sss.some(x => x.grup === "Fiyat") ? `<section class="sec"><div class="wrap split">${sech(t("faq_k"), t("faq_price_h"))}${faq("Fiyat")}</div></section>` : ""}
      ${band()}`;
  }

  /* ---------- 4. MÜHENDİSLİK HESAPLAYICILARI (Yalnızca Sac Büküm + Ağırlık) ---------- */
  function pAraclar() {
    const opt = (v, txt) => `<option value="${esc(v)}">${esc(txt)}</option>`;
    const fld = (id, lbl, val, extra) => `<div class="fld"><label for="${id}">${esc(lbl)}</label><input id="${id}" type="number" inputmode="decimal" step="any" value="${val}" ${extra || ""}></div>`;
    const matOptions = MAT_GROUPS.map(gr => `<optgroup label="${esc(L(gr.g))}">${gr.items.map(m => `<option value="${m.id}" data-rho="${m.rho}">${esc(L(m.name))}</option>`).join("")}</optgroup>`).join("");
    return pagehead(t("tl_h1"), t("tl_sub"), t("tl_lead")) + `<section class="sec" style="padding-top:32px"><div class="wrap">
      <div class="ttabs" role="tablist">
        <button role="tab" data-tool="sac" aria-selected="true">${esc(t("tab2"))}</button>
        <button role="tab" data-tool="agirlik" aria-selected="false">${esc(t("tab3"))}</button>
      </div>

      <!-- SAC BÜKÜM & ABKANT -->
      <div class="tool glass" id="tool-sac">
        <div class="info">
          <h3>${esc(t("tab2"))}</h3>
          <p>${esc(t("t2_p"))}</p>
          <div class="bend-svg" id="b_svg_box"></div>
        </div>
        <div class="body">
          <div class="mode-pills" id="b_modes">
            <button type="button" data-bm="L" aria-pressed="true">${esc(t("m_L"))}</button>
            <button type="button" data-bm="U" aria-pressed="false">${esc(t("m_U"))}</button>
            <button type="button" data-bm="N" aria-pressed="false">${esc(t("m_N"))}</button>
          </div>
          <div class="fld"><label for="b_mat">${esc(t("t2_mat"))}</label>
            <select id="b_mat">${BEND_MATS.map(m => `<option value="${m.id}">${esc(L(m.name))}</option>`).join("")}</select>
          </div>
          <div class="fg-3">
            ${fld("b_T", t("t2_T"), 2, 'min="0.3"')}
            ${fld("b_R", t("t2_R"), 2, 'min="0"')}
            ${fld("b_A", t("t2_A"), 90, 'min="1" max="179"')}
          </div>
          <div class="fg-3">
            ${fld("b_K", t("t2_K"), 0.40, 'min="0.1" max="0.6" step="0.01"')}
            ${fld("b_L", t("t2_len"), 1000, 'min="1"')}
            ${fld("b_V", t("t2_v"), 16, 'min="4"')}
          </div>
          <div class="fg" id="b_flanges"></div>
          <div class="out" aria-live="polite">
            <div class="ln"><span>${esc(t("t2_ba"))}</span><b id="b_ba">—</b></div>
            <div class="ln"><span>${esc(t("t2_ossb"))}</span><b id="b_os">—</b></div>
            <div class="ln"><span>${esc(t("t2_bd"))}</span><b id="b_bd">—</b></div>
            <small style="margin-top:14px">${esc(t("t2_flat"))}</small>
            <strong id="b_fl">—</strong>
            <div class="out-grid">
              <div class="out-kpi"><span>${esc(t("t2_ton"))}</span><b id="b_ton">—</b></div>
              <div class="out-kpi"><span>${esc(t("t2_vrec"))} / ${esc(t("t2_minf"))}</span><b id="b_vrec">—</b></div>
            </div>
            <div class="warn-box" id="b_warn" hidden></div>
            <p class="hint">${esc(t("t2_hint"))}</p>
          </div>
        </div>
      </div>

      <!-- AĞIRLIK & MALZEME -->
      <div class="tool glass" id="tool-agirlik" hidden>
        <div class="info">
          <h3>${esc(t("tab3"))}</h3>
          <p>${esc(t("t3_p"))}</p>
          <div class="out-kpi" style="margin-top:8px"><span>${esc(t("t3_mat"))}</span><b id="w_mat_lbl" style="font-size:15.5px">—</b></div>
        </div>
        <div class="body">
          <div class="fg">
            <div class="fld"><label for="w_s">${esc(t("t3_shape"))}</label>
              <select id="w_s">
                ${opt("plate", t("sh_plate"))}
                ${opt("round", t("sh_round"))}
                ${opt("tube", t("sh_tube"))}
                ${opt("box", t("sh_box"))}
                ${opt("flat", t("sh_flat"))}
                ${opt("hex", t("sh_hex"))}
                ${opt("angle", t("sh_angle"))}
              </select>
            </div>
            <div class="fld"><label for="w_m">${esc(t("t3_mat"))}</label><select id="w_m">${matOptions}</select></div>
          </div>
          <div class="fg" id="w_f"></div>
          ${fld("w_q", t("t3_qty"), 1, 'min="1" max="100000"')}
          <div class="out" aria-live="polite">
            <div class="out-grid">
              <div class="out-kpi"><span>${esc(t("t3_area"))}</span><b id="w_area">—</b></div>
              <div class="out-kpi"><span>${esc(t("t3_kgm"))}</span><b id="w_kgm">—</b></div>
              <div class="out-kpi"><span>${esc(t("t3_vol"))}</span><b id="w_v">—</b></div>
              <div class="out-kpi"><span>${esc(t("t3_surf"))}</span><b id="w_surf">—</b></div>
            </div>
            <div class="ln" style="margin-top:12px"><span>${esc(t("t3_one"))}</span><b id="w_o">—</b></div>
            <small style="margin-top:14px">${esc(t("t3_tot"))}</small>
            <strong id="w_t">—</strong>
          </div>
        </div>
      </div>
    </div></section>`;
  }

  function pNotlar() {
    return pagehead(t("nt_h1"), t("nt_sub"), t("nt_lead")) + `<section class="sec" style="padding-top:32px"><div class="wrap">${D.notlar.length ? `<div class="nots">${D.notlar.map(n => `<article class="glass"><div class="tg"><span class="tag">${esc(L(n.konu))}</span></div><h3>${esc(L(n.baslik))}</h3><p>${esc(L(n.ozet))}</p></article>`).join("")}</div>` : `<div class="empty">${esc(t("nt_empty"))}</div>`}</div></section>` + band();
  }
  function pProjeler() {
    return pagehead(t("pj_h1"), t("pj_sub"), t("pj_lead")) + `<section class="sec" style="padding-top:32px"><div class="wrap">${D.projeler.length ? D.projeler.map(p => `<article class="proj glass"><div class="img">${p.gorsel ? `<img src="${esc(p.gorsel)}" alt="${esc(L(p.baslik))}" loading="lazy">` : esc(p.kod)}</div><div><h3>${esc(L(p.baslik))}</h3><p>${esc(L(p.acik))}</p></div></article>`).join("") : `<div class="empty">${esc(t("pj_empty"))}</div>`}</div></section>` + band();
  }
  function pHakkimizda() {
    const ekip = IC("ekip"), alan = IC("alan"), sayi = IC("sayi"), guven = IC("guven");
    return pagehead(t("ab_h1"), g("ekip"), "") +
      `<section class="sec" style="padding-top:32px"><div class="wrap"><div class="about">${[1, 2, 3].map(i => g("hakkimizda_" + i)).filter(Boolean).map(x => `<p>${esc(x)}</p>`).join("")}</div>
        ${sayi.length ? `<div class="stat-row">${sayi.map(x => `<div class="stat glass"><b>${esc(L(x.deger))}</b><span>${esc(L(x.baslik))}</span></div>`).join("")}</div>` : ""}
        ${guven.length ? `<div class="trust-grid">${guven.map(x => `<div class="trust-card glass"><b>${checkIcon}${esc(L(x.baslik))}</b><p>${esc(L(x.acik))}</p></div>`).join("")}</div>` : ""}</div></section>` +
      (ekip.length ? `<section class="sec"><div class="wrap">${sech(t("ab_team_k"), t("ab_team_h"))}<div class="team">${ekip.map(x => `<article class="glass"><b>${esc(L(x.baslik))}</b><span>${esc(L(x.acik))}</span></article>`).join("")}</div></div></section>` : "") +
      (alan.length ? `<section class="sec"><div class="wrap">${sech(t("ab_areas_h"), "")}<ul class="chips">${alan.map(x => `<li>${esc(L(x.baslik))}</li>`).join("")}</ul></div></section>` : "") +
      (D.sss.some(x => x.grup === "Genel") ? `<section class="sec" id="sss"><div class="wrap split">${sech(t("faq_k"), t("faq_gen_h"))}${faq("Genel")}</div></section>` : "") + band();
  }

  /* ---------- 5. İLETİŞİM (Düzeltilmiş E-posta + Gmail/Outlook + NDA) ---------- */
  function pIletisim() {
    const ig = safeUrl(g("instagram")), li = safeUrl(g("linkedin"));
    const rows = [[t("c_wa"), g("telefon"), wa()], [t("c_tel"), g("telefon"), "tel:+" + digits()], [t("c_mail"), g("eposta"), "mailto:" + g("eposta")]];
    if (ig) rows.push(["Instagram", ig.replace(/^https?:\/\/(www\.)?instagram\.com\//, "@").replace(/\/$/, ""), ig]);
    if (li) rows.push(["LinkedIn", "LinkedIn", li]);
    return pagehead(t("ct_h1"), t("ct_sub"), t("ct_lead")) + `<section class="sec" style="padding-top:32px"><div class="wrap contact">
      <div>
        <div class="channels glass">${rows.map((r, idx) => `<a href="${esc(r[2])}" ${r[2].startsWith("http") ? 'target="_blank" rel="noopener"' : ""}><span>${esc(r[0])}</span><b>${esc(r[1])}</b>${idx < 3 ? `<button type="button" class="copy-btn" data-copy="${esc(r[1])}">${esc(t("copy"))}</button>` : ""}</a>`).join("")}<div><span>${esc(t("c_reg"))}</span><b>${esc(g("bolge"))}</b></div></div>
        <div class="guide-box glass"><h3>${esc(t("guide_h"))}</h3><ul><li>${esc(t("g1"))}</li><li>${esc(t("g2"))}</li><li>${esc(t("g3"))}</li></ul></div>
      </div>
      <form class="formbox glass" id="form" novalidate>
        <div class="fg">
          <div class="fld"><label for="f_n">${esc(t("f_name"))}</label><input id="f_n" name="name" type="text" autocomplete="name" required></div>
          <div class="fld"><label for="f_c">${esc(t("f_contact"))}</label><input id="f_c" name="contact" type="text" autocomplete="email" required></div>
        </div>
        <div class="fg">
          <div class="fld"><label for="f_s">${esc(t("f_service"))}</label><select id="f_s" name="service">${svcs.map(s => `<option value="${esc(s.kod)}">${esc(L(s.ad))}</option>`).join("")}<option value="">${esc(t("f_other"))}</option></select></div>
          <div class="fld"><label for="f_i">${esc(t("f_input"))}</label><select id="f_i" name="inputType"></select></div>
        </div>
        <div class="fld"><label for="f_m">${esc(t("f_msg"))}</label><textarea id="f_m" name="message" placeholder="${esc(t("f_ph"))}" required></textarea></div>
        <label class="nda-check"><input type="checkbox" id="f_nda" name="nda" checked><span>${esc(t("f_nda"))}</span></label>
        <input class="hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="form-actions">
          <button class="btn btn-primary" type="submit">${esc(t("f_send"))}</button>
          <button class="btn btn-wa" type="button" id="f_wa">${waIcon}${esc(t("f_send_wa"))}</button>
        </div>
        <p class="status" id="f_st" role="status"></p>
        <div class="mail-panel" id="f_mail_panel" hidden></div>
        <p class="hint-s">${esc(t("f_hint"))}</p>
      </form>
    </div></section>`;
  }

  /* ---------- ETKİLEŞİMLER ---------- */
  function meshBg() {
    const cv = $("#mesh"); if (!cv) return;
    const ctx = cv.getContext("2d"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w, h, nodes = []; const LINK = 150;
    function size() {
      const dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = Array.from({ length: Math.min(76, Math.round(w * h / 21000)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .22, vy: (Math.random() - .5) * .22 }));
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const a of nodes) if (!reduce) { a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > w) a.vx *= -1; if (a.y < 0 || a.y > h) a.vy *= -1; }
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) { ctx.strokeStyle = "rgba(160,185,215," + ((1 - d / LINK) * .3) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.fillStyle = "rgba(210,220,235,.55)"; ctx.fillRect(a.x - 1, a.y - 1, 2, 2);
      }
      if (!reduce) requestAnimationFrame(frame);
    }
    size(); frame(); let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { size(); if (reduce) frame(); }, 200); });
  }

  function bindCommon() {
    $$("[data-lang]").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
    const tg = $("[data-lang-toggle]"); if (tg) tg.addEventListener("click", e => { e.preventDefault(); setLang(lang === "tr" ? "en" : "tr"); });
    const bg = $(".burger"), mn = $("#menu");
    if (bg) bg.addEventListener("click", () => { const o = mn.classList.toggle("open"); bg.setAttribute("aria-expanded", String(o)); });
    $$("[data-svc]").forEach(a => a.addEventListener("click", () => { try { sessionStorage.setItem("meshcad-svc", a.dataset.svc); } catch (e) {} }));
    $$("[data-copy]").forEach(btn => btn.addEventListener("click", e => {
      e.preventDefault(); e.stopPropagation();
      copyText(btn.dataset.copy);
      const orig = btn.textContent; btn.textContent = t("copied");
      setTimeout(() => { btn.textContent = orig; }, 1600);
    }));
    const btt = $("#btt");
    if (btt) btt.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function bindExplorer() {
    const tabs = $$(".tabs button"); if (!tabs.length) return;
    const pick = k => {
      const ok = tabs.some(b => b.dataset.k === k); if (!ok) k = tabs[0].dataset.k;
      tabs.forEach(b => b.setAttribute("aria-selected", String(b.dataset.k === k)));
      $$(".pane").forEach(p => { p.hidden = p.id !== "p-" + k; });
    };
    tabs.forEach(b => b.addEventListener("click", () => { pick(b.dataset.k); history.replaceState(null, "", "#" + b.dataset.k); }));
    pick(decodeURIComponent(location.hash.slice(1)));
  }

  function volRatio(i) { const h = D.hacim.find(x => i >= x.bas && i <= x.bit); return h ? h.oran : 1; }

  /* Fiyat Hesaplayıcı Etkileşimi */
  function bindQuoteCalculator() {
    const qSvcs = $("#q_svcs"); if (!qSvcs) return;
    const qInps = $("#q_inps"), qInpNote = $("#q_inp_note"), qTiers = $("#q_tiers");
    const qQty = $("#q_qty"), qDeliv = $("#q_deliv"), qNda = $("#q_nda"), qFmt = $("#q_fmt"), qRep = $("#q_rep"), qRev = $("#q_rev");
    const sumRows = $("#q_sum_rows"), totalEl = $("#q_total");
    let lastSummary = "";

    function renderCalc() {
      const svc = svcs.find(s => s.kod === Q.svc) || svcs[0];
      Q.svc = svc.kod;
      const allowedInps = validInputsFor(Q.svc);
      const excluded = allowedInps.length < inputs.length;
      if (!allowedInps.some(x => x.id === Q.inp)) Q.inp = allowedInps[0].id;
      const inpObj = allowedInps.find(x => x.id === Q.inp) || allowedInps[0];
      const tiers = tiersOf(Q.svc);
      if (Q.tierIdx >= tiers.length) Q.tierIdx = 0;
      const tier = tiers[Q.tierIdx];

      /* Hizmet kartları (kod YOK!) */
      qSvcs.innerHTML = svcs.map(s => `<button type="button" class="opt-card" data-qsvc="${esc(s.kod)}" aria-pressed="${s.kod === Q.svc}">
        <b>${esc(L(s.ad))}</b><span>${esc(L(s.ne))}</span><span class="badge">${priceOf(s)} / ${esc(L(s.birim))}</span>
      </button>`).join("");
      $$("[data-qsvc]", qSvcs).forEach(b => b.addEventListener("click", () => { Q.svc = b.dataset.qsvc; Q.tierIdx = 0; renderCalc(); }));

      /* Veri türü kartları (3D modelleme & tersine mühendislikte Hazır 3D CAD gizli) */
      qInps.innerHTML = allowedInps.map(x => `<button type="button" class="opt-card" data-qinp="${esc(x.id)}" aria-pressed="${x.id === Q.inp}">
        <b>${esc(L(x.ad))}</b><span>${esc(L(x.uzanti))}</span>
        <span class="badge${x.carpan < 1 ? " badge-ok" : ""}">${esc(L(x.etiket))}</span>
      </button>`).join("");
      if (qInpNote) qInpNote.hidden = !excluded;
      $$("[data-qinp]", qInps).forEach(b => b.addEventListener("click", () => { Q.inp = b.dataset.qinp; renderCalc(); }));

      /* Kademeler */
      qTiers.innerHTML = tiers.map((x, idx) => `<button type="button" class="opt-card" data-qtier="${idx}" aria-pressed="${idx === Q.tierIdx}">
        <b>${esc(L(x.kademe))}</b><span>${esc(L(x.kriter))}</span><span class="badge">${range(x.min, x.max)}</span>
      </button>`).join("");
      $$("[data-qtier]", qTiers).forEach(b => b.addEventListener("click", () => { Q.tierIdx = +b.dataset.qtier; renderCalc(); }));

      /* Hesaplama */
      const qty = Math.max(1, Math.min(500, parseInt(Q.qty, 10) || 1));
      const deliv = D.teslim[Q.delivIdx] || { ad: { tr: "Standart", en: "Standard" }, oran: 0 };
      let baseMin = 0, baseMax = 0, rawMin = tier.min * qty, rawMax = tier.max * qty;
      for (let i = 1; i <= qty; i++) {
        const r = volRatio(i);
        baseMin += tier.min * r;
        baseMax += tier.max * r;
      }
      const volSavedPct = rawMin > 0 ? Math.round((1 - baseMin / rawMin) * 100) : 0;
      let a = baseMin * inpObj.carpan * (1 + deliv.oran);
      let b = baseMax * inpObj.carpan * (1 + deliv.oran);
      if (Q.extraRev) { a *= 1.1; b *= 1.1; }
      let fixedAdd = (Q.fmtPack ? 500 : 0) + (Q.report ? 3500 : 0);
      a = Math.round((a + fixedAdd) / 50) * 50;
      b = Math.round((b + fixedAdd) / 50) * 50;

      const addonsTxt = [];
      if (Q.nda) addonsTxt.push("NDA");
      if (Q.fmtPack) addonsTxt.push("DWG/DXF/STL");
      if (Q.report) addonsTxt.push(lang === "tr" ? "Teknik Rapor" : "Tech Report");
      if (Q.extraRev) addonsTxt.push("+2 Rev.");

      sumRows.innerHTML = [
        [t("sum_svc"), L(svc.ad)],
        [t("sum_inp"), L(inpObj.ad) + " (" + L(inpObj.etiket) + ")"],
        [t("sum_tier"), L(tier.kademe)],
        [t("sum_qty"), qty + " " + L(svc.birim)],
        volSavedPct > 0 ? [t("sum_vol"), "-%" + volSavedPct, true] : null,
        [t("sum_deliv"), L(deliv.ad)],
        [t("sum_add"), addonsTxt.length ? addonsTxt.join(", ") : "—"]
      ].filter(Boolean).map(r => `<div class="sum-row"><span>${esc(r[0])}</span><b class="${r[2] ? "ok" : ""}">${esc(r[1])}</b></div>`).join("");

      totalEl.textContent = range(a, b);
      lastSummary = `${t("est")}:
- ${t("sum_svc")}: ${L(svc.ad)}
- ${t("sum_inp")}: ${L(inpObj.ad)} (${L(inpObj.etiket)})
- ${t("sum_tier")}: ${L(tier.kademe)}
- ${t("sum_qty")}: ${qty} (${L(svc.birim)})
- ${t("sum_deliv")}: ${L(deliv.ad)}
- ${t("sum_add")}: ${addonsTxt.join(", ") || "—"}
- ${t("sum_out")}: ${range(a, b)}`;
    }

    qQty.addEventListener("input", () => { Q.qty = Math.max(1, Math.min(500, parseInt(qQty.value, 10) || 1)); renderCalc(); });
    qDeliv.addEventListener("change", () => { Q.delivIdx = +qDeliv.value || 0; renderCalc(); });
    qNda.addEventListener("change", () => { Q.nda = qNda.checked; renderCalc(); });
    qFmt.addEventListener("change", () => { Q.fmtPack = qFmt.checked; renderCalc(); });
    qRep.addEventListener("change", () => { Q.report = qRep.checked; renderCalc(); });
    qRev.addEventListener("change", () => { Q.extraRev = qRev.checked; renderCalc(); });

    $("#q_to_form").addEventListener("click", () => {
      try {
        sessionStorage.setItem("meshcad-svc", Q.svc);
        sessionStorage.setItem("meshcad-inp", Q.inp);
        sessionStorage.setItem("meshcad-nda", Q.nda ? "1" : "0");
        sessionStorage.setItem("meshcad-msg", lastSummary);
      } catch (e) {}
      location.href = "iletisim.html#form";
    });
    $("#q_to_wa").addEventListener("click", () => {
      window.open(wa(lastSummary), "_blank", "noopener");
    });

    renderCalc();
  }

  /* Mühendislik Hesaplayıcıları */
  function bindTools() {
    const tabs = $$(".ttabs button"); if (!tabs.length) return;
    const pick = k => {
      if (!["sac", "agirlik"].includes(k)) k = "sac";
      tabs.forEach(b => b.setAttribute("aria-selected", String(b.dataset.tool === k)));
      ["sac", "agirlik"].forEach(x => { $("#tool-" + x).hidden = x !== k; });
    };
    tabs.forEach(b => b.addEventListener("click", () => { pick(b.dataset.tool); history.replaceState(null, "", "#" + b.dataset.tool); }));
    pick(location.hash.slice(1));

    /* --- 1. Sac Büküm & Abkant --- */
    const bFlanges = $("#b_flanges"), bSvgBox = $("#b_svg_box"), bMat = $("#b_mat");
    const num = id => parseFloat((($("#" + id) || {}).value || "0").toString().replace(",", ".")) || 0;

    function renderBendSvg(T_, R, A, flText) {
      if (!bSvgBox) return;
      const shape = bendMode === "U"
        ? '<path d="M55 45 V120 Q55 132 67 132 H193 Q205 132 205 120 V45" fill="none" stroke="#e4e8ee" stroke-width="5" stroke-linecap="round"/><text x="38" y="88" fill="#7fb0dc" font-size="11">A</text><text x="130" y="150" fill="#7fb0dc" font-size="11" text-anchor="middle">B</text><text x="220" y="88" fill="#7fb0dc" font-size="11">C</text>'
        : bendMode === "N"
        ? '<path d="M35 120 H85 V55 H150 V120 H225" fill="none" stroke="#e4e8ee" stroke-width="4.5" stroke-linejoin="round"/><text x="130" y="148" fill="#7fb0dc" font-size="11" text-anchor="middle">N × Büküm</text>'
        : '<path d="M75 35 V120 Q75 132 87 132 H205" fill="none" stroke="#e4e8ee" stroke-width="5" stroke-linecap="round"/><text x="56" y="85" fill="#7fb0dc" font-size="11">A</text><text x="145" y="150" fill="#7fb0dc" font-size="11" text-anchor="middle">B</text>';
      bSvgBox.innerHTML = `<svg viewBox="0 0 260 165" role="img" aria-label="Büküm şeması">
        ${shape}
        <text x="12" y="20" fill="#8793a3" font-size="10.5">T=${T_}mm · R=${R}mm · ${A}°</text>
        <text x="248" y="20" fill="#5fd38d" font-size="10.5" text-anchor="end">${esc(flText)}</text>
      </svg>`;
    }

    function renderBendInputs() {
      const inp = (id, lbl, val, extra) => `<div class="fld"><label for="${id}">${esc(lbl)}</label><input id="${id}" type="number" inputmode="decimal" step="any" value="${val}" ${extra || ""}></div>`;
      if (bendMode === "L") {
        bFlanges.innerHTML = inp("b_a", t("t2_a"), 50, 'min="1"') + inp("b_b", t("t2_b"), 30, 'min="1"');
      } else if (bendMode === "U") {
        bFlanges.innerHTML = inp("b_a", t("t2_a"), 40, 'min="1"') + inp("b_b", t("t2_b"), 80, 'min="1"') + inp("b_c", t("t2_c"), 40, 'min="1"');
      } else {
        bFlanges.innerHTML = inp("b_sum", t("t2_sum"), 220, 'min="1"') + inp("b_n", t("t2_n"), 4, 'min="1" max="50"');
      }
      $$("input", bFlanges).forEach(el => el.addEventListener("input", calcBend));
      calcBend();
    }

    function calcBend() {
      const T_ = Math.max(0.1, num("b_T")), R = Math.max(0, num("b_R")), A = Math.max(1, Math.min(179, num("b_A")));
      const K = Math.max(0, Math.min(0.6, num("b_K"))), L_ = Math.max(1, num("b_L")), V = Math.max(2, num("b_V"));
      const matObj = BEND_MATS.find(m => m.id === bMat.value) || BEND_MATS[0];
      const rad = A * Math.PI / 180;
      const ba = rad * (R + K * T_);
      const os = Math.tan(rad / 2) * (R + T_);
      const bd = 2 * os - ba;

      let flat = 0, minEnteredFlange = Infinity;
      if (bendMode === "L") {
        const a = num("b_a"), b = num("b_b");
        flat = a + b - bd;
        minEnteredFlange = Math.min(a, b);
      } else if (bendMode === "U") {
        const a = num("b_a"), b = num("b_b"), c = num("b_c");
        flat = a + b + c - 2 * bd;
        minEnteredFlange = Math.min(a, b, c);
      } else {
        const s = num("b_sum"), n = Math.max(1, Math.round(num("b_n") || 1));
        flat = s - n * bd;
      }

      /* Hava bükümü abkant tonajı: F(kN) = 1.42 * Rm * L(m) * T^2 / V  -> Ton = kN / 9.81 */
      const forceKn = (1.42 * matObj.rm * (L_ / 1000) * T_ * T_) / V;
      const ton = forceKn / 9.80665;
      const vRec = T_ <= 3 ? Math.max(6, Math.round(T_ * 8)) : Math.round(T_ * 10);
      const minFlange = 0.7 * V;

      $("#b_ba").textContent = dec(ba, 3) + " mm";
      $("#b_os").textContent = dec(os, 3) + " mm";
      $("#b_bd").textContent = dec(bd, 3) + " mm";
      const flStr = dec(Math.max(0, flat), 2) + " mm";
      $("#b_fl").textContent = flStr;
      $("#b_ton").textContent = dec(ton, 1) + " Ton (" + dec(forceKn, 0) + " kN)";
      $("#b_vrec").textContent = "V" + vRec + " / " + dec(minFlange, 1) + " mm";

      const warnEl = $("#b_warn");
      if (minEnteredFlange < minFlange) {
        warnEl.textContent = t("t2_warn").replace("{min}", dec(minFlange, 1));
        warnEl.hidden = false;
      } else {
        warnEl.hidden = true;
      }
      renderBendSvg(T_, R, A, flStr);
    }

    $$("[data-bm]").forEach(b => b.addEventListener("click", () => {
      bendMode = b.dataset.bm;
      $$("[data-bm]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.bm === bendMode)));
      renderBendInputs();
    }));
    bMat.addEventListener("change", () => {
      const m = BEND_MATS.find(x => x.id === bMat.value);
      if (m) $("#b_K").value = m.k;
      calcBend();
    });
    $("#b_T").addEventListener("input", () => {
      const T_ = Math.max(0.3, num("b_T"));
      $("#b_V").value = T_ <= 3 ? Math.max(6, Math.round(T_ * 8)) : Math.round(T_ * 10);
      calcBend();
    });
    ["b_R", "b_A", "b_K", "b_L", "b_V"].forEach(id => $("#" + id).addEventListener("input", calcBend));
    renderBendInputs();

    /* --- 2. Ağırlık & Malzeme --- */
    const wf = $("#w_f"), ws = $("#w_s"), wm = $("#w_m");
    const inpW = (id, l, val) => `<div class="fld"><label for="${id}">${esc(t(l))}</label><input id="${id}" type="number" inputmode="decimal" step="any" min="0" value="${val}"></div>`;

    function calcWeight() {
      const g_ = id => parseFloat((($("#" + id) || {}).value || "0").toString().replace(",", ".")) || 0;
      const optEl = wm.selectedOptions[0];
      const rho = parseFloat(optEl ? optEl.dataset.rho : "7.85") || 7.85;
      const q = Math.max(1, parseInt($("#w_q").value, 10) || 1);
      let areaMm2 = 0, perimMm = 0, lenMm = g_("w_L");

      if (ws.value === "plate") {
        const W = g_("w_W"), T_ = g_("w_T");
        areaMm2 = W * T_;
        perimMm = 2 * (W + T_);
      } else if (ws.value === "round") {
        const D_ = g_("w_D");
        areaMm2 = Math.PI * (D_ / 2) * (D_ / 2);
        perimMm = Math.PI * D_;
      } else if (ws.value === "tube") {
        const od = g_("w_D"), t_ = g_("w_t"), id = Math.max(0, od - 2 * t_);
        areaMm2 = (Math.PI / 4) * (od * od - id * id);
        perimMm = Math.PI * od;
      } else if (ws.value === "box") {
        const A = g_("w_A"), B = g_("w_B"), t_ = g_("w_t");
        const ai = Math.max(0, A - 2 * t_), bi = Math.max(0, B - 2 * t_);
        areaMm2 = A * B - ai * bi;
        perimMm = 2 * (A + B);
      } else if (ws.value === "flat") {
        const A = g_("w_A"), B = g_("w_B");
        areaMm2 = A * B;
        perimMm = 2 * (A + B);
      } else if (ws.value === "hex") {
        const s = g_("w_S");
        areaMm2 = (Math.sqrt(3) / 2) * s * s;
        perimMm = 6 * (s / Math.sqrt(3));
      } else if (ws.value === "angle") {
        const A = g_("w_A"), t_ = Math.min(A, g_("w_t"));
        areaMm2 = t_ * (2 * A - t_);
        perimMm = 4 * A;
      }

      const volCm3 = (areaMm2 * lenMm) / 1000;
      const kgOne = (volCm3 * rho) / 1000;
      const kgPerM = (areaMm2 * rho) / 1000;
      const surfM2 = (perimMm * lenMm) / 1e6;
      const totKg = kgOne * q;

      $("#w_mat_lbl").textContent = optEl ? optEl.textContent : "7.85 g/cm³";
      $("#w_area").textContent = dec(areaMm2, 1) + " mm²";
      $("#w_kgm").textContent = dec(kgPerM, 3) + " kg/m";
      $("#w_v").textContent = dec(volCm3, 1) + " cm³";
      $("#w_surf").textContent = dec(surfM2, 3) + " m²";
      $("#w_o").textContent = dec(kgOne, 3) + " kg";
      $("#w_t").textContent = dec(totKg, 2) + " kg" + (totKg >= 1000 ? " (" + dec(totKg / 1000, 3) + " ton)" : "");
    }

    function renderWeightShape() {
      const s = ws.value;
      if (s === "plate") wf.innerHTML = inpW("w_L", "L", 1000) + inpW("w_W", "W", 500) + inpW("w_T", "Th", 3);
      else if (s === "round") wf.innerHTML = inpW("w_D", "Dia", 25) + inpW("w_L", "L", 1000);
      else if (s === "tube") wf.innerHTML = inpW("w_D", "OD", 48.3) + inpW("w_t", "wall", 3.2) + inpW("w_L", "L", 1000);
      else if (s === "box") wf.innerHTML = inpW("w_A", "A_side", 60) + inpW("w_B", "B_side", 40) + inpW("w_t", "wall", 3) + inpW("w_L", "L", 1000);
      else if (s === "flat") wf.innerHTML = inpW("w_A", "A_side", 50) + inpW("w_B", "B_side", 10) + inpW("w_L", "L", 1000);
      else if (s === "hex") wf.innerHTML = inpW("w_S", "hex_s", 24) + inpW("w_L", "L", 1000);
      else wf.innerHTML = inpW("w_A", "A_side", 50) + inpW("w_t", "wall", 5) + inpW("w_L", "L", 1000);
      $$("input", wf).forEach(e => e.addEventListener("input", calcWeight));
      calcWeight();
    }

    ws.addEventListener("change", renderWeightShape);
    wm.addEventListener("change", calcWeight);
    $("#w_q").addEventListener("input", calcWeight);
    renderWeightShape();
  }

  /* İletişim Formu (Düzeltilmiş E-posta + Gmail/Outlook + Kopyala + WhatsApp) */
  function bindForm() {
    const f = $("#form"); if (!f) return;
    const fSvc = f.elements.service, fInp = f.elements.inputType, fNda = f.elements.nda;
    const st = $("#f_st"), mailPanel = $("#f_mail_panel");

    function fillInputOptions(prefer) {
      const list = fSvc.value ? validInputsFor(fSvc.value) : inputs;
      const curVal = prefer || fInp.value;
      fInp.innerHTML = list.map(x => `<option value="${esc(x.id)}">${esc(L(x.ad))}</option>`).join("");
      if (curVal && list.some(x => x.id === curVal)) fInp.value = curVal;
    }

    try {
      const s = sessionStorage.getItem("meshcad-svc");
      const inp = sessionStorage.getItem("meshcad-inp");
      const nda = sessionStorage.getItem("meshcad-nda");
      const m = sessionStorage.getItem("meshcad-msg");
      if (s && [...fSvc.options].some(o => o.value === s)) fSvc.value = s;
      fillInputOptions(inp);
      if (nda !== null && fNda) fNda.checked = nda === "1";
      if (m) f.elements.message.value = m;
    } catch (e) {
      fillInputOptions();
    }

    fSvc.addEventListener("change", () => fillInputOptions());

    function buildPayload() {
      const val = n => (f.elements[n] ? f.elements[n].value.trim() : "");
      const svcTxt = fSvc.selectedOptions[0] ? fSvc.selectedOptions[0].textContent : "";
      const inpTxt = fInp.selectedOptions[0] ? fInp.selectedOptions[0].textContent : "";
      const ndaTxt = fNda && fNda.checked ? (lang === "tr" ? "Evet (Ücretsiz NDA talep ediliyor)" : "Yes (Free NDA requested)") : (lang === "tr" ? "Hayır" : "No");
      const subject = g("firma_adi") + " – " + t("mailsub") + " – " + val("name");
      const body = `${t("f_name")}: ${val("name")}\n${t("f_contact")}: ${val("contact")}\n${t("f_service")}: ${svcTxt}\n${t("f_input")}: ${inpTxt}\nNDA: ${ndaTxt}\n\n${val("message")}`;
      return { name: val("name"), contact: val("contact"), service: svcTxt, inputType: inpTxt, nda: ndaTxt, message: val("message"), subject, body };
    }

    function showMailFallback(p) {
      const to = g("eposta");
      const mailtoUrl = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(p.subject)}&body=${encodeURIComponent(p.body)}`;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(p.subject)}&body=${encodeURIComponent(p.body)}`;
      const outlookUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(to)}&subject=${encodeURIComponent(p.subject)}&body=${encodeURIComponent(p.body)}`;

      mailPanel.innerHTML = `<p>${esc(t("mail_ready"))}</p>
        <div class="m-btns">
          <a class="btn btn-primary btn-sm" href="${esc(gmailUrl)}" target="_blank" rel="noopener">${esc(t("m_gmail"))}</a>
          <a class="btn btn-ghost btn-sm" href="${esc(outlookUrl)}" target="_blank" rel="noopener">${esc(t("m_outlook"))}</a>
          <a class="btn btn-ghost btn-sm" href="${esc(mailtoUrl)}">${esc(t("m_app"))}</a>
          <button type="button" class="btn btn-ghost btn-sm" id="m_copy_btn">${esc(t("m_copy"))}</button>
        </div>`;
      mailPanel.hidden = false;

      const cpBtn = $("#m_copy_btn");
      if (cpBtn) cpBtn.addEventListener("click", () => {
        copyText(`${t("c_mail")}: ${to}\nKonu: ${p.subject}\n\n${p.body}`);
        cpBtn.textContent = t("copied");
        setTimeout(() => { cpBtn.textContent = t("m_copy"); }, 1800);
      });

      /* Varsayılan e-posta uygulamasını güvenli şekilde tetikle */
      try {
        const a = document.createElement("a");
        a.href = mailtoUrl;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } catch (e) {}
    }

    f.addEventListener("submit", async e => {
      e.preventDefault();
      st.className = "status";
      if (f.elements._gotcha && f.elements._gotcha.value) return;
      const p = buildPayload();
      if (!p.name || !p.contact || !p.message) {
        st.textContent = t("f_req");
        st.classList.add("err");
        return;
      }
      const ep = safeUrl(g("form_adresi"));
      if (ep) {
        st.textContent = t("f_sending");
        try {
          const r = await fetch(ep, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ name: p.name, contact: p.contact, service: p.service, inputType: p.inputType, nda: p.nda, message: p.message, _subject: p.subject })
          });
          if (!r.ok) throw new Error(r.status);
          st.textContent = t("f_ok");
          st.classList.add("ok");
          mailPanel.hidden = true;
          f.reset();
          try { sessionStorage.removeItem("meshcad-msg"); } catch (x) {}
        } catch (err) {
          st.textContent = t("f_err");
          st.classList.add("err");
          showMailFallback(p);
        }
      } else {
        st.textContent = "";
        showMailFallback(p);
      }
    });

    const fwa = $("#f_wa");
    if (fwa) fwa.addEventListener("click", () => {
      st.className = "status";
      const p = buildPayload();
      if (!p.name || !p.message) {
        st.textContent = t("f_req");
        st.classList.add("err");
        return;
      }
      window.open(wa(p.body), "_blank", "noopener");
    });
  }

  /* ---------- SAYFA YÜKLEME ---------- */
  const RENDER = { index: pIndex, hizmetler: pHizmetler, fiyatlar: pFiyatlar, araclar: pAraclar, notlar: pNotlar, projeler: pProjeler, hakkimizda: pHakkimizda, iletisim: pIletisim };
  const TITLE = { hizmetler: "nav_hizmetler", fiyatlar: "nav_fiyatlar", araclar: "nav_araclar", notlar: "nav_notlar", projeler: "nav_projeler", hakkimizda: "nav_hakkimizda", iletisim: "nav_iletisim" };

  function render(isSwitch) {
    document.documentElement.lang = lang;
    if (!isSwitch) {
      document.body.insertAdjacentHTML("afterbegin", '<div class="scroll-bar" aria-hidden="true"></div><div class="bg" aria-hidden="true"><div class="bg-grid"></div><canvas id="mesh"></canvas><div class="bg-vig"></div></div>');
      meshBg();
      window.addEventListener("scroll", () => {
        const sb = $(".scroll-bar"), btt = $("#btt");
        const sc = window.scrollY || document.documentElement.scrollTop;
        const dh = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (sb && dh > 0) sb.style.width = Math.min(100, (sc / dh) * 100) + "%";
        if (btt) btt.classList.toggle("show", sc > 360);
      }, { passive: true });
    }
    $("#hdr").innerHTML = header();
    $("#app").innerHTML = (RENDER[page] || pIndex)();
    $("#ftr").innerHTML = footer();
    document.title = page === "index" ? (g("seo_baslik") || g("firma_adi")) : t(TITLE[page]) + " | " + g("firma_adi");
    const md = $('meta[name="description"]');
    if (md && g("seo_aciklama")) md.setAttribute("content", g("seo_aciklama"));
    bindCommon();
    bindExplorer();
    bindQuoteCalculator();
    bindTools();
    bindForm();
    if (!isSwitch && location.hash && !["hizmetler", "araclar"].includes(page)) {
      const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (el) setTimeout(() => el.scrollIntoView(), 30);
    }
  }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem("meshcad-lang", l); } catch (e) {}
    render(true);
  }

  render(false);
})();
