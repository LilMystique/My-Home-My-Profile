// Personal version of the site (simonjrnkwabi.com). Reuses the Capricon content
// (projects, clients, screenshots) and swaps the company voice for Simon's.
// Imported once in main.jsx, before the app renders.
import { IS_SIMON } from "../lib/site.js";
import { CONTACT, UI } from "./content.js";

export const PERSON = {
  name: "Simon Nkwabi Ng'wanakilala",
  short: "Simon Nkwabi",
  role: { en: "Product and Business Development", sw: "Ukuzaji wa Bidhaa na Biashara" },
  location: { en: "Dar es Salaam, Tanzania", sw: "Dar es Salaam, Tanzania" },
  bio: {
    en: "I build digital products for the Tanzanian and East African markets and grow the businesses behind them. I shape each product, build it with modern AI development tools, launch it and take it to market, backed by six years in marketing, business development and sales. My work includes point-of-sale, school management and vehicle import systems.",
    sw: "Ninatengeneza bidhaa za kidijitali kwa masoko ya Tanzania na Afrika Mashariki na kukuza biashara zinazozimiliki. Ninabuni kila bidhaa, kuijenga kwa zana za kisasa za AI, kuizindua na kuifikisha sokoni, nikiwa na uzoefu wa miaka sita katika masoko, ukuzaji wa biashara na mauzo. Kazi zangu ni pamoja na mifumo ya mauzo (POS), usimamizi wa shule na uagizaji wa magari.",
  },
  experience: [
    {
      role: { en: "Sales and Marketing Officer", sw: "Afisa Mauzo na Masoko" },
      org: "Yetu Motors Company Limited",
      when: { en: "Jun 2026 – Present", sw: "Jun 2026 – Sasa" },
      points: [
        { en: "Promote and sell imported vehicles to individual and institutional buyers.", sw: "Kutangaza na kuuza magari yaliyoagizwa kwa wanunuzi binafsi na taasisi." },
        { en: "Plan B2B campaigns targeting schools, mining and manufacturing companies.", sw: "Kupanga kampeni za B2B kwa shule, kampuni za madini na viwanda." },
        { en: "Built the company's vehicle import operations platform.", sw: "Nilijenga mfumo wa kampuni wa kusimamia uagizaji wa magari." },
      ],
    },
    {
      role: { en: "Tech and Marketing Freelancer", sw: "Mtaalamu Huru wa Teknolojia na Masoko" },
      org: "Self-employed",
      when: { en: "Feb 2023 – Present", sw: "Feb 2023 – Sasa" },
      points: [
        { en: "Design, build and deploy web products for Tanzanian and East African businesses.", sw: "Kubuni, kujenga na kuzindua bidhaa za wavuti kwa biashara za Tanzania na Afrika Mashariki." },
        { en: "Deliver websites and web solutions for business and individual clients.", sw: "Kutoa tovuti na suluhisho za wavuti kwa biashara na watu binafsi." },
        { en: "Led enrolment campaigns for Montessori Maria, Mzigu and Greenview Schools.", sw: "Niliongoza kampeni za usajili kwa shule za Montessori Maria, Mzigu na Greenview." },
      ],
    },
    {
      role: { en: "Marketing and Business Development Officer", sw: "Afisa Masoko na Ukuzaji wa Biashara" },
      org: "Bright Vision Eye Care Clinic",
      when: { en: "Jan 2025 – Jun 2026", sw: "Jan 2025 – Jun 2026" },
      points: [
        { en: "Developed marketing strategies and plans to meet business targets.", sw: "Niliandaa mikakati na mipango ya masoko kufikia malengo ya biashara." },
        { en: "Prepared and managed marketing budgets, events and research.", sw: "Niliandaa na kusimamia bajeti za masoko, matukio na utafiti." },
      ],
    },
    {
      role: { en: "Regional Administrator and Marketing", sw: "Msimamizi wa Kanda na Masoko" },
      org: "Goldmark Beverages (Crown100 Vodka)",
      when: { en: "Jan 2022 – Dec 2023", sw: "Jan 2022 – Des 2023" },
      points: [
        { en: "Designed print and digital ads, email campaigns and social content.", sw: "Nilibuni matangazo ya kuchapisha na ya kidijitali, kampeni za barua pepe na maudhui ya mitandao." },
        { en: "Ran B2B and B2C campaigns across the Lake Zone and tracked their results.", sw: "Niliendesha kampeni za B2B na B2C Kanda ya Ziwa na kufuatilia matokeo yake." },
      ],
    },
    {
      role: { en: "Digital Marketing Personnel", sw: "Mtaalamu wa Masoko ya Kidijitali" },
      org: "The Mboni Group",
      when: { en: "Nov 2020 – Sep 2021", sw: "Nov 2020 – Sep 2021" },
      points: [
        { en: "Ran marketing across social media channels and measured campaign results.", sw: "Niliendesha masoko kwenye mitandao ya kijamii na kupima matokeo ya kampeni." },
      ],
    },
  ],
  skills: [
    {
      title: { en: "Product building", sw: "Ujenzi wa bidhaa" },
      items: ["React", "Next.js", "Vite", "Supabase", "Tailwind CSS", "Progressive web apps", "Mobile money integration"],
    },
    {
      title: { en: "Marketing and design", sw: "Masoko na ubunifu" },
      items: ["Marketing strategy", "B2B and B2C campaigns", "Social media", "Graphic design", "Adobe apps", "Project management", "Client relationships"],
    },
  ],
  education: [
    { what: { en: "Diploma in Business Administration", sw: "Stashahada ya Utawala wa Biashara" }, where: "College of Business Education (CBE), Dar es Salaam", when: "2023" },
    { what: { en: "Certificate in Business Administration", sw: "Cheti cha Utawala wa Biashara" }, where: "College of Business Education (CBE), Dar es Salaam", when: "2020 – 2021" },
    { what: { en: "Certificate in Web Development", sw: "Cheti cha Utengenezaji wa Tovuti" }, where: "Dar es Salaam Institute of Technology (DIT), Mwanza", when: "2020" },
  ],
  languages: { en: "Swahili and English, fluent", sw: "Kiswahili na Kiingereza, kwa ufasaha" },
};

export const SIMON_UI = {
  about: { en: "About me", sw: "Kuhusu mimi" },
  experience: { en: "Experience", sw: "Uzoefu wa kazi" },
  skills: { en: "Skills", sw: "Ujuzi" },
  education: { en: "Education", sw: "Elimu" },
  languages: { en: "Languages", sw: "Lugha" },
  cvNote: {
    en: "Full CV and references available on request.",
    sw: "CV kamili na wadhamini vinapatikana ukiomba.",
  },
  cvAsk: { en: "Request my CV", sw: "Omba CV yangu" },
};

if (IS_SIMON) {
  CONTACT.company = PERSON.name;
  CONTACT.social = [];

  UI.nav.work = { en: "Work", sw: "Kazi" };
  UI.nav.about = { en: "About", sw: "Kuhusu" };
  UI.nav.clients = { en: "Worked with", sw: "Nimefanya nao kazi" };
  UI.nav.cta = { en: "Get in touch", sw: "Wasiliana nami" };

  UI.hero.tags = [
    { en: "Products", sw: "Bidhaa" },
    { en: "Business", sw: "Biashara" },
    { en: "Growth", sw: "Ukuaji" },
  ];
  UI.hero.lead = {
    en: "I'm Simon Nkwabi, in product and business development in Dar es Salaam. I build digital products and grow the businesses behind them.",
    sw: "Mimi ni Simon Nkwabi, ninashughulika na ukuzaji wa bidhaa na biashara jijini Dar es Salaam. Ninajenga bidhaa za kidijitali na kukuza biashara zinazozimiliki.",
  };
  UI.hero.primary = { en: "Get in touch", sw: "Wasiliana nami" };
  UI.hero.secondary = { en: "See my work", sw: "Tazama kazi zangu" };
  UI.hero.stats = [
    { v: "8", l: { en: "Products shipped", sw: "Bidhaa zilizozinduliwa" } },
    { v: "6", l: { en: "Years in marketing", sw: "Miaka katika masoko" } },
  ];

  UI.work.title = { en: "My work", sw: "Kazi zangu" };
  UI.work.sub = {
    en: "Products I have designed and built for Tanzanian businesses.",
    sw: "Bidhaa nilizobuni na kujenga kwa biashara za Tanzania.",
  };
  UI.work.clients = { en: "Brands I have worked with", sw: "Chapa nilizofanya nazo kazi" };
  UI.work.clientsShort = { en: "Worked with", sw: "Nimefanya kazi na" };
  UI.work.clientsAll = { en: "See all", sw: "Tazama zote" };

  UI.case.built = { en: "What I built", sw: "Nilichojenga" };
  UI.case.ctaTitle = { en: "Want to talk about this project?", sw: "Ungependa kuzungumza kuhusu mradi huu?" };
  UI.case.ctaBtn = { en: "Get in touch", sw: "Wasiliana nami" };

  UI.contact.title = { en: "Get in touch.", sw: "Wasiliana nami." };
  UI.contact.sub = {
    en: "Hiring, or have a project in mind? Leave your details and I will reply on WhatsApp or by phone.",
    sw: "Unaajiri, au una mradi akilini? Acha taarifa zako nami nitakujibu kupitia WhatsApp au simu.",
  };
  UI.contact.need = { en: "How can I help?", sw: "Nikusaidie nini?" };
  UI.contact.needPlaceholder = {
    en: "For example: we are hiring a React developer, or I need a website for my shop.",
    sw: "Mfano: tunaajiri msanidi wa React, au ninahitaji tovuti ya duka langu.",
  };
  UI.contact.thanks = {
    en: "Thanks. I have your details and will contact you on the number you gave.",
    sw: "Asante. Nimepokea taarifa zako na nitakupigia kwa namba uliyotoa.",
  };
  UI.contact.waGreeting = { en: "Hi Simon, I'm reaching out about ", sw: "Habari Simon, nawasiliana kuhusu " };
  UI.contact.waDefault = { en: "an opportunity.", sw: "fursa." };

  UI.footer.tagline = {
    en: "Product and business development, Dar es Salaam.",
    sw: "Ukuzaji wa bidhaa na biashara, Dar es Salaam.",
  };

  if (typeof document !== "undefined") {
    document.title = "Simon Nkwabi | Product and Business Development";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", "Simon Nkwabi Ng'wanakilala, product and business development in Dar es Salaam, Tanzania.");
  }
}
