/**
 * UP Medical Store Compliance Pitch Portal (Hindi Default + English Toggle + A11y + Form)
 */
(function () {
  "use strict";

  const I18N = {
    hi: {
      skip: "मुख्य सामग्री पर जाएं",
      topClarification: "निजी अनुपालन सहायता सेवा · उत्तर प्रदेश FSDA निर्देश (01-11-2026) के अनुरूप वेबसाइट निर्माण",
      btnContrast: "कंट्रास्ट",
      brandLine1: "Medical Dawai Websites · उ.प्र. FSDA अनुपालन सहायता",
      brandLine2: "मेडिकल दवाई वेबसाइट्स (मेडिकल स्टोर व एसोसिएशन पोर्टल)",
      badgeTitle: "01 नवंबर 2026 नियम",
      badgeSub: "खुदरा व अस्पताल फार्मेसी",
      navCta: "वेबसाइट बनवाएं",
      navHome: "मुख्य पृष्ठ",
      navRules: "क्या अनिवार्य है?",
      navDemos: "लाइव डेमो देखें",
      navPlans: "सेवा शुल्क",
      navAssoc: "एसोसिएशन योजना",
      navApply: "संपर्क / आवेदन",
      heroPos: "यूपी FSDA नियम अनुपालन सहायता सेवा (1–2 दिन में तैयार)",
      heroTitle: "मेडिकल स्टोर वेबसाइट एवं काउंटर QR",
      heroSub: "प्रपत्र 20/21 लाइसेंस, फार्मासिस्ट फोटो और साप्ताहिक स्टॉक ऑनलाइन डालें — बिना किसी तकनीकी झंझट के।",
      heroPill: "आप WhatsApp पर स्टॉक Excel भेजें · हम वेबसाइट अपडेट करेंगे",
      btnViewDemos: "तैयार डेमो देखें →",
      btnBookCall: "फ्री डेमो कॉल बुक करें",
      annBadge: "आवश्यक सूचना",
      annText: "01 नवंबर 2026 से यूपी के हर खुदरा मेडिकल स्टोर पर सार्वजनिक वेबसाइट व काउंटर QR आवश्यक · अस्पताल फार्मेसी (PTR/PTC) अंतिम तिथि: 31 दिसंबर 2026",
      st1: "शुरुआती वेबसाइट",
      st2Val: "1–2 दिन",
      st2Lbl: "वेबसाइट लाइव समय",
      st3Val: "5 मिनट",
      st3Lbl: "साप्ताहिक स्टॉक अपडेट",
      st4Lbl: "तैयार स्टोर व संघ पोर्टल",
      sec1Head: "1. यूपी FSDA नियम: वेबसाइट पर क्या होना चाहिए?",
      sec1Tag: "10-सेकंड निरीक्षण तैयार",
      r1Title: "लाइसेंस व पता",
      r1Desc: "प्रपत्र 20 / 21 नंबर, दुकान का नाम व पूरा लाइसेंस पता।",
      r2Title: "पंजीकृत फार्मासिस्ट",
      r2Desc: "सभी शिफ्ट के फार्मासिस्ट का नाम, UPPC नंबर व फोटो।",
      r3Title: "साप्ताहिक स्टॉक",
      r3Desc: "उपलब्ध दवाइयों की सूची और अंतिम अपडेट दिनांक।",
      r4Title: "काउंटर QR स्टैंडी",
      r4Desc: "वेबसाइट QR + PvPI टोल-फ्री (1800-180-3024) स्टैंडी।",
      avoidBar: "सुरक्षा गारंटी (हम कभी नहीं डालते): ऑनलाइन दवा बिक्री (\"Buy Now\") बटन, मरीज़ का पर्चा/डेटा, आधार/पैन, घर का पता, या बीमारी ठीक करने के दावे।",
      sec2Head: "2. तैयार सरकारी-शैली लाइव डेमो देखें",
      sec2Tag: "बिना लॉगिन · मोबाइल फ्रेंडली",
      demoStoreTitle: "खुदरा मेडिकल स्टोर (8 डिज़ाइन)",
      demoStoreDesc: "प्रपत्र 20/21, फार्मासिस्ट कार्ड, खोजने योग्य स्टॉक व प्रिंटेबल QR स्टैंडी।",
      demoAssocTitle: "केमिस्ट एसोसिएशन मुख्य पोर्टल",
      demoAssocDesc: "जिला/राज्य संघ का परिचय एवं अंतर्गत सभी मेडिकल स्टोर वेबसाइटों की आधिकारिक सूची।",
      btnOpenAssoc: "एसोसिएशन पोर्टल खोलें ↗",
      sec3Head: "3. सेवा पैकेज (स्पष्ट एवं किफायती)",
      sec3Tag: "कोई छुपा शुल्क नहीं",
      p1Tag: "बेसिक स्टोर",
      p1f1: "सभी अनिवार्य FSDA विवरण एक पेज पर",
      p1f2: "Excel से दवा स्टॉक सूची",
      p1f3: "काउंटर QR व प्रिंट स्टैंडी फाइल",
      p1f4: "बिना लॉगिन मोबाइल फ्रेंडली पेज",
      p2Tag: "सबसे लोकप्रिय",
      p2f1: "दुकान के नाम से खुद का डोमेन (1 वर्ष)",
      p2f2: "हिन्दी + अंग्रेज़ी भाषा विकल्प",
      p2f3: "स्टॉक सर्च बॉक्स + PvPI QR स्टैंडी",
      p2f4: "प्रथम 3 माह साप्ताहिक अपडेट मुफ्त",
      p3Tag: "अस्पताल फार्मेसी",
      p3f1: "लोकप्रिय प्लान की सभी सुविधाएँ",
      p3f2: "पूर्ण PTR व PTC मूल्य तालिका",
      p3f3: "ब्रांड, जेनेरिक व निर्माता कॉलम",
      p3f4: "साप्ताहिक मूल्य व स्टॉक अपडेट",
      weeklyStrip: "साप्ताहिक स्टॉक अपडेट सेवा: ₹299 – ₹499 / माह — Marg / Vyapar से Excel/CSV WhatsApp पर भेजें, तारीख सहित स्टॉक अपने आप अपडेट होगा।",
      sec4Head: "4. केमिस्ट एसोसिएशन एवं डिस्ट्रीब्यूटर पहल",
      a1: "एसोसिएशन के लिए मुफ़्त/सहयोगी मुख्य पोर्टल व सभी सदस्य दुकानों की डायरेक्टरी।",
      a2: "एक ही प्रारूप में पूरे बाज़ार या जिले के सभी स्टोर 1–2 दिन में ऑनलाइन।",
      a3: "प्रत्येक दुकान के लिए लेमिनेटेड काउंटर QR + PvPI 1800-180-3024 स्टैंडी।",
      sec5Head: "5. अपनी वेबसाइट या डेमो हेतु आवेदन",
      phName: "मेडिकल स्टोर / एसोसिएशन का नाम *",
      phCity: "शहर / जिला (उ.प्र.) *",
      phPhone: "मोबाइल / WhatsApp *",
      optStore: "खुदरा मेडिकल स्टोर (Form 20/21)",
      optHosp: "अस्पताल / नर्सिंग होम फार्मेसी (PTR/PTC)",
      optAssoc: "केमिस्ट एसोसिएशन / समूह",
      dpdpText: "मैं DPDP नियम 2025 के अंतर्गत केवल वेबसाइट डेमो व संपर्क हेतु अपनी जानकारी साझा करने की सहमति देता/देती हूँ।",
      btnSubmit: "आवेदन भेजें (WhatsApp तैयार करें)",
      footLine1: "Medical Dawai Websites (मेडिकल दवाई वेबसाइट्स) · कोई सरकारी विभाग नहीं, यूपी FSDA नियम अनुपालन वेबसाइट निर्माण हेतु स्वतंत्र सेवा",
      footLine2: "संदर्भ: यूपी FSDA सार्वजनिक प्रकटीकरण निर्देश (01 नवंबर 2026) · PvPI टोल-फ्री: 1800-180-3024"
    },
    en: {
      skip: "Skip to Main Content",
      topClarification: "Private Compliance Facilitation Service · Built strictly for UP FSDA (01-11-2026) retail pharmacy rules",
      btnContrast: "Contrast",
      brandLine1: "Medical Dawai Websites · UP FSDA Compliance Support",
      brandLine2: "Medical Dawai Websites (Store & Association Portals)",
      badgeTitle: "01 Nov 2026 Rule",
      badgeSub: "Retail & Hospital Pharmacies",
      navCta: "Get Website",
      navHome: "Home",
      navRules: "Requirements",
      navDemos: "Live Demos",
      navPlans: "Service Plans",
      navAssoc: "Association Offer",
      navApply: "Apply / Contact",
      heroPos: "UP FSDA Website Compliance Service (Live in 1–2 Days)",
      heroTitle: "Medical Store Website & Counter QR",
      heroSub: "Publish Form 20/21 licences, pharmacist photo, and weekly stock online — with zero technical effort.",
      heroPill: "Send weekly stock Excel on WhatsApp · We update your portal",
      btnViewDemos: "View Live Demos →",
      btnBookCall: "Request Free Demo Call",
      annBadge: "IMPORTANT",
      annText: "Public website & counter QR required for UP retail medical stores w.e.f. 01 Nov 2026 · Hospital pharmacies (PTR/PTC) deadline: 31 Dec 2026",
      st1: "Starting Website Plan",
      st2Val: "1–2 Days",
      st2Lbl: "Go-Live Turnaround",
      st3Val: "5 Mins",
      st3Lbl: "Weekly Stock Update",
      st4Lbl: "Ready Store & Assoc. Portals",
      sec1Head: "1. UP FSDA Rule: What Must Go On The Website?",
      sec1Tag: "10-Second Inspection Ready",
      r1Title: "Licence & Address",
      r1Desc: "Form 20 / 21 numbers, exact shop name & licensed address.",
      r2Title: "Registered Pharmacist",
      r2Desc: "Name, UPPC reg. number & clear photo for all shifts.",
      r3Title: "Weekly Stock List",
      r3Desc: "Available medicines list with clear 'Last updated' date.",
      r4Title: "Counter QR Standee",
      r4Desc: "Website QR + PvPI toll-free (1800-180-3024) standee.",
      avoidBar: "Compliance Guardrail (Never Added): No online medicine ordering / cart, no patient records, no Aadhaar/PAN/home address, and no disease-cure claims.",
      sec2Head: "2. Preview Government-Style Live Demos",
      sec2Tag: "No Login · Mobile First",
      demoStoreTitle: "Retail Medical Store (8 Templates)",
      demoStoreDesc: "Form 20/21, pharmacist verification cards, live stock search & printable QR standee.",
      demoAssocTitle: "Chemist Association Portal",
      demoAssocDesc: "Official district/state association showcase listing every member medical store website.",
      btnOpenAssoc: "Open Association Portal ↗",
      sec3Head: "3. Transparent Service Packages",
      sec3Tag: "Zero Hidden Charges",
      p1Tag: "Basic Store",
      p1f1: "All mandatory FSDA details on one page",
      p1f2: "Stock list imported from Excel",
      p1f3: "Counter QR + printable standee file",
      p1f4: "Fast, no-login mobile page",
      p2Tag: "Most Picked",
      p2f1: "Own domain in shop's name (1 year)",
      p2f2: "Hindi + English bilingual toggle",
      p2f3: "Stock search + PvPI QR standee",
      p2f4: "First 3 months weekly updates free",
      p3Tag: "Hospital Pharmacy",
      p3f1: "Everything in Most Picked",
      p3f2: "Complete PTR & PTC price table",
      p3f3: "Brand, generic & manufacturer columns",
      p3f4: "Weekly price & stock refresh",
      weeklyStrip: "Weekly Stock Update Plan: ₹299 – ₹499 / month — Export Excel/CSV from Marg or Vyapar on WhatsApp; we update your site & date.",
      sec4Head: "4. Chemist Associations & Distributors",
      a1: "Dedicated Association Hub listing every affiliated chemist website in one directory.",
      a2: "Standardized rollout across entire markets or districts in 1–2 days per shop.",
      a3: "Laminated dual-QR counter standees (Store URL + PvPI 1800-180-3024).",
      sec5Head: "5. Request Store Website or Association Demo",
      phName: "Medical Store / Association Name *",
      phCity: "City / District (UP) *",
      phPhone: "Mobile / WhatsApp *",
      optStore: "Retail Medical Store (Form 20/21)",
      optHosp: "Hospital / Nursing Home Pharmacy (PTR/PTC)",
      optAssoc: "Chemist Association / Group",
      dpdpText: "I consent under DPDP Rules 2025 to share my contact details solely for website demo and onboarding.",
      btnSubmit: "Prepare Demo Request (WhatsApp)",
      footLine1: "Medical Dawai Websites · Independent UP FSDA compliance website service (not a government department)",
      footLine2: "Reference: UP FSDA Public Disclosure Order (01 Nov 2026) · PvPI Toll-Free: 1800-180-3024"
    }
  };

  function applyLang(lang) {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("data-lang", lang);
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (I18N[lang][k] !== undefined) el.textContent = I18N[lang][k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (I18N[lang][k] !== undefined) el.setAttribute("placeholder", I18N[lang][k]);
    });
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("is-active", b.getAttribute("data-set-lang") === lang);
    });
  }

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.addEventListener("click", () => applyLang(b.getAttribute("data-set-lang")));
  });

  const dec = document.getElementById("font-dec");
  const reset = document.getElementById("font-reset");
  const inc = document.getElementById("font-inc");
  const setSize = (px, btn) => {
    document.documentElement.style.setProperty("--base-size", `${px}px`);
    [dec, reset, inc].forEach((b) => b && b.classList.remove("is-active"));
    btn?.classList.add("is-active");
  };
  dec?.addEventListener("click", () => setSize(13, dec));
  reset?.addEventListener("click", () => setSize(15, reset));
  inc?.addEventListener("click", () => setSize(17, inc));

  const contrast = document.getElementById("contrast-toggle");
  contrast?.addEventListener("click", () => {
    const next = !document.body.classList.contains("high-contrast");
    document.body.classList.toggle("high-contrast", next);
    contrast.setAttribute("aria-pressed", String(next));
    contrast.classList.toggle("is-active", next);
  });

  const menuBtn = document.getElementById("pitch-menu-toggle");
  const navList = document.getElementById("pitch-nav-list");
  menuBtn?.addEventListener("click", () => {
    const open = navList?.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(Boolean(open)));
  });

  const form = document.getElementById("pitch-form");
  const statusEl = document.getElementById("p-status");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("p-name").value.trim();
    const city = document.getElementById("p-city").value.trim();
    const phone = document.getElementById("p-phone").value.trim();
    const type = document.getElementById("p-type").value;
    const ok = document.getElementById("p-dpdp").checked;

    statusEl.hidden = false;
    if (!name || !city || !phone) {
      statusEl.classList.add("is-error");
      statusEl.textContent = "कृपया स्टोर/एसोसिएशन का नाम, शहर और मोबाइल नंबर दर्ज करें।";
      return;
    }
    if (!ok) {
      statusEl.classList.add("is-error");
      statusEl.textContent = "कृपया DPDP नियम 2025 सहमति बॉक्स चुनें।";
      return;
    }
    statusEl.classList.remove("is-error");
    const msg = encodeURIComponent(`नमस्ते Medical Dawai Websites, मैं ${name} (${city}, ${phone}) से हूँ। हमें "${type}" के लिए UP FSDA अनुपालन वेबसाइट डेमो चाहिए।`);
    statusEl.innerHTML = `अनुरोध तैयार है — <a href="https://wa.me/919839042815?text=${msg}" target="_blank" rel="noopener" style="font-weight:700;text-decoration:underline;">WhatsApp पर भेजें ↗</a>`;
  });

  applyLang("hi");
})();
