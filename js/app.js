/**
 * RC Medicals — UP FSDA Government-Style Portal Logic (GIGW / Bilingual / Search / CSV / QR)
 */
(function () {
  "use strict";

  const DATA = window.RC_STORE_DATA;
  const QR = window.RC_QR;

  const state = {
    lang: "en",
    search: "",
    category: "all",
    status: "all",
    medicines: [...DATA.medicines],
    lastUpdated: DATA.lastUpdated,
    fontSize: 14
  };

  const I18N = {
    en: {
      skip: "Skip to Main Content",
      govTopLeft: "उत्तर प्रदेश खुदरा औषधि प्रकटीकरण | UP FSDA Public Compliance Portal",
      btnContrast: "High Contrast",
      storeName: "RC Medicals",
      brandSub: "Licensed Retail Allopathic Pharmacy · Gomti Nagar, Lucknow (Uttar Pradesh)",
      labelForm20: "Form 20:",
      labelForm21: "Form 21:",
      stockUpdatedLabel: "Stock Updated:",
      btnPrintStandee: "Print Counter QR",
      menuLabel: "Menu",
      navHome: "Home",
      navLicence: "Drug Licences & Store Info",
      navPharmacists: "Registered Pharmacists",
      navStock: "Medicine Stock List",
      navStandee: "Counter QR & PvPI",
      navContact: "Address & Enquiry",
      noticeTag: "NOTICE / सूचना",
      noticeText:
        "UP FSDA Retail Pharmacy Public Disclosure Active (w.e.f. 01-11-2026) — Open Access Without Login · Weekly Stock Last Updated: 15-12-2026 · PvPI Adverse Drug Reaction Toll-Free: 1800-180-3024 · Counter Dispensing Only (No Online Sale).",
      heroPanelTitle: "Store Overview & 10-Second FSDA Verification",
      photoCaption: "RC Medicals · Patrakarpuram Crossing, Gomti Nagar, Lucknow (UP)",
      heroLead:
        "RC Medicals is a licensed retail allopathic pharmacy in Lucknow, Uttar Pradesh. In accordance with UP Food Safety & Drug Administration (FSDA) norms, store licence details, registered pharmacists, weekly medicine stock, and PvPI helpline are published here for public inspection without login.",
      labelShopName: "Shop Name (as on Licence)",
      labelHolder: "Licence Holder",
      holderName: "Rajesh Chandra Verma",
      lastUpdatedPrefix: "Last updated on:",
      weeklyBadge: "Weekly",
      lblAddress: "Licensed Shop Address",
      fullAddress: "Shop No. 14, Ground Floor, Patrakarpuram Crossing, Vivek Khand-2, Gomti Nagar, Lucknow, Uttar Pradesh — 226010",
      quickTitle: "Information & Services / त्वरित सेवाएँ",
      qLink1: "1. Search Weekly Medicine Stock (28 Items) →",
      qLink2: "2. View Form 20 & Form 21 Drug Licences →",
      qLink3: "3. Verify Registered Pharmacists (UPPC) →",
      qLink4: "4. Billing Counter QR & PvPI Standee →",
      qLink5: "5. Store Timings, Location & Enquiry →",
      phoneLabel: "Counter Phone:",
      timingsLabel: "Store Timings:",
      timingsVal: "08:00 AM – 11:00 PM (All Days)",
      pvpiLabel: "PvPI ADR Toll-Free:",
      sec1Title: "1. Drug Licences & Store Particulars (Form 20 & Form 21)",
      licenceTableHead: "Official Retail Drug Licences",
      thLicType: "Licence Form",
      thLicNo: "Licence Number",
      thLicScope: "Scope & Validity",
      form20Title: "Form 20 (Retail Allopathic)",
      form20Scope: "General allopathic medicines (Valid upto 31-12-2029)",
      form21Title: "Form 21 (Schedule C & C1)",
      form21Scope: "Biologicals, vaccines & cold-chain stock (Valid upto 31-12-2029)",
      authorityLine: "Monitoring Authority: District Drug Inspector, Food Safety & Drug Administration (FSDA), Lucknow, Uttar Pradesh.",
      mandateTitle: "UP FSDA Public Disclosure Compliance",
      guard1: "Publicly accessible website — no login or mobile app download required.",
      guard2: "No online medicine ordering, shopping cart, or \"Buy Now\" button.",
      guard3: "No Aadhaar, PAN, personal home address, or patient prescription data published.",
      guard4: "No disease-cure claims; Schedule H & H1 medicines dispensed strictly on RMP prescription.",
      op2Title: "Billing strictly within NPPA / DPCO printed MRP with GST invoice.",
      sec2Title: "2. Registered Pharmacists (Uttar Pradesh Pharmacy Council)",
      sec2Desc: "Every shift at RC Medicals is supervised by a qualified pharmacist registered with the Uttar Pradesh Pharmacy Council.",
      sec3Title: "3. Weekly Medicine Stock Register",
      searchPlaceholder: "Search Brand, Generic Salt, or Manufacturer (e.g., Dolo, Paracetamol, Cipla)...",
      clearBtn: "Clear",
      statusFilterLabel: "Availability filter",
      optAllStatus: "All Stock Status",
      optInStock: "In Stock Only",
      optLowStock: "Low Stock",
      stockRuleNote: "Schedule H / H1 drugs require a valid doctor prescription at the counter.",
      thBrand: "Brand Name & Pack",
      thGeneric: "Generic / Salt Name",
      thManufacturer: "Manufacturer",
      thSchedule: "Category & Schedule",
      thMrp: "MRP (₹)",
      thStatus: "Status",
      emptyStockTitle: "No medicines matched your search.",
      emptyStockSub: "Call +91 522-408-7291 or WhatsApp our counter desk to confirm availability.",
      resetFilters: "Reset Filters",
      drawerSummary: "Weekly Billing CSV Sync & Retail vs. Hospital Pharmacy Rule",
      drawerP1:
        "Under UP FSDA rules, retail stores display licence, registered pharmacist photo & reg. no., weekly stock list, and counter QR. Hospital / in-patient pharmacies additionally publish purchase price (PTR) and selling price (PTC). Stock is synced weekly from store billing software (Marg / Vyapar CSV).",
      btnDownloadCsv: "Download Current Stock CSV",
      btnPreviewCsv: "Upload / Preview Weekly CSV",
      sec4Title: "4. Billing Counter QR Code & PvPI Side-Effect Standee",
      sec4Desc:
        "Displayed at the RC Medicals billing counter for instant scanning by patients and District Drug Inspectors, alongside the mandatory CDSCO Pharmacovigilance (PvPI) helpline.",
      standeeAddr: "Patrakarpuram Crossing, Gomti Nagar, Lucknow, UP · Form 20: UP-LKO-20/2024-08421 · Form 21: UP-LKO-21/2024-08422",
      standeeBadge: "BILLING COUNTER NOTICE",
      qr1Tag: "UP FSDA Public Website",
      qr1Title: "Scan for Licence, Pharmacist & Stock",
      qr1Note: "Opens without login or app download.",
      qr2Tag: "CDSCO · PvPI Mandate",
      qr2Title: "Report Medicine Side Effects (ADR)",
      qr2Note: "Pharmacovigilance Programme of India (IPC Ghaziabad).",
      standeeFootLeft: "Pharmacists: Rajesh Chandra Verma (UPPC-64812) · Ananya Mishra (UPPC-71904)",
      standeeFootRight: "Hours: 08:00 AM – 11:00 PM · +91 522-408-7291",
      btnPrintA4: "Print A4 Counter Standee",
      standeeTip: "Prints a clean single-page dual-QR notice for lamination at the billing counter.",
      sec5Title: "5. Store Address, Timings & Counter Availability Enquiry",
      visitHead: "Visit RC Medicals",
      lblDirections: "Directions",
      btnMaps: "Open Location in Google Maps ↗",
      counterOnlyNotice:
        "Note: We do not accept online orders or ship medicines via e-commerce checkout. All medicines are dispensed over the licensed counter.",
      enquiryTitle: "Check Medicine Availability (Before Visiting)",
      enquirySub: "Ask only about stock availability. Do not enter prescriptions, patient names, or personal health records.",
      lblYourName: "Your Name *",
      phName: "e.g., Amit Kumar",
      lblMobile: "Mobile Number *",
      lblMedName: "Medicine Name & Strength *",
      phMed: "e.g., Telma 40 / Glycomet-GP 1",
      dpdpConsent:
        "I consent to RC Medicals using my name and mobile number solely to reply regarding counter stock availability, in accordance with India's Digital Personal Data Protection (DPDP) Rules 2025.",
      btnSendEnquiry: "Prepare Counter Enquiry",
      btnWhatsappDirect: "WhatsApp Counter Desk",
      footerOwned:
        "Content Owned & Maintained by RC Medicals, Shop No. 14, Patrakarpuram Crossing, Gomti Nagar, Lucknow, Uttar Pradesh — 226010.",
      footerDisclaimer:
        "Statutory Disclosure Notice: Published in compliance with Uttar Pradesh FSDA public disclosure directions for retail medical stores (Form 20: UP-LKO-20/2024-08421, Form 21: UP-LKO-21/2024-08422). No online medicine sales, no Aadhaar/PAN/home address or patient data published, and no disease-cure claims.",
      allCategories: "All Categories",
      inStockLabel: "In Stock",
      lowStockLabel: "Low Stock",
      verifiedPill: "UPPC Verified",
      regLabel: "UPPC Reg. No.",
      councilLabel: "Council",
      shiftLabel: "Duty Shift",
      showingPrefix: "Showing",
      showingOf: "of",
      showingSuffix: "formulations"
    },
    hi: {
      skip: "मुख्य सामग्री पर जाएं",
      govTopLeft: "उत्तर प्रदेश खुदरा औषधि प्रकटीकरण | यूपी FSDA सार्वजनिक पोर्टल",
      btnContrast: "उच्च कंट्रास्ट",
      storeName: "आर.सी. मेडिकल्स (RC Medicals)",
      brandSub: "लाइसेंस प्राप्त खुदरा एलोपैथिक फार्मेसी · गोमती नगर, लखनऊ (उत्तर प्रदेश)",
      labelForm20: "प्रपत्र 20:",
      labelForm21: "प्रपत्र 21:",
      stockUpdatedLabel: "स्टॉक अपडेट:",
      btnPrintStandee: "काउंटर QR प्रिंट करें",
      menuLabel: "मेनू",
      navHome: "मुख्य पृष्ठ",
      navLicence: "लाइसेंस एवं स्टोर विवरण",
      navPharmacists: "पंजीकृत फार्मासिस्ट",
      navStock: "दवा स्टॉक सूची",
      navStandee: "काउंटर QR एवं PvPI",
      navContact: "पता एवं पूछताछ",
      noticeTag: "सूचना / NOTICE",
      noticeText:
        "यूपी FSDA खुदरा फार्मेसी सार्वजनिक प्रकटीकरण लागू (01-11-2026 से) — बिना लॉगिन खुला पोर्टल · साप्ताहिक स्टॉक अंतिम अपडेट: 15-12-2026 · PvPI टोल-फ्री हेल्पलाइन: 1800-180-3024 · केवल काउंटर से वितरण।",
      heroPanelTitle: "स्टोर विवरण एवं त्वरित FSDA सत्यापन",
      photoCaption: "आर.सी. मेडिकल्स · पत्रकारपुरम चौराहा, गोमती नगर, लखनऊ (उ.प्र.)",
      heroLead:
        "आर.सी. मेडिकल्स, लखनऊ (उत्तर प्रदेश) में एक लाइसेंस प्राप्त खुदरा एलोपैथिक मेडिकल स्टोर है। यूपी FSDA के निर्देशानुसार दुकान का लाइसेंस, पंजीकृत फार्मासिस्ट, साप्ताहिक स्टॉक और PvPI हेल्पलाइन यहाँ बिना लॉगिन उपलब्ध हैं।",
      labelShopName: "दुकान का नाम (लाइसेंस अनुसार)",
      labelHolder: "लाइसेंस धारक",
      holderName: "राजेश चंद्र वर्मा",
      lastUpdatedPrefix: "अंतिम अपडेट दिनांक:",
      weeklyBadge: "साप्ताहिक",
      lblAddress: "लाइसेंस प्राप्त दुकान पता",
      fullAddress: "दुकान संख्या 14, भूतल, पत्रकारपुरम चौराहा, विवेक खंड-2, गोमती नगर, लखनऊ, उत्तर प्रदेश — 226010",
      quickTitle: "त्वरित सेवाएँ / Information & Services",
      qLink1: "1. साप्ताहिक दवा स्टॉक खोजें (28 दवाइयाँ) →",
      qLink2: "2. प्रपत्र 20 एवं 21 औषधि लाइसेंस देखें →",
      qLink3: "3. पंजीकृत फार्मासिस्ट सत्यापित करें (UPPC) →",
      qLink4: "4. बिलिंग काउंटर QR एवं PvPI स्टैंडी →",
      qLink5: "5. स्टोर समय, पता एवं उपलब्धता पूछताछ →",
      phoneLabel: "काउंटर फ़ोन:",
      timingsLabel: "स्टोर समय:",
      timingsVal: "सुबह 08:00 – रात 11:00 बजे (प्रतिदिन)",
      pvpiLabel: "PvPI टोल-फ्री:",
      sec1Title: "1. औषधि लाइसेंस एवं स्टोर विवरण (प्रपत्र 20 एवं प्रपत्र 21)",
      licenceTableHead: "आधिकारिक खुदरा औषधि लाइसेंस",
      thLicType: "लाइसेंस प्रपत्र",
      thLicNo: "लाइसेंस संख्या",
      thLicScope: "क्षेत्र एवं वैधता",
      form20Title: "प्रपत्र 20 (खुदरा एलोपैथिक)",
      form20Scope: "सामान्य एलोपैथिक दवाइयाँ (वैधता 31-12-2029 तक)",
      form21Title: "प्रपत्र 21 (अनुसूची C एवं C1)",
      form21Scope: "बायोलॉजिकल्स, वैक्सीन एवं कोल्ड-चेन स्टॉक (वैधता 31-12-2029 तक)",
      authorityLine: "निरीक्षण प्राधिकरण: जिला औषधि निरीक्षक, खाद्य सुरक्षा एवं औषधि प्रशासन (FSDA), लखनऊ, उत्तर प्रदेश।",
      mandateTitle: "यूपी FSDA सार्वजनिक प्रकटीकरण अनुपालन",
      guard1: "सार्वजनिक वेबसाइट — कोई लॉगिन या मोबाइल ऐप आवश्यक नहीं।",
      guard2: "कोई ऑनलाइन दवा ऑर्डर, शॉपिंग कार्ट या 'Buy Now' बटन नहीं।",
      guard3: "कोई आधार, पैन, निजी घर का पता या मरीज़ का पर्चा प्रकाशित नहीं।",
      guard4: "रोग ठीक करने का कोई दावा नहीं; अनुसूची H/H1 दवाइयाँ केवल डॉक्टर के पर्चे पर।",
      op2Title: "NPPA / DPCO मुद्रित MRP के भीतर जीएसटी बिलिंग।",
      sec2Title: "2. पंजीकृत फार्मासिस्ट (उत्तर प्रदेश फार्मेसी काउंसिल)",
      sec2Desc: "आर.सी. मेडिकल्स में प्रत्येक शिफ्ट की देखरेख उत्तर प्रदेश फार्मेसी काउंसिल से पंजीकृत फार्मासिस्ट द्वारा की जाती है।",
      sec3Title: "3. साप्ताहिक दवा स्टॉक रजिस्टर",
      searchPlaceholder: "ब्रांड, सॉल्ट (जेनेरिक) या कंपनी खोजें (जैसे Dolo, Paracetamol, Cipla)...",
      clearBtn: "हटाएं",
      statusFilterLabel: "उपलब्धता फ़िल्टर",
      optAllStatus: "सभी स्टॉक स्थिति",
      optInStock: "केवल उपलब्ध",
      optLowStock: "कम स्टॉक",
      stockRuleNote: "अनुसूची H / H1 दवाइयों के लिए काउंटर पर वैध डॉक्टर का पर्चा आवश्यक है।",
      thBrand: "ब्रांड नाम एवं पैक",
      thGeneric: "जेनेरिक / सॉल्ट नाम",
      thManufacturer: "निर्माता कंपनी",
      thSchedule: "श्रेणी एवं अनुसूची",
      thMrp: "MRP (₹)",
      thStatus: "स्थिति",
      emptyStockTitle: "आपकी खोज से कोई दवा नहीं मिली।",
      emptyStockSub: "उपलब्धता जानने के लिए +91 522-408-7291 पर कॉल या व्हाट्सएप करें।",
      resetFilters: "रीसेट करें",
      drawerSummary: "साप्ताहिक बिलिंग CSV सिंक एवं खुदरा बनाम अस्पताल नियम",
      drawerP1:
        "यूपी FSDA नियम के अनुसार खुदरा स्टोर अपना लाइसेंस, फार्मासिस्ट विवरण, साप्ताहिक स्टॉक और काउंटर QR दिखाते हैं। अस्पताल फार्मेसी इसके अतिरिक्त PTR और PTC भी प्रदर्शित करती हैं।",
      btnDownloadCsv: "वर्तमान स्टॉक CSV डाउनलोड करें",
      btnPreviewCsv: "नया साप्ताहिक CSV अपलोड/प्रीव्यू करें",
      sec4Title: "4. बिलिंग काउंटर QR कोड एवं PvPI साइड-इफेक्ट स्टैंडी",
      sec4Desc: "बिलिंग काउंटर पर ग्राहकों और औषधि निरीक्षकों के स्कैन करने हेतु वेबसाइट QR एवं अनिवार्य PvPI टोल-फ्री हेल्पलाइन।",
      standeeAddr: "पत्रकारपुरम चौराहा, गोमती नगर, लखनऊ, उ.प्र. · प्रपत्र 20: UP-LKO-20/2024-08421 · प्रपत्र 21: UP-LKO-21/2024-08422",
      standeeBadge: "बिलिंग काउंटर सूचना",
      qr1Tag: "यूपी FSDA सार्वजनिक पोर्टल",
      qr1Title: "लाइसेंस, फार्मासिस्ट और स्टॉक हेतु स्कैन करें",
      qr1Note: "बिना लॉगिन या ऐप के तुरंत खुलता है।",
      qr2Tag: "CDSCO · PvPI राष्ट्रीय निर्देश",
      qr2Title: "दवा के दुष्प्रभाव (ADR) की रिपोर्ट करें",
      qr2Note: "फार्माकोविजिलेंस प्रोग्राम ऑफ इंडिया (IPC गाजियाबाद)।",
      standeeFootLeft: "फार्मासिस्ट: राजेश चंद्र वर्मा (UPPC-64812) · अनन्या मिश्रा (UPPC-71904)",
      standeeFootRight: "समय: 08:00 AM – 11:00 PM · +91 522-408-7291",
      btnPrintA4: "A4 काउंटर स्टैंडी प्रिंट करें",
      standeeTip: "बिलिंग काउंटर पर रखने हेतु एक पेज का साफ़ A4 ड्यूल-QR नोटिस प्रिंट होता है।",
      sec5Title: "5. स्टोर पता, समय एवं काउंटर उपलब्धता पूछताछ",
      visitHead: "आर.सी. मेडिकल्स आएं",
      lblDirections: "दिशा-निर्देश",
      btnMaps: "Google Maps में लोकेशन खोलें ↗",
      counterOnlyNotice: "नोट: हम ऑनलाइन ऑर्डर या होम डिलीवरी नहीं करते। सभी दवाइयाँ केवल काउंटर से दी जाती हैं।",
      enquiryTitle: "आने से पहले दवा की उपलब्धता पूछें",
      enquirySub: "केवल स्टॉक उपलब्धता पूछें। कृपया पर्चा, मरीज़ का नाम या स्वास्थ्य विवरण न लिखें।",
      lblYourName: "आपका नाम *",
      phName: "जैसे, अमित कुमार",
      lblMobile: "मोबाइल नंबर *",
      lblMedName: "दवा का नाम एवं स्ट्रेंथ *",
      phMed: "जैसे, Telma 40 / Glycomet-GP 1",
      dpdpConsent:
        "मैं सहमत हूँ कि आर.सी. मेडिकल्स DPDP नियम 2025 के अनुसार केवल काउंटर स्टॉक उपलब्धता बताने हेतु मेरे नाम व मोबाइल नंबर का उपयोग कर सकता है।",
      btnSendEnquiry: "काउंटर पूछताछ तैयार करें",
      btnWhatsappDirect: "व्हाट्सएप काउंटर डेस्क",
      footerOwned:
        "सामग्री स्वामित्व एवं रखरखाव: आर.सी. मेडिकल्स, दुकान संख्या 14, पत्रकारपुरम चौराहा, गोमती नगर, लखनऊ, उत्तर प्रदेश — 226010।",
      footerDisclaimer:
        "वैधानिक सूचना: उत्तर प्रदेश FSDA के खुदरा मेडिकल स्टोर प्रकटीकरण निर्देशानुसार प्रकाशित (प्रपत्र 20: UP-LKO-20/2024-08421, प्रपत्र 21: UP-LKO-21/2024-08422)। कोई ऑनलाइन बिक्री, आधार/पैन/निजी पता या मरीज़ डेटा नहीं।",
      allCategories: "सभी श्रेणियाँ",
      inStockLabel: "उपलब्ध",
      lowStockLabel: "कम स्टॉक",
      verifiedPill: "UPPC सत्यापित",
      regLabel: "UPPC पंजीकरण सं.",
      councilLabel: "काउंसिल",
      shiftLabel: "शिफ्ट समय",
      showingPrefix: "प्रदर्शित:",
      showingOf: "में से",
      showingSuffix: "दवाइयाँ"
    }
  };

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  }

  function renderQRs() {
    const storeQr = document.getElementById("standee-store-qr");
    const pvpiQr = document.getElementById("standee-pvpi-qr");
    if (storeQr) {
      storeQr.innerHTML = QR.renderQRSVG(DATA.publicUrl, {
        fg: "#142e1f",
        bg: "#ffffff",
        quiet: 2,
        ariaLabel: "QR code for RC Medicals UP FSDA public website"
      });
    }
    if (pvpiQr) {
      pvpiQr.innerHTML = QR.renderQRSVG(DATA.pvpiUrl, {
        fg: "#6d480a",
        bg: "#ffffff",
        quiet: 2,
        ariaLabel: "QR code for PvPI Adverse Drug Reaction portal"
      });
    }
  }

  function renderPharmacists() {
    const grid = document.getElementById("pharmacist-grid");
    if (!grid) return;
    grid.innerHTML = DATA.pharmacists
      .map((p) => {
        const name = p.name[state.lang] || p.name.en;
        const qual = state.lang === "hi" ? p.qualificationHi : p.qualification;
        const council = p.council[state.lang] || p.council.en;
        const shift = p.shift[state.lang] || p.shift.en;
        return `
          <article class="pharmacist-card">
            <div class="pharmacist-photo-wrap">
              <img src="${p.photo}" alt="${name}" loading="lazy" width="240" height="320">
            </div>
            <div>
              <span class="pharmacist-verified-pill">✓ ${t("verifiedPill")}</span>
              <h3 class="pharmacist-name">${name}</h3>
              <p class="pharmacist-qual">${qual}</p>
              <div class="pharmacist-meta">
                <div class="pharmacist-meta-row">
                  <span>${t("regLabel")}</span>
                  <span class="reg-badge mono">${p.regNumber}</span>
                </div>
                <div class="pharmacist-meta-row">
                  <span>${t("councilLabel")}</span>
                  <strong>${council}</strong>
                </div>
                <div class="pharmacist-meta-row">
                  <span>${t("shiftLabel")}</span>
                  <strong>${shift}</strong>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderCategories() {
    const wrap = document.getElementById("category-chips");
    if (!wrap) return;
    const cats = new Map();
    cats.set("all", t("allCategories"));
    for (const m of state.medicines) {
      if (!cats.has(m.category)) {
        cats.set(m.category, state.lang === "hi" && m.categoryHi ? m.categoryHi : m.category);
      }
    }
    wrap.innerHTML = Array.from(cats.entries())
      .map(([key, label]) => {
        const active = state.category === key ? "is-active" : "";
        return `<button type="button" class="cat-chip ${active}" data-cat="${key}" role="tab" aria-selected="${state.category === key}">${label}</button>`;
      })
      .join("");

    wrap.querySelectorAll(".cat-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.getAttribute("data-cat");
        renderCategories();
        renderStockTable();
      });
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function renderStockTable() {
    const tbody = document.getElementById("stock-tbody");
    const emptyEl = document.getElementById("stock-empty");
    const countEl = document.getElementById("stock-count");
    if (!tbody) return;

    const q = state.search.trim().toLowerCase();
    const filtered = state.medicines.filter((m) => {
      const catOk = state.category === "all" || m.category === state.category;
      const statusOk = state.status === "all" || m.status === state.status;
      if (!catOk || !statusOk) return false;
      if (!q) return true;
      return (
        m.brand.toLowerCase().includes(q) ||
        m.generic.toLowerCase().includes(q) ||
        m.manufacturer.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        (m.categoryHi && m.categoryHi.toLowerCase().includes(q))
      );
    });

    if (countEl) {
      countEl.textContent = `${t("showingPrefix")} ${filtered.length} ${t("showingOf")} ${state.medicines.length} ${t("showingSuffix")}`;
    }

    if (filtered.length === 0) {
      tbody.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    tbody.innerHTML = filtered
      .map((m) => {
        const isInStock = m.status === "In Stock";
        const statusClass = isInStock ? "in-stock" : "low-stock";
        const statusLabel = isInStock ? t("inStockLabel") : t("lowStockLabel");
        const catDisplay = state.lang === "hi" && m.categoryHi ? m.categoryHi : m.category;
        const isRx = m.schedule !== "OTC";

        return `
          <tr>
            <td>
              <span class="med-brand">${escapeHtml(m.brand)}</span>
              <span class="med-pack">${escapeHtml(m.pack)}</span>
            </td>
            <td>${escapeHtml(m.generic)}</td>
            <td>${escapeHtml(m.manufacturer)}</td>
            <td>
              <div>${escapeHtml(catDisplay)}</div>
              <span class="sched-pill ${isRx ? "is-rx" : ""}">${escapeHtml(m.schedule)}</span>
            </td>
            <td class="num-col mono">₹${escapeHtml(m.mrp)}</td>
            <td>
              <span class="status-badge ${statusClass}">${escapeHtml(statusLabel)}</span>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function applyLanguage(lang) {
    state.lang = lang;
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("data-lang", lang);

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (I18N[lang][key] !== undefined) el.textContent = I18N[lang][key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (I18N[lang][key] !== undefined) el.setAttribute("placeholder", I18N[lang][key]);
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderPharmacists();
    renderCategories();
    renderStockTable();
  }

  function updateDatesUI() {
    ["ribbon-updated-date", "hero-updated-date", "stock-updated-date", "footer-updated-date"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = state.lastUpdated;
    });
  }

  function parseCsvLine(line) {
    const out = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === "," && !inQuotes) {
        out.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  }

  function initAccessibilityBar() {
    const dec = document.getElementById("font-dec");
    const reset = document.getElementById("font-reset");
    const inc = document.getElementById("font-inc");
    const contrast = document.getElementById("contrast-toggle");

    const setSize = (px, activeBtn) => {
      state.fontSize = px;
      document.documentElement.style.setProperty("--base-size", `${px}px`);
      [dec, reset, inc].forEach((b) => b && b.classList.remove("is-active"));
      if (activeBtn) activeBtn.classList.add("is-active");
    };

    dec?.addEventListener("click", () => setSize(12, dec));
    reset?.addEventListener("click", () => setSize(14, reset));
    inc?.addEventListener("click", () => setSize(16, inc));

    contrast?.addEventListener("click", () => {
      const next = !document.body.classList.contains("high-contrast");
      document.body.classList.toggle("high-contrast", next);
      contrast.setAttribute("aria-pressed", String(next));
      contrast.classList.toggle("is-active", next);
    });
  }

  function initEvents() {
    initAccessibilityBar();

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-set-lang")));
    });

    const searchInput = document.getElementById("stock-search");
    const clearBtn = document.getElementById("search-clear");
    const statusSelect = document.getElementById("status-filter");
    const resetBtn = document.getElementById("reset-filters");

    searchInput?.addEventListener("input", (e) => {
      state.search = e.target.value;
      if (clearBtn) clearBtn.hidden = !state.search;
      renderStockTable();
    });

    clearBtn?.addEventListener("click", () => {
      state.search = "";
      if (searchInput) searchInput.value = "";
      clearBtn.hidden = true;
      renderStockTable();
      searchInput?.focus();
    });

    statusSelect?.addEventListener("change", (e) => {
      state.status = e.target.value;
      renderStockTable();
    });

    resetBtn?.addEventListener("click", () => {
      state.search = "";
      state.category = "all";
      state.status = "all";
      if (searchInput) searchInput.value = "";
      if (clearBtn) clearBtn.hidden = true;
      if (statusSelect) statusSelect.value = "all";
      renderCategories();
      renderStockTable();
    });

    ["open-standee-print", "print-standee-btn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", () => window.print());
    });

    document.getElementById("download-sample-csv")?.addEventListener("click", () => {
      const headers = ["Brand", "Generic", "Manufacturer", "Category", "Pack", "Schedule", "MRP", "Status"];
      const rows = state.medicines.map((m) =>
        [m.brand, m.generic, m.manufacturer, m.category, m.pack, m.schedule, m.mrp, m.status]
          .map((v) => `"${String(v).replaceAll('"', '""')}"`)
          .join(",")
      );
      const blob = new Blob([[headers.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `RC_Medicals_Stock_${state.lastUpdated}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    });

    const csvInput = document.getElementById("csv-preview-input");
    const csvFeedback = document.getElementById("csv-feedback");
    csvInput?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const lines = String(reader.result || "").split(/\r?\n/).filter((l) => l.trim());
        if (lines.length < 2) {
          if (csvFeedback) csvFeedback.textContent = "CSV appears empty.";
          return;
        }
        const parsed = [];
        for (let i = 1; i < lines.length; i++) {
          const cols = parseCsvLine(lines[i]);
          if (cols.length < 2 || !cols[0]) continue;
          parsed.push({
            brand: cols[0],
            generic: cols[1] || "—",
            manufacturer: cols[2] || "—",
            category: cols[3] || "General",
            pack: cols[4] || "Standard Pack",
            schedule: cols[5] || "OTC",
            mrp: cols[6] || "0.00",
            status: cols[7] === "Low Stock" ? "Low Stock" : "In Stock"
          });
        }
        if (parsed.length > 0) {
          const now = new Date();
          state.medicines = parsed;
          state.category = "all";
          state.lastUpdated = `${String(now.getDate()).padStart(2, "0")}-${String(now.getMonth() + 1).padStart(2, "0")}-${now.getFullYear()}`;
          updateDatesUI();
          renderCategories();
          renderStockTable();
          if (csvFeedback) csvFeedback.textContent = `Loaded ${parsed.length} items from ${file.name} (${state.lastUpdated}).`;
        }
      };
      reader.readAsText(file);
    });

    const form = document.getElementById("enquiry-form");
    const formStatus = document.getElementById("form-status");
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!formStatus) return;
      const name = document.getElementById("enq-name").value.trim();
      const phone = document.getElementById("enq-phone").value.trim();
      const med = document.getElementById("enq-med").value.trim();
      const consent = document.getElementById("dpdp-checkbox").checked;

      formStatus.hidden = false;
      if (!name || !phone || !med) {
        formStatus.classList.add("is-error");
        formStatus.textContent = state.lang === "hi" ? "कृपया नाम, मोबाइल और दवा का नाम भरें।" : "Please fill in your name, mobile number, and medicine name.";
        return;
      }
      if (!consent) {
        formStatus.classList.add("is-error");
        formStatus.textContent = state.lang === "hi" ? "कृपया DPDP नियम 2025 सहमति चुनें।" : "Please tick the DPDP Rules 2025 consent checkbox.";
        return;
      }
      formStatus.classList.remove("is-error");
      const msg = encodeURIComponent(`Namaste RC Medicals, my name is ${name} (${phone}). Please confirm counter availability for: ${med}`);
      const waUrl = `https://wa.me/919839042815?text=${msg}`;
      formStatus.innerHTML =
        state.lang === "hi"
          ? `पूछताछ तैयार है (डेटा सहेजा नहीं गया) — <a href="${waUrl}" target="_blank" rel="noopener noreferrer">व्हाट्सएप पर भेजें ↗</a>`
          : `Enquiry prepared (no data stored on server) — <a href="${waUrl}" target="_blank" rel="noopener noreferrer">Send via WhatsApp ↗</a>`;
    });

    const menuBtn = document.getElementById("mobile-menu-toggle");
    const navList = document.getElementById("gov-nav-list");
    menuBtn?.addEventListener("click", () => {
      const open = navList?.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(Boolean(open)));
    });
    navList?.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navList.classList.remove("is-open");
        menuBtn?.setAttribute("aria-expanded", "false");
      });
    });
  }

  updateDatesUI();
  renderQRs();
  applyLanguage("en");
  initEvents();
})();
