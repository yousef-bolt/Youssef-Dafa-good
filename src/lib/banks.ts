export interface Bank {
  id: string;
  name: string;
  nameAr: string;
  logo?: string;
  color: string;
}

export interface BanksByCountry {
  [countryCode: string]: Bank[];
}

export const BANKS_BY_COUNTRY: BanksByCountry = {
  SA: [
    {
      id: "alrajhi_bank",
      name: "Al Rajhi Bank",
      nameAr: "مصرف الراجحي",
      logo: "/bank-logos/alrajhi-bank-new.svg",
      color: "#006C35",
    },
    {
      id: "alahli_bank",
      name: "Saudi National Bank (SNB)",
      nameAr: "البنك الأهلي السعودي",
      logo: "/bank-logos/saudi-national-bank.png",
      color: "#034638",
    },
    {
      id: "riyad_bank",
      name: "Riyad Bank",
      nameAr: "بنك الرياض",
      logo: "/bank-logos/riyad-bank-new.svg",
      color: "#0066B2",
    },
    {
      id: "sab_bank",
      name: "SAB (Saudi Awwal Bank)",
      nameAr: "البنك السعودي الأول",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Saudi_Awwal_Bank_Logo.svg/512px-Saudi_Awwal_Bank_Logo.svg.png",
      color: "#db0011",
    },
    {
      id: "alinma_bank",
      name: "Alinma Bank",
      nameAr: "بنك الإنماء",
      logo: "/bank-logos/alinma-bank-new.png",
      color: "#a29061",
    },
    {
      id: "arab_national_bank",
      name: "Arab National Bank",
      nameAr: "البنك العربي الوطني",
      logo: "/bank-logos/arab-national-bank.svg",
      color: "#00A551",
    },
    {
      id: "saudi_fransi_bank",
      name: "Banque Saudi Fransi",
      nameAr: "البنك السعودي الفرنسي",
      logo: "/bank-logos/saudi-fransi.svg",
      color: "#1c3e92",
    },
    {
      id: "saudi_investment_bank",
      name: "Saudi Investment Bank",
      nameAr: "البنك السعودي للاستثمار",
      logo: "https://vmsmjmzhclqshrtidmsh.supabase.co/storage/v1/object/public/logos/saudi-investment-bank.png",
      color: "#004B87",
    },
    {
      id: "albilad_bank",
      name: "Bank AlBilad",
      nameAr: "بنك البلاد",
      logo: "/bank-logos/albilad-bank.png",
      color: "#1C4587",
    },
    {
      id: "aljazira_bank",
      name: "Bank AlJazira",
      nameAr: "بنك الجزيرة",
      logo: "/bank-logos/aljazira-bank.png",
      color: "#005EB8",
    },
    {
      id: "stc_bank",
      name: "stc bank",
      nameAr: "stc bank",
      logo: "https://vmsmjmzhclqshrtidmsh.supabase.co/storage/v1/object/public/logos/stc-bank.png",
      color: "#FF0000",
    },
    {
      id: "gib_bank",
      name: "Gulf International Bank (GIB-SA)",
      nameAr: "بنك الخليج الدولي",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/c/ca/Gulf_International_Bank_Logo.svg/512px-Gulf_International_Bank_Logo.svg.png",
      color: "#003366",
    },
    {
      id: "samba_bank",
      name: "Samba Bank",
      nameAr: "سامبا",
      logo: "https://vmsmjmzhclqshrtidmsh.supabase.co/storage/v1/object/public/logos/samba-logo.png",
      color: "#004B87",
    },
    {
      id: "d360_bank",
      name: "D360 Bank",
      nameAr: "بنك دال ثلاثمائة وستون",
      logo: "https://vmsmjmzhclqshrtidmsh.supabase.co/storage/v1/object/public/logos/d360-bank.png",
      color: "#000000",
    },
  ],
  AE: [
    {
      id: "fab",
      name: "First Abu Dhabi Bank",
      nameAr: "بنك أبوظبي الأول",
      logo: "/bank-logos/fab-uae-new.svg",
      color: "#003087",
    },
    {
      id: "emirates_nbd",
      name: "Emirates NBD",
      nameAr: "بنك الإمارات دبي الوطني",
      logo: "/bank-logos/emirates-nbd.png",
      color: "#D50032",
    },
    {
      id: "adcb",
      name: "Abu Dhabi Commercial Bank",
      nameAr: "بنك أبوظبي التجاري",
      logo: "/bank-logos/adcb-bank.svg",
      color: "#e2231a",
    },
    {
      id: "dib",
      name: "Dubai Islamic Bank",
      nameAr: "بنك دبي الإسلامي",
      logo: "/bank-logos/dib-bank.svg",
      color: "#00923F",
    },
    {
      id: "adib",
      name: "Abu Dhabi Islamic Bank",
      nameAr: "مصرف أبوظبي الإسلامي",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/07/Abu_Dhabi_Islamic_Bank_Logo.svg/512px-Abu_Dhabi_Islamic_Bank_Logo.svg.png",
      color: "#1e3a8a",
    },
    {
      id: "mashreq_bank",
      name: "Mashreq Bank",
      nameAr: "بنك المشرق",
      logo: "/bank-logos/mashreq-bank.svg",
      color: "#ff5d00",
    },
    {
      id: "cbd",
      name: "Commercial Bank of Dubai",
      nameAr: "بنك دبي التجاري",
      logo: "/bank-logos/cbd-dubai.png",
      color: "#004B87",
    },
    {
      id: "rakbank",
      name: "RAKBANK",
      nameAr: "بنك رأس الخيمة الوطني",
      logo: "/bank-logos/rakbank-uae.png",
      color: "#E31E24",
    },
    {
      id: "ajman_bank",
      name: "Ajman Bank",
      nameAr: "مصرف عجمان",
      logo: "/bank-logos/ajman-bank.svg",
      color: "#b38e5d",
    },
    {
      id: "wio_bank",
      name: "Wio Bank",
      nameAr: "بنك ويو",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Wio_Bank_Logo.svg/512px-Wio_Bank_Logo.svg.png",
      color: "#000000",
    },
    {
      id: "nbf",
      name: "National Bank of Fujairah",
      nameAr: "بنك الفجيرة الوطني",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/d/d4/National_Bank_of_Fujairah_logo.svg/512px-National_Bank_of_Fujairah_logo.svg.png",
      color: "#004b87",
    },
    {
      id: "uab",
      name: "United Arab Bank",
      nameAr: "البنك العربي المتحد",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/1/1b/United_Arab_Bank_Logo.svg/512px-United_Arab_Bank_Logo.svg.png",
      color: "#003366",
    },
    {
      id: "sib",
      name: "Sharjah Islamic Bank",
      nameAr: "مصرف الشارقة الإسلامي",
      logo: "https://upload.wikimedia.org/wikipedia/ar/thumb/8/8b/Sharjah_Islamic_Bank_Logo.svg/512px-Sharjah_Islamic_Bank_Logo.svg.png",
      color: "#a29061",
    },
  ],
  KW: [
    {
      id: "nbk",
      name: "National Bank of Kuwait",
      nameAr: "بنك الكويت الوطني",
      logo: "/bank-logos/nbk-kuwait.png",
      color: "#003366",
    },
    {
      id: "kfh",
      name: "Kuwait Finance House",
      nameAr: "بيت التمويل الكويتي",
      logo: "/bank-logos/kfh-kuwait.png",
      color: "#007A33",
    },
    {
      id: "gulf_bank",
      name: "Gulf Bank",
      nameAr: "بنك الخليج",
      logo: "/bank-logos/gulf-bank.png",
      color: "#004B87",
    },
    {
      id: "burgan_bank",
      name: "Burgan Bank",
      nameAr: "بنك برقان",
      logo: "/bank-logos/burgan-bank.png",
      color: "#004B87",
    },
    {
      id: "boubyan_bank",
      name: "Boubyan Bank",
      nameAr: "بنك بوبيان",
      logo: "/bank-logos/boubyan-bank.jpg",
      color: "#0066B2",
    },
    {
      id: "ahli_bank_kw",
      name: "Al Ahli Bank of Kuwait",
      nameAr: "البنك الأهلي الكويتي",
      logo: "https://vmsmjmzhclqshrtidmsh.supabase.co/storage/v1/object/public/logos/abk.png",
      color: "#004B87",
    },
    {
      id: "cbk_kuwait",
      name: "Commercial Bank of Kuwait",
      nameAr: "البنك التجاري الكويتي",
      logo: "/bank-logos/cbk-kuwait.jpg",
      color: "#004b87",
    },
    {
      id: "warba_bank",
      name: "Warba Bank",
      nameAr: "بنك وربة",
      logo: "https://upload.wikimedia.org/wikipedia/ar/thumb/2/2b/Warba_Bank_Logo.svg/512px-Warba_Bank_Logo.svg.png",
      color: "#00b2e3",
    },
    {
      id: "kib",
      name: "Kuwait International Bank",
      nameAr: "بنك الكويت الدولي",
      logo: "https://upload.wikimedia.org/wikipedia/ar/thumb/f/f3/Kuwait_International_Bank_logo.svg/512px-Kuwait_International_Bank_logo.svg.png",
      color: "#003366",
    },
  ],
  QA: [
    {
      id: "qnb",
      name: "Qatar National Bank",
      nameAr: "بنك قطر الوطني",
      logo: "/bank-logos/qnb-qatar-new.png",
      color: "#6E1D3E",
    },
    {
      id: "qib",
      name: "Qatar Islamic Bank",
      nameAr: "مصرف قطر الإسلامي",
      logo: "/bank-logos/qib-qatar.png",
      color: "#00923F",
    },
    {
      id: "cbq",
      name: "Commercial Bank of Qatar",
      nameAr: "البنك التجاري القطري",
      logo: "/bank-logos/cbq-qatar.png",
      color: "#861F41",
    },
    {
      id: "doha_bank",
      name: "Doha Bank",
      nameAr: "بنك الدوحة",
      logo: "/bank-logos/doha-bank.jpg",
      color: "#E31E24",
    },
    {
      id: "alrayan_bank",
      name: "Masraf Al Rayan",
      nameAr: "مصرف الريان",
      logo: "/bank-logos/masraf-alrayan.png",
      color: "#00A651",
    },
    {
      id: "ahlibank_qatar",
      name: "Ahlibank",
      nameAr: "البنك الأهلي",
      logo: "/bank-logos/ahlibank-qatar.jpg",
      color: "#004b87",
    },
    {
      id: "dukhan_bank",
      name: "Dukhan Bank",
      nameAr: "بنك دخان",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Dukhan_Bank_logo.svg/512px-Dukhan_Bank_logo.svg.png",
      color: "#741d47",
    },
    {
      id: "qiib",
      name: "Qatar International Islamic Bank",
      nameAr: "بنك قطر الدولي الإسلامي",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/7/7b/Qatar_International_Islamic_Bank_Logo.svg/512px-Qatar_International_Islamic_Bank_Logo.svg.png",
      color: "#861F41",
    },
  ],
  OM: [
    {
      id: "bank_muscat",
      name: "Bank Muscat",
      nameAr: "بنك مسقط",
      logo: "/bank-logos/bank-muscat-new.png",
      color: "#E31E24",
    },
    {
      id: "national_bank_oman",
      name: "National Bank of Oman",
      nameAr: "البنك الوطني العماني",
      logo: "/bank-logos/nbo-oman.png",
      color: "#00A651",
    },
    {
      id: "bank_dhofar",
      name: "Bank Dhofar",
      nameAr: "بنك ظفار",
      logo: "/bank-logos/bank-dhofar.png",
      color: "#E31E24",
    },
    {
      id: "ahli_bank_oman",
      name: "Ahli Bank",
      nameAr: "البنك الأهلي",
      logo: "/bank-logos/ahli-bank-oman.jpg",
      color: "#00843D",
    },
    {
      id: "nizwa_bank",
      name: "Bank Nizwa",
      nameAr: "بنك نزوى",
      logo: "/bank-logos/nizwa-bank.png",
      color: "#00923F",
    },
    {
      id: "sohar_international",
      name: "Sohar International Bank",
      nameAr: "بنك صحار الدولي",
      logo: "/bank-logos/sohar-international.png",
      color: "#0066B2",
    },
    {
      id: "oman_arab_bank",
      name: "Oman Arab Bank",
      nameAr: "بنك عمان العربي",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/3/3a/Oman_Arab_Bank_Logo.svg/512px-Oman_Arab_Bank_Logo.svg.png",
      color: "#003366",
    },
    {
      id: "alizz_islamic_bank",
      name: "Alizz Islamic Bank",
      nameAr: "بنك العز الإسلامي",
      logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/5a/Alizz_Islamic_Bank_Logo.svg/512px-Alizz_Islamic_Bank_Logo.svg.png",
      color: "#861F41",
    },
  ],
  BH: [
    {
      id: "nbb",
      name: "National Bank of Bahrain",
      nameAr: "بنك البحرين الوطني",
      logo: "/bank-logos/nbb-bahrain.jpg",
      color: "#E31E24",
    },
    {
      id: "bbk",
      name: "Bank of Bahrain and Kuwait",
      nameAr: "بنك البحرين والكويت",
      logo: "/bank-logos/bbk-bahrain.png",
      color: "#004B87",
    },
    {
      id: "ahli_united_bahrain",
      name: "Ahli United Bank",
      nameAr: "البنك الأهلي المتحد",
      logo: "/bank-logos/ahli-united-bank.png",
      color: "#00843D",
    },
    {
      id: "bisb",
      name: "Bahrain Islamic Bank",
      nameAr: "بنك البحرين الإسلامي",
      logo: "/bank-logos/bisb-bahrain.webp",
      color: "#00923F",
    },
    {
      id: "ithmaar_bank",
      name: "Ithmaar Bank",
      nameAr: "بنك إثمار",
      logo: "/bank-logos/ithmaar-bank.png",
      color: "#00A651",
    },
    {
      id: "khc_bank",
      name: "Khaleeji Bank",
      nameAr: "بنك خليجي",
      logo: "/bank-logos/khaleeji-bank.jpg",
      color: "#0066B2",
    },
    {
      id: "al_salam_bank",
      name: "Al Salam Bank",
      nameAr: "مصرف السلام",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Al_Salam_Bank_Logo.svg/512px-Al_Salam_Bank_Logo.svg.png",
      color: "#003366",
    },
  ],
};

export const getBanksByCountry = (countryCode: string): Bank[] => {
  return BANKS_BY_COUNTRY[countryCode] || [];
};

export const getBankById = (bankId: string): Bank | undefined => {
  for (const banks of Object.values(BANKS_BY_COUNTRY)) {
    const bank = banks.find((b) => b.id === bankId);
    if (bank) return bank;
  }
  return undefined;
};

// API simulation function (can be replaced with actual API call)
export const fetchBanksByCountry = async (countryCode: string): Promise<Bank[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return getBanksByCountry(countryCode);
};
