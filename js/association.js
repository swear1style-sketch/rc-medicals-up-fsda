/**
 * UPRCDA Medical Association Official Directory & Bilingual Engine
 */
(function () {
  "use strict";

  const MEMBER_STORES = [
    {
      name: "RC Medicals (Flagship Verified)",
      address: "Shop 14, Patrakarpuram Crossing, Vivek Khand-2, Gomti Nagar",
      district: "Lucknow",
      form20: "UP-LKO-20/2024-08421",
      form21: "UP-LKO-21/2024-08422",
      pharmacist: "Rajesh Chandra Verma",
      regNo: "UPPC-64812",
      type: "Retail",
      updated: "15-12-2026",
      domain: "rcmedicalsup.in",
      href: "index.html"
    },
    {
      name: "Avadh Medicos & Pharmacy",
      address: "18-B, Sapru Marg, Hazratganj",
      district: "Lucknow",
      form20: "UP-LKO-20/2023-04119",
      form21: "UP-LKO-21/2023-04120",
      pharmacist: "Ananya Mishra",
      regNo: "UPPC-71904",
      type: "Retail",
      updated: "14-12-2026",
      domain: "avadhmedicoslko.in",
      href: "template-2.html"
    },
    {
      name: "Gomti Lifecare Hospital Pharmacy",
      address: "In-Patient Block, Vibhuti Khand, Gomti Nagar",
      district: "Lucknow",
      form20: "UP-LKO-20/2022-01984",
      form21: "UP-LKO-21/2022-01985",
      pharmacist: "Dr. Sandeep Srivastava",
      regNo: "UPPC-58210",
      type: "Hospital",
      updated: "15-12-2026",
      domain: "gomtilifecarepharmacy.in",
      href: "template-3.html"
    },
    {
      name: "Kanpur Central Chemist",
      address: "112/44, Swaroop Nagar Main Road",
      district: "Kanpur",
      form20: "UP-KNP-20/2024-11204",
      form21: "UP-KNP-21/2024-11205",
      pharmacist: "Manish Kumar Gupta",
      regNo: "UPPC-61409",
      type: "Retail",
      updated: "13-12-2026",
      domain: "kanpurcentralchemist.in",
      href: "template-4.html"
    },
    {
      name: "Regency Medical Stores (In-Patient)",
      address: "Sarvodaya Nagar Hospital Campus",
      district: "Kanpur",
      form20: "UP-KNP-20/2021-07741",
      form21: "UP-KNP-21/2021-07742",
      pharmacist: "Priya Shukla",
      regNo: "UPPC-69331",
      type: "Hospital",
      updated: "15-12-2026",
      domain: "regencypharmacyknp.in",
      href: "template-6.html"
    },
    {
      name: "Kashi Vishwanath Medical Hall",
      address: "B-31/22, Lanka Crossing, Near BHU Gate",
      district: "Varanasi",
      form20: "UP-VNS-20/2023-05501",
      form21: "UP-VNS-21/2023-05502",
      pharmacist: "Raghvendra Pandey",
      regNo: "UPPC-54908",
      type: "Retail",
      updated: "14-12-2026",
      domain: "kashimedicalhall.in",
      href: "template-5.html"
    },
    {
      name: "Sangam Care Pharmacy",
      address: "24, Mahatma Gandhi Marg, Civil Lines",
      district: "Prayagraj",
      form20: "UP-PRY-20/2024-03182",
      form21: "UP-PRY-21/2024-03183",
      pharmacist: "Neha Chaturvedi",
      regNo: "UPPC-72514",
      type: "Retail",
      updated: "14-12-2026",
      domain: "sangamcarepharmacy.in",
      href: "template-7.html"
    },
    {
      name: "Taj City Medicos",
      address: "Shop 9, Sanjay Place Commercial Complex",
      district: "Agra",
      form20: "UP-AGR-20/2023-06410",
      form21: "UP-AGR-21/2023-06411",
      pharmacist: "Deepak Bansal",
      regNo: "UPPC-60118",
      type: "Retail",
      updated: "12-12-2026",
      domain: "tajcitymedicos.in",
      href: "template-8.html"
    },
    {
      name: "Sector-18 Wellness Pharmacy",
      address: "G-12, Atta Market Road, Sector 18",
      district: "Gautam Buddha Nagar (Noida)",
      form20: "UP-GBN-20/2024-09012",
      form21: "UP-GBN-21/2024-09013",
      pharmacist: "Rohit Sharma",
      regNo: "UPPC-74820",
      type: "Retail",
      updated: "15-12-2026",
      domain: "sector18pharmacy.in",
      href: "index.html"
    },
    {
      name: "Yashoda Nursing Home Pharmacy",
      address: "Nehru Nagar III, Hospital Wing",
      district: "Ghaziabad",
      form20: "UP-GZB-20/2022-04810",
      form21: "UP-GZB-21/2022-04811",
      pharmacist: "Sunita Tomar",
      regNo: "UPPC-66201",
      type: "Hospital",
      updated: "15-12-2026",
      domain: "yashodapharmacygzb.in",
      href: "template-6.html"
    },
    {
      name: "Meerut Cantt Chemists",
      address: "Abu Lane Main Market",
      district: "Meerut",
      form20: "UP-MRT-20/2023-07319",
      form21: "UP-MRT-21/2023-07320",
      pharmacist: "Vivek Rastogi",
      regNo: "UPPC-59442",
      type: "Retail",
      updated: "13-12-2026",
      domain: "meerutcanttchemists.in",
      href: "template-2.html"
    },
    {
      name: "Alambagh Janta Medical Store",
      address: "Near Phoenix Mall Road, Alambagh",
      district: "Lucknow",
      form20: "UP-LKO-20/2024-09155",
      form21: "UP-LKO-21/2024-09156",
      pharmacist: "Imran Siddiqui",
      regNo: "UPPC-70129",
      type: "Retail",
      updated: "14-12-2026",
      domain: "jantamedicallko.in",
      href: "template-4.html"
    }
  ];

  const state = {
    lang: "en",
    search: "",
    city: "all",
    type: "all",
    stores: [...MEMBER_STORES]
  };

  const I18N = {
    en: {
      skip: "Skip to Main Content",
      topGovLine: "Affiliated Pharmacy Transparency Federation · UP FSDA Public Disclosure Initiative",
      btnContrast: "High Contrast",
      kicker: "सत्यमेव जयते · उत्तर प्रदेश खुदरा औषधि विक्रेता महासंघ",
      orgName: "Uttar Pradesh Retail Chemists & Druggists Association (UPRCDA)",
      orgSub: "State Coordination Body & Official Directory of UP FSDA-Compliant Retail & Hospital Pharmacies",
      regBadgeTitle: "UP FSDA TRANSPARENCY CELL",
      regNoLbl: "Soc. Reg. No.:",
      memberCountLbl: "Verified Websites Listed:",
      navHome: "Home",
      navAbout: "About Organisation",
      navCommittee: "Office Bearers",
      navDirectory: "Member Store Websites",
      navGuidelines: "FSDA Policy Guide",
      navEnroll: "Enroll Medical Store",
      noticeBadge: "CIRCULAR / परिपत्र",
      noticeCopy: "UP FSDA Public Disclosure Order active w.e.f. 01-11-2026: All retail medical stores & hospital pharmacies across Uttar Pradesh must operate a public website & counter QR. Member stores may verify their official listing below.",
      statStores: "Member Websites Live",
      statDistricts: "UP Districts Covered",
      statLicenced: "Form 20 / 21 Verified",
      statPvpi: "CDSCO PvPI Helpline",
      aboutHead: "1. About the Association & Public Mandate",
      guideHead: "UP FSDA Compliance Standards",
      commHead: "2. State Executive Committee & Transparency Cell",
      dirHead: "3. Official Directory of Member Medical Store Websites (Uttar Pradesh)",
      dirSearchPh: "Search by Store Name, City, Area, Licence No., or Pharmacist...",
      optAllCities: "All UP Districts",
      optAllTypes: "All Store Types",
      optRetail: "Retail Pharmacy (Form 20/21)",
      optHospital: "Hospital Pharmacy (PTR/PTC)",
      btnReset: "Reset",
      thStore: "Medical Store & Address",
      thDistrict: "District",
      thLicences: "Form 20 / 21 Licence",
      thPharm: "Registered Pharmacist",
      thType: "Type",
      thUpdated: "Stock Updated",
      thWebsite: "Official Website",
      enrollHead: "4. Enroll / Update Member Store Website in UPRCDA Directory",
      btnEnroll: "Submit Directory Listing Request",
      visitBtn: "Visit Official Website ↗",
      retailLbl: "Retail",
      hospLbl: "Hospital (PTR/PTC)"
    },
    hi: {
      skip: "मुख्य सामग्री पर जाएं",
      topGovLine: "संबद्ध फार्मेसी पारदर्शिता महासंघ · यूपी FSDA सार्वजनिक प्रकटीकरण पहल",
      btnContrast: "उच्च कंट्रास्ट",
      kicker: "सत्यमेव जयते · उत्तर प्रदेश खुदरा औषधि विक्रेता महासंघ",
      orgName: "उत्तर प्रदेश खुदरा केमिस्ट एवं ड्रगिस्ट एसोसिएशन (UPRCDA)",
      orgSub: "यूपी FSDA-अनुपालित खुदरा एवं अस्पताल फार्मेसियों की आधिकारिक राज्य निर्देशिका",
      regBadgeTitle: "यूपी FSDA पारदर्शिता प्रकोष्ठ",
      regNoLbl: "पंजीकरण सं.:",
      memberCountLbl: "सत्यापित वेबसाइटें:",
      navHome: "मुख्य पृष्ठ",
      navAbout: "संगठन परिचय",
      navCommittee: "पदाधिकारी",
      navDirectory: "सदस्य स्टोर वेबसाइटें",
      navGuidelines: "FSDA नीति निर्देश",
      navEnroll: "स्टोर पंजीकरण",
      noticeBadge: "परिपत्र / CIRCULAR",
      noticeCopy: "यूपी FSDA सार्वजनिक प्रकटीकरण आदेश 01-11-2026 से लागू: उत्तर प्रदेश के सभी खुदरा मेडिकल स्टोर एवं अस्पताल फार्मेसी के लिए सार्वजनिक वेबसाइट और काउंटर QR अनिवार्य है।",
      statStores: "सदस्य वेबसाइटें लाइव",
      statDistricts: "यूपी जिले शामिल",
      statLicenced: "प्रपत्र 20/21 सत्यापित",
      statPvpi: "CDSCO PvPI हेल्पलाइन",
      aboutHead: "1. संगठन परिचय एवं सार्वजनिक दायित्व",
      guideHead: "यूपी FSDA अनुपालन मानक",
      commHead: "2. राज्य कार्यकारिणी एवं पारदर्शिता प्रकोष्ठ",
      dirHead: "3. सदस्य मेडिकल स्टोर वेबसाइटों की आधिकारिक निर्देशिका (उत्तर प्रदेश)",
      dirSearchPh: "स्टोर नाम, शहर, लाइसेंस नंबर या फार्मासिस्ट खोजें...",
      optAllCities: "सभी यूपी जिले",
      optAllTypes: "सभी प्रकार",
      optRetail: "खुदरा फार्मेसी (प्रपत्र 20/21)",
      optHospital: "अस्पताल फार्मेसी (PTR/PTC)",
      btnReset: "रीसेट",
      thStore: "मेडिकल स्टोर एवं पता",
      thDistrict: "जिला",
      thLicences: "प्रपत्र 20 / 21 लाइसेंस",
      thPharm: "पंजीकृत फार्मासिस्ट",
      thType: "श्रेणी",
      thUpdated: "स्टॉक अपडेट",
      thWebsite: "आधिकारिक वेबसाइट",
      enrollHead: "4. UPRCDA निर्देशिका में नया स्टोर जोड़ें / अपडेट करें",
      btnEnroll: "निर्देशिका पंजीकरण अनुरोध भेजें",
      visitBtn: "आधिकारिक वेबसाइट खोलें ↗",
      retailLbl: "खुदरा",
      hospLbl: "अस्पताल (PTR/PTC)"
    }
  };

  function t(k) {
    return (I18N[state.lang] && I18N[state.lang][k]) || I18N.en[k] || k;
  }

  function escapeHtml(s) {
    return String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  }

  function populateCities() {
    const sel = document.getElementById("dir-city");
    if (!sel) return;
    const cities = Array.from(new Set(state.stores.map((s) => s.district))).sort();
    sel.innerHTML = `<option value="all">${t("optAllCities")}</option>` +
      cities.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    sel.value = state.city;
  }

  function renderDirectory() {
    const tbody = document.getElementById("dir-tbody");
    const empty = document.getElementById("dir-empty");
    const countBadge = document.getElementById("dir-count-badge");
    if (!tbody) return;

    const q = state.search.trim().toLowerCase();
    const filtered = state.stores.filter((s) => {
      if (state.city !== "all" && s.district !== state.city) return false;
      if (state.type !== "all" && s.type !== state.type) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.address.toLowerCase().includes(q) ||
        s.district.toLowerCase().includes(q) ||
        s.form20.toLowerCase().includes(q) ||
        s.form21.toLowerCase().includes(q) ||
        s.pharmacist.toLowerCase().includes(q) ||
        s.domain.toLowerCase().includes(q)
      );
    });

    if (countBadge) countBadge.textContent = `Showing ${filtered.length} of ${state.stores.length} Stores`;
    document.getElementById("total-stores-badge").textContent = String(state.stores.length);
    document.getElementById("stat-total").textContent = String(state.stores.length);

    if (filtered.length === 0) {
      tbody.innerHTML = "";
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    tbody.innerHTML = filtered.map((s) => {
      const isHosp = s.type === "Hospital";
      return `
        <tr>
          <td class="store-name-cell">
            <strong>${escapeHtml(s.name)}</strong>
            <small>${escapeHtml(s.address)}</small>
          </td>
          <td><strong>${escapeHtml(s.district)}</strong></td>
          <td class="mono">
            <div>F-20: ${escapeHtml(s.form20)}</div>
            <div>F-21: ${escapeHtml(s.form21)}</div>
          </td>
          <td>
            <div>${escapeHtml(s.pharmacist)}</div>
            <small class="mono">${escapeHtml(s.regNo)}</small>
          </td>
          <td><span class="type-badge ${isHosp ? "type-hosp" : "type-retail"}">${isHosp ? t("hospLbl") : t("retailLbl")}</span></td>
          <td class="mono">${escapeHtml(s.updated)}</td>
          <td>
            <a href="${escapeHtml(s.href)}" class="visit-link">${t("visitBtn")}</a>
            <span class="visit-domain mono">https://${escapeHtml(s.domain)}</span>
          </td>
        </tr>
      `;
    }).join("");
  }

  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.setAttribute("lang", lang);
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
    populateCities();
    renderDirectory();
  }

  function init() {
    populateCities();
    renderDirectory();

    document.getElementById("dir-search")?.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderDirectory();
    });
    document.getElementById("dir-city")?.addEventListener("change", (e) => {
      state.city = e.target.value;
      renderDirectory();
    });
    document.getElementById("dir-type")?.addEventListener("change", (e) => {
      state.type = e.target.value;
      renderDirectory();
    });
    document.getElementById("dir-reset")?.addEventListener("click", () => {
      state.search = "";
      state.city = "all";
      state.type = "all";
      document.getElementById("dir-search").value = "";
      document.getElementById("dir-city").value = "all";
      document.getElementById("dir-type").value = "all";
      renderDirectory();
    });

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
    dec?.addEventListener("click", () => setSize(12, dec));
    reset?.addEventListener("click", () => setSize(14, reset));
    inc?.addEventListener("click", () => setSize(16, inc));

    const contrast = document.getElementById("contrast-toggle");
    contrast?.addEventListener("click", () => {
      const next = !document.body.classList.contains("high-contrast");
      document.body.classList.toggle("high-contrast", next);
      contrast.setAttribute("aria-pressed", String(next));
      contrast.classList.toggle("is-active", next);
    });

    const menuBtn = document.getElementById("assoc-menu-toggle");
    const navList = document.getElementById("assoc-nav-list");
    menuBtn?.addEventListener("click", () => {
      const open = navList?.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(Boolean(open)));
    });

    const enrollForm = document.getElementById("enroll-form");
    const enrStatus = document.getElementById("enr-status");
    enrollForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const store = document.getElementById("enr-store").value.trim();
      const city = document.getElementById("enr-city").value.trim();
      const lic = document.getElementById("enr-lic").value.trim();
      const phone = document.getElementById("enr-phone").value.trim();
      const consent = document.getElementById("enr-dpdp").checked;

      enrStatus.hidden = false;
      if (!store || !city || !lic || !phone) {
        enrStatus.classList.add("is-error");
        enrStatus.textContent = "Please enter store name, district, Form 20/21 licence number, and contact phone.";
        return;
      }
      if (!consent) {
        enrStatus.classList.add("is-error");
        enrStatus.textContent = "Please confirm the DPDP Rules 2025 consent checkbox.";
        return;
      }
      enrStatus.classList.remove("is-error");
      enrStatus.textContent = `Listing request prepared for "${store}" (${city} · ${lic}). UPRCDA Secretariat verification desk will review and publish your store website link.`;
    });

    // Accessibility popover & DBIM Hero carousel
    const a11yBtn = document.getElementById("a11y-toggle-btn");
    const a11yPop = document.getElementById("a11y-popover");
    a11yBtn?.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (!a11yPop) return;
      a11yPop.hidden = !a11yPop.hidden;
      a11yBtn.setAttribute("aria-expanded", String(!a11yPop.hidden));
    });
    document.addEventListener("click", (ev) => {
      if (a11yPop && !a11yPop.hidden && !a11yPop.contains(ev.target) && ev.target !== a11yBtn) {
        a11yPop.hidden = true;
        a11yBtn?.setAttribute("aria-expanded", "false");
      }
    });

    const slides = [
      {
        kicker: "Official Member Portal Directory for",
        script: "UP Chemists",
        main: "Registry",
        date: "— Effective 1st November, 2026 —",
        cta: "12 Member Store Portals Live · PvPI 1800-180-3024 (Toll-Free)",
        note: "Covering Lucknow, Kanpur, Varanasi, Prayagraj, Agra, Noida, Ghaziabad & Meerut"
      },
      {
        kicker: "Flagship Verified Retail Pharmacy",
        script: "RC Medicals",
        main: "Lucknow",
        date: "— Form 20: UP-LKO-20/2024-08421 · Form 21: UP-LKO-21/2024-08422 —",
        cta: "Weekly Stock Updated: 15-12-2026 · UPPC-64812 & UPPC-71904",
        note: "Patrakarpuram Crossing, Gomti Nagar, Lucknow · Counter QR Ready"
      },
      {
        kicker: "Statewide Hospital & Retail Compliance",
        script: "UP FSDA",
        main: "Circular",
        date: "— Hospital Pharmacies PTR / PTC Deadline: 31st December, 2026 —",
        cta: "Enroll Member Store Website in 1–2 Working Days",
        note: "Zero Login Public Websites · No Online Medicine Cart · DPDP 2025 Compliant"
      }
    ];
    let sIdx = 0;
    const dots = document.querySelectorAll(".dot-btn");
    const showSlide = (n) => {
      sIdx = (n + slides.length) % slides.length;
      const s = slides[sIdx];
      document.getElementById("assoc-kicker").textContent = s.kicker;
      document.getElementById("assoc-script").textContent = s.script;
      document.getElementById("assoc-main").textContent = s.main;
      document.getElementById("assoc-date").textContent = s.date;
      document.getElementById("assoc-cta").textContent = s.cta;
      document.getElementById("assoc-note").textContent = s.note;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === sIdx));
    };
    document.getElementById("assoc-prev")?.addEventListener("click", () => showSlide(sIdx - 1));
    document.getElementById("assoc-next")?.addEventListener("click", () => showSlide(sIdx + 1));
    document.getElementById("assoc-next-mini")?.addEventListener("click", () => showSlide(sIdx + 1));
    dots.forEach((d) => d.addEventListener("click", () => showSlide(Number(d.getAttribute("data-slide")))));

    const anns = [
      "UP FSDA Retail Pharmacy Public Disclosure Active (01-11-2026) · RC Medicals Lucknow Official Portal Verified · Hospital Pharmacies PTR/PTC Deadline 31-12-2026 · PvPI ADR Helpline: 1800-180-3024",
      "Member Store Enrollment Open: Submit Form 20/21 licence & UPPC pharmacist photo to list your store's official website in the UPRCDA directory.",
      "Safety Reminder: All member stores display dual QR standees (Public Stock Portal QR + CDSCO PvPI 1800-180-3024 Side-Effect Reporting QR)."
    ];
    let aIdx = 0;
    document.getElementById("ann-cycle")?.addEventListener("click", () => {
      aIdx = (aIdx + 1) % anns.length;
      const el = document.getElementById("ann-text");
      if (el) el.textContent = anns[aIdx];
    });
  }

  init();
})();
