/**
 * RC Medicals — Official UP FSDA Public Disclosure Data
 * Update `lastUpdated` and `medicines` weekly (every Sunday/Monday) from billing export (Marg / Vyapar CSV).
 *
 * COMPLIANCE GUARDRAILS (UP FSDA Mandate + DPDP Rules 2025):
 * - No online ordering / cart / "Buy now" buttons.
 * - No Aadhaar, PAN, or personal home addresses.
 * - No patient data, prescriptions, or disease "cure" claims.
 */

window.RC_STORE_DATA = {
  lastUpdated: "15-12-2026",
  lastUpdatedISO: "2026-12-15",
  effectivePolicyDate: "01-11-2026",
  publicUrl: "https://rcmedicalsup.in",
  pvpiUrl: "https://pvpi.ipc.gov.in",
  pvpiTollFree: "1800-180-3024",

  store: {
    name: {
      en: "RC Medicals",
      hi: "आर.सी. मेडिकल्स (RC Medicals)"
    },
    legalSubtitle: {
      en: "Licensed Retail Allopathic Pharmacy · Uttar Pradesh",
      hi: "लाइसेंस प्राप्त खुदरा एलोपैथिक फार्मेसी · उत्तर प्रदेश"
    },
    licenceHolder: {
      en: "Rajesh Chandra Verma",
      hi: "राजेश चंद्र वर्मा"
    },
    licences: [
      {
        form: "Form 20 (Retail Drug Licence)",
        formHi: "प्रपत्र 20 (खुदरा औषधि लाइसेंस)",
        number: "UP-LKO-20/2024-08421",
        validUpto: "31-12-2029"
      },
      {
        form: "Form 21 (Schedule C & C1 Retail)",
        formHi: "प्रपत्र 21 (अनुसूची C एवं C1 खुदरा)",
        number: "UP-LKO-21/2024-08422",
        validUpto: "31-12-2029"
      }
    ],
    licensedAddress: {
      en: "Shop No. 14, Ground Floor, Patrakarpuram Crossing, Vivek Khand-2, Gomti Nagar, Lucknow, Uttar Pradesh — 226010",
      hi: "दुकान संख्या 14, भूतल, पत्रकारपुरम चौराहा, विवेक खंड-2, गोमती नगर, लखनऊ, उत्तर प्रदेश — 226010"
    },
    district: {
      en: "Lucknow, Uttar Pradesh",
      hi: "लखनऊ, उत्तर प्रदेश"
    },
    authority: {
      en: "Food Safety & Drug Administration (FSDA), Uttar Pradesh",
      hi: "खाद्य सुरक्षा एवं औषधि प्रशासन (FSDA), उत्तर प्रदेश"
    },
    timings: {
      en: "08:00 AM – 11:00 PM · Open All 7 Days",
      hi: "सुबह 08:00 – रात 11:00 बजे · सातों दिन खुला"
    },
    phone: "+91 522-408-7291",
    whatsapp: "+91 98390 42815",
    whatsappHref: "https://wa.me/919839042815?text=Namaste%20RC%20Medicals%2C%20I%20would%20like%20to%20confirm%20counter%20availability%20for%20a%20medicine.",
    email: "care@rcmedicalsup.in",
    mapsHref: "https://maps.google.com/?q=Patrakarpuram+Crossing+Gomti+Nagar+Lucknow+226010"
  },

  pharmacists: [
    {
      name: {
        en: "Rajesh Chandra Verma",
        hi: "राजेश चंद्र वर्मा"
      },
      qualification: "B.Pharm · Lead Registered Pharmacist",
      qualificationHi: "बी.फार्मा · प्रमुख पंजीकृत फार्मासिस्ट",
      regNumber: "UPPC-64812",
      council: {
        en: "Uttar Pradesh Pharmacy Council",
        hi: "उत्तर प्रदेश फार्मेसी काउंसिल"
      },
      shift: {
        en: "Morning & Day Shift · 08:00 AM – 04:00 PM",
        hi: "प्रातः एवं दिवस पाली · 08:00 AM – 04:00 PM"
      },
      photo: "assets/pharmacist-1.jpg"
    },
    {
      name: {
        en: "Ananya Mishra",
        hi: "अनन्या मिश्रा"
      },
      qualification: "D.Pharm · Registered Shift Pharmacist",
      qualificationHi: "डी.फार्मा · पंजीकृत शिफ्ट फार्मासिस्ट",
      regNumber: "UPPC-71904",
      council: {
        en: "Uttar Pradesh Pharmacy Council",
        hi: "उत्तर प्रदेश फार्मेसी काउंसिल"
      },
      shift: {
        en: "Evening Shift · 04:00 PM – 11:00 PM",
        hi: "सायं पाली · 04:00 PM – 11:00 PM"
      },
      photo: "assets/pharmacist-2.jpg"
    }
  ],

  medicines: [
    {
      brand: "Dolo 650",
      generic: "Paracetamol IP 650 mg",
      manufacturer: "Micro Labs Ltd.",
      category: "Pain & Fever",
      categoryHi: "दर्द एवं बुखार",
      pack: "Strip of 15 Tablets",
      schedule: "OTC",
      mrp: "33.60",
      status: "In Stock"
    },
    {
      brand: "Calpol 500",
      generic: "Paracetamol IP 500 mg",
      manufacturer: "GlaxoSmithKline (GSK)",
      category: "Pain & Fever",
      categoryHi: "दर्द एवं बुखार",
      pack: "Strip of 15 Tablets",
      schedule: "OTC",
      mrp: "15.90",
      status: "In Stock"
    },
    {
      brand: "Combiflam",
      generic: "Ibuprofen 400 mg + Paracetamol 325 mg",
      manufacturer: "Sanofi India Ltd.",
      category: "Pain & Fever",
      categoryHi: "दर्द एवं बुखार",
      pack: "Strip of 20 Tablets",
      schedule: "Schedule H",
      mrp: "44.50",
      status: "In Stock"
    },
    {
      brand: "Augmentin 625 Duo",
      generic: "Amoxycillin 500 mg + Clavulanic Acid 125 mg",
      manufacturer: "GlaxoSmithKline (GSK)",
      category: "Antibiotics",
      categoryHi: "एंटीबायोटिक्स",
      pack: "Strip of 10 Tablets",
      schedule: "Schedule H",
      mrp: "223.00",
      status: "In Stock"
    },
    {
      brand: "Azithral 500",
      generic: "Azithromycin IP 500 mg",
      manufacturer: "Alembic Pharmaceuticals",
      category: "Antibiotics",
      categoryHi: "एंटीबायोटिक्स",
      pack: "Strip of 5 Tablets",
      schedule: "Schedule H1",
      mrp: "131.90",
      status: "In Stock"
    },
    {
      brand: "Taxim-O 200",
      generic: "Cefixime Trihydrate IP 200 mg",
      manufacturer: "Alkem Laboratories",
      category: "Antibiotics",
      categoryHi: "एंटीबायोटिक्स",
      pack: "Strip of 10 Tablets",
      schedule: "Schedule H1",
      mrp: "118.40",
      status: "In Stock"
    },
    {
      brand: "Pan-D",
      generic: "Pantoprazole 40 mg + Domperidone 30 mg SR",
      manufacturer: "Alkem Laboratories",
      category: "Gastro Care",
      categoryHi: "पाचन एवं एसिडिटी",
      pack: "Strip of 15 Capsules",
      schedule: "Schedule H",
      mrp: "215.00",
      status: "In Stock"
    },
    {
      brand: "Pan 40",
      generic: "Pantoprazole Sodium IP 40 mg",
      manufacturer: "Alkem Laboratories",
      category: "Gastro Care",
      categoryHi: "पाचन एवं एसिडिटी",
      pack: "Strip of 15 Tablets",
      schedule: "Schedule H",
      mrp: "170.00",
      status: "In Stock"
    },
    {
      brand: "Digene Mint Gel",
      generic: "Dried Aluminium Hydroxide + Magnesium Hydroxide + Simethicone",
      manufacturer: "Abbott India Ltd.",
      category: "Gastro Care",
      categoryHi: "पाचन एवं एसिडिटी",
      pack: "Bottle of 200 ml",
      schedule: "OTC",
      mrp: "162.00",
      status: "In Stock"
    },
    {
      brand: "Telma 40",
      generic: "Telmisartan IP 40 mg",
      manufacturer: "Glenmark Pharmaceuticals",
      category: "Cardiac & BP",
      categoryHi: "हृदय एवं रक्तचाप",
      pack: "Strip of 15 Tablets",
      schedule: "Schedule H",
      mrp: "184.50",
      status: "In Stock"
    },
    {
      brand: "Amlokind-AT",
      generic: "Amlodipine 5 mg + Atenolol 50 mg",
      manufacturer: "Mankind Pharma",
      category: "Cardiac & BP",
      categoryHi: "हृदय एवं रक्तचाप",
      pack: "Strip of 15 Tablets",
      schedule: "Schedule H",
      mrp: "49.50",
      status: "In Stock"
    },
    {
      brand: "Ecosprin 75",
      generic: "Aspirin IP 75 mg (Gastro-resistant)",
      manufacturer: "USV Pvt. Ltd.",
      category: "Cardiac & BP",
      categoryHi: "हृदय एवं रक्तचाप",
      pack: "Strip of 14 Tablets",
      schedule: "Schedule H",
      mrp: "5.48",
      status: "In Stock"
    },
    {
      brand: "Atorva 10",
      generic: "Atorvastatin IP 10 mg",
      manufacturer: "Zydus Lifesciences",
      category: "Cardiac & BP",
      categoryHi: "हृदय एवं रक्तचाप",
      pack: "Strip of 15 Tablets",
      schedule: "Schedule H",
      mrp: "88.20",
      status: "In Stock"
    },
    {
      brand: "Glycomet-GP 1",
      generic: "Glimepiride 1 mg + Metformin 500 mg SR",
      manufacturer: "USV Pvt. Ltd.",
      category: "Diabetes Care",
      categoryHi: "मधुमेह देखभाल",
      pack: "Strip of 15 Tablets",
      schedule: "Schedule H",
      mrp: "149.80",
      status: "In Stock"
    },
    {
      brand: "Galvus Met 50/500",
      generic: "Vildagliptin 50 mg + Metformin 500 mg",
      manufacturer: "Novartis India Ltd.",
      category: "Diabetes Care",
      categoryHi: "मधुमेह देखभाल",
      pack: "Strip of 15 Tablets",
      schedule: "Schedule H",
      mrp: "328.00",
      status: "Low Stock"
    },
    {
      brand: "Thyronorm 50 mcg",
      generic: "Levothyroxine Sodium IP 50 mcg",
      manufacturer: "Abbott India Ltd.",
      category: "Thyroid & Endocrine",
      categoryHi: "थायरॉइड देखभाल",
      pack: "Bottle of 120 Tablets",
      schedule: "Schedule H",
      mrp: "192.00",
      status: "In Stock"
    },
    {
      brand: "Montair LC",
      generic: "Montelukast 10 mg + Levocetirizine 5 mg",
      manufacturer: "Cipla Ltd.",
      category: "Respiratory & Allergy",
      categoryHi: "श्वसन एवं एलर्जी",
      pack: "Strip of 15 Tablets",
      schedule: "Schedule H",
      mrp: "330.00",
      status: "In Stock"
    },
    {
      brand: "Allegra 120",
      generic: "Fexofenadine Hydrochloride IP 120 mg",
      manufacturer: "Sanofi India Ltd.",
      category: "Respiratory & Allergy",
      categoryHi: "श्वसन एवं एलर्जी",
      pack: "Strip of 10 Tablets",
      schedule: "Schedule H",
      mrp: "212.50",
      status: "In Stock"
    },
    {
      brand: "Asthalin Inhaler",
      generic: "Salbutamol IP 100 mcg / puff",
      manufacturer: "Cipla Ltd.",
      category: "Respiratory & Allergy",
      categoryHi: "श्वसन एवं एलर्जी",
      pack: "200 Metered Doses",
      schedule: "Schedule H",
      mrp: "168.00",
      status: "In Stock"
    },
    {
      brand: "Ascoril LS Syrup",
      generic: "Levosalbutamol + Ambroxol + Guaiphenesin",
      manufacturer: "Glenmark Pharmaceuticals",
      category: "Respiratory & Allergy",
      categoryHi: "श्वसन एवं एलर्जी",
      pack: "Bottle of 100 ml",
      schedule: "Schedule H",
      mrp: "128.00",
      status: "In Stock"
    },
    {
      brand: "Electral ORS",
      generic: "WHO Formula Oral Rehydration Salts IP",
      manufacturer: "FDC Ltd.",
      category: "Hydration & Supplements",
      categoryHi: "ओआरएस एवं सप्लीमेंट्स",
      pack: "Sachet of 21.8 g",
      schedule: "OTC",
      mrp: "22.50",
      status: "In Stock"
    },
    {
      brand: "Shelcal 500",
      generic: "Elemental Calcium 500 mg + Vitamin D3 250 IU",
      manufacturer: "Torrent Pharmaceuticals",
      category: "Hydration & Supplements",
      categoryHi: "ओआरएस एवं सप्लीमेंट्स",
      pack: "Strip of 15 Tablets",
      schedule: "OTC",
      mrp: "144.30",
      status: "In Stock"
    },
    {
      brand: "Becosules Capsules",
      generic: "B-Complex Forte with Vitamin C",
      manufacturer: "Pfizer Ltd.",
      category: "Hydration & Supplements",
      categoryHi: "ओआरएस एवं सप्लीमेंट्स",
      pack: "Strip of 20 Capsules",
      schedule: "OTC",
      mrp: "54.70",
      status: "In Stock"
    },
    {
      brand: "Neurobion Forte",
      generic: "Vitamin B1 + B6 + B12",
      manufacturer: "Procter & Gamble Health",
      category: "Hydration & Supplements",
      categoryHi: "ओआरएस एवं सप्लीमेंट्स",
      pack: "Strip of 30 Tablets",
      schedule: "OTC",
      mrp: "41.70",
      status: "Low Stock"
    },
    {
      brand: "Moxikind-CV 625",
      generic: "Amoxycillin 500 mg + Clavulanic Acid 125 mg",
      manufacturer: "Mankind Pharma",
      category: "Antibiotics",
      categoryHi: "एंटीबायोटिक्स",
      pack: "Strip of 10 Tablets",
      schedule: "Schedule H",
      mrp: "189.00",
      status: "In Stock"
    },
    {
      brand: "Betadine 10% Ointment",
      generic: "Povidone-Iodine IP 10% w/w",
      manufacturer: "Win-Medicare Pvt. Ltd.",
      category: "First Aid & Topical",
      categoryHi: "प्राथमिक उपचार",
      pack: "Tube of 20 g",
      schedule: "OTC",
      mrp: "125.00",
      status: "In Stock"
    },
    {
      brand: "Volini Spray",
      generic: "Diclofenac Diethylamine + Linseed Oil + Methyl Salicylate",
      manufacturer: "Sun Pharma",
      category: "First Aid & Topical",
      categoryHi: "प्राथमिक उपचार",
      pack: "Canister of 60 g",
      schedule: "OTC",
      mrp: "210.00",
      status: "In Stock"
    },
    {
      brand: "Omez 20",
      generic: "Omeprazole IP 20 mg",
      manufacturer: "Dr. Reddy's Laboratories",
      category: "Gastro Care",
      categoryHi: "पाचन एवं एसिडिटी",
      pack: "Strip of 20 Capsules",
      schedule: "Schedule H",
      mrp: "64.80",
      status: "In Stock"
    }
  ]
};
