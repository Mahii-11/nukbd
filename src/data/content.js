// Content for the Nari Uddug Kendra (NUK) home page.
// Photos are placeholders until the real images are dropped into public/images.

const ph = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const contact = {
  phone: "+880 1711-522843",
  address: "2/21 Babor Road, Block-B, Mohammadpur, Dhaka-1207.",
};

const storyPath = "/parent/our-story";

export const navLinks = [
  {
    label: "Our Story",
    to: storyPath,
    children: [
      { label: "NUK Background", to: "/story/nuk-background" },
      { label: "Vision & Mission", to: "/story/vision-mission" },
      { label: "Legal Status", to: "/story/legal-status" },
      { label: "Leadership Structure", to: "/story/leadership-structure" },
    ],
  },
  {
    label: "NUK Programs",
    to: "/parent/nuk-programs",
    children: [
      { label: "Kishoreganj Eye Hospital (KEH)", to: "/nuk-programs/kishoreganj-eye-hospital-keh" },
      { label: "Egarosindur Community Hospital", to: "/nuk-programs/egarosindur-community-hospital" },
      { label: "Nari Uddug Kendra Eye Hospital", to: "/nuk-programs/nari-uddug-kendra-eye-hospital" },
      { label: "Women's Cancer Control Program", to: "/nuk-programs/womens-cancer-control-program" },
      { label: "Rural Women's Economic Empowerment Program", to: "/nuk-programs/rural-womens-economic-empowerment-program" },
      {
        label: "Previous Programs",
        to: "/child/previous-programs",
        children: [
          { label: "Garment Factory and Workers Support Program", to: "/nuk-programs/garment-factory-and-workers-support-program" },
          { label: "Social Justice Counselling and Legal Aid Program", to: "/nuk-programs/social-justice-counselling-and-legal-aid-program" },
          { label: "Adolescents Right Support Proramme (ARSP)", to: "/nuk-programs/adolescent-right-support-programme-arsp" },
          { label: "Sports and Physical Activities for Women's Empowerment", to: "/nuk-programs/sports-and-physical-activities-for-womens-empowerment" },
          { label: "Self Defense (Karate) Training for Girls and Young Women", to: "/nuk-programs/self-defense-karate-training-for-girls-and-young-women" },
          { label: "Bicycles for Girls' Empowerment", to: "/nuk-programs/bicycles-for-girls-empowerment" },
        ],
      },
    ],
  },
  {
    label: "Network",
    to: "/parent/network",
    children: [
      { label: "Bangladesh Garment Workers Protection Alliance (BGWPA)", to: "/network/bangladesh-garment-workers-protection-alliance-bgwpa" },
      { label: "Social Compliance Initiative Bangladesh (SCIB)", to: "/network/social-compliance-initiative-bangladesh-scib" },
    ],
  },
  {
    label: "Research & Publications",
    to: "/parent/research-publications",
    children: [
      { label: "Global Annual Reports", to: "#" },
      { label: "News and Articles", to: "/all-articles" },
      { label: "Brochures", to: "/brochure" },
      { label: "Photo Gallery", to: "/show-photo-gallery" },
      { label: "Video Gallery", to: "/show-video-gallery" },
    ],
  },
  { label: "Get Involved", to: "/parent/get-involved" },
  {
    label: "Who We Are",
    to: "#",
    children: [{ label: "Notice", to: "/notice" }],
  },
];

// Our Story page cards. minHeight / badgeTop are the live site's measured values (px).
export const ourStory = [
  {
    id: "nuk-background",
    title: "NUK Background",
    sub: "Background",
    text: "Nari Uddug Kendra (NUK), established in 1991, is a national non-government women's development  support organization mandated to promote gender equality, human rights and foster personal and political empowerment of women and girls in Bangladesh. The organization aims to...",
    to: "/story/nuk-background",
    side: "left",
    icon: "logo",
    minHeight: 262,
    badgeTop: -33,
  },
  {
    id: "vision-mission",
    title: "VISION & MISSION",
    sub: "Vision:",
    text: "To empower women and girls to make them aware about their individual rights, train them to act collectively and promote gender equality through education, networking and advocacy at the state, society and market.",
    to: "/story/vision-mission",
    side: "right",
    icon: "target",
    minHeight: 236,
    badgeTop: -16,
  },
  {
    id: "legal-status",
    title: "LEGAL STATUS",
    boldLead: "NUK",
    text: " is registered as a National Women NGO under the Societies Act XXI-1860, S-3228 and NGO Affairs Bureau of the Government of Bangladesh under the Foreign Donation Regulation Ordinance/Rule 1978, DSS/FDO/R/589",
    to: "/story/legal-status",
    side: "left",
    icon: "doc",
    minHeight: 212,
    badgeTop: -33,
  },
  {
    id: "leadership-structure",
    title: "Leadership Structure",
    sub: "Leadership Structure",
    to: "/story/leadership-structure",
    side: "right",
    icon: "org",
    minHeight: 187,
    badgeTop: -33,
  },
];

// buttons / links that already have a page (label -> route)
export const buttonLinks = { "Sponsor A Surgery": "/donate", "Help Fight Cancer": "/donate" };

export const headerButtons = ["Sponsor A Surgery", "Help Fight Cancer"];

export const slides = [
  {
    image: ph("nuk-slide-1", 1920, 760),
    title: "Empowering Girls Through Awareness & Education",
    text: "School-based awareness sessions fostering knowledge, leadership, and confidence among adolescent girls.",
  },
  {
    image: ph("nuk-slide-2", 1920, 760),
    title: "Eye Care Close To Every Community",
    text: "Affordable, quality eye treatment reaching women, children and families in rural Bangladesh.",
  },
  {
    image: ph("nuk-slide-3", 1920, 760),
    title: "Fighting Cancer Through Early Detection",
    text: "Screening camps and awareness campaigns for breast and cervical cancer across the country.",
  },
];

export const director = {
  image: ph("nuk-director", 360, 430),
  title: "Executive Director Message",
  text: "NUK has mostly focused on restructuring and transitioning from its donor dependency to self-sufficiency and sustainability, reflecting the organization's bright future as a pathfinder in the field of women's...",
};

export const story = {
  title: "Our Story",
  photos: [ph("nuk-story-1", 300, 260), ph("nuk-story-2", 300, 200), ph("nuk-story-3", 300, 200)],
  text: "Nari Uddug Kendra (NUK), established in 1991, is a national non-government women's development support organization mandated to promote gender equality, human rights and foster personal and political empowerment of women and girls in Bangladesh. The organization aims to mobilize both women as beneficiaries and agents of change and the institutions addressing women-related issues in development. NUK is currently one of the few NGOs addressing gender in governance, economic globalization and international trade, and women's health nee...",
};

export const impact = {
  title: "Our Impact 1991-2025",
  stats: [
    { icon: "calendar", value: "34", label: "Years Of Foundation" },
    { icon: "board", value: "48", label: "Programs & Projects" },
    { icon: "pin", value: "64", label: "Area Coverage Districts" },
    { icon: "people", value: "17.5M", label: "Total Beneficiaries" },
  ],
};

export const programs = [
  { title: "Kishoreganj Eye Hospital (KEH)", image: ph("nuk-prog-1", 600, 420) },
  { title: "Egarosindur Community Hospital", image: ph("nuk-prog-2", 600, 420) },
  { title: "Nari Uddug Kendra Eye Hospital", image: ph("nuk-prog-3", 600, 420) },
  { title: "Women's Cancer Control Program", image: ph("nuk-prog-4", 600, 420) },
  { title: "Rural Women's Economic Empowerment Pro", image: ph("nuk-prog-5", 600, 420) },
];

export const previousPrograms = {
  title: "PREVIOUS PROGRAMS",
  thumbs: [ph("nuk-prev-1", 200, 140), ph("nuk-prev-2", 200, 140), ph("nuk-prev-3", 200, 140)],
};

export const news = [
  {
    title: "Tribute to Language Ma...",
    image: ph("nuk-news-1", 480, 270),
    text: "On the occasion of Shaheed Day and International Mother Language Day, observed o...",
  },
  {
    title: "Common Eye Diseases in...",
    image: ph("nuk-news-2", 480, 270),
    text: "Eye health is a growing public health concern in Bangladesh. Due to factors such...",
  },
  {
    title: "Breast and Cervical Ca...",
    image: ph("nuk-news-3", 480, 270),
    // the live site prints these entities literally
    text: "As part of NUK&rsquo;s Women&rsquo;s Cancer Control Program, two comprehensive a...",
  },
  {
    title: "Awareness Sessions on B...",
    image: ph("nuk-news-4", 480, 270),
    text: "At the beginning of the session, Mashuda Khatun Shefali, Executive Director of N...",
  },
];

export const getInvolved = {
  image: ph("nuk-involved", 1920, 540),
  buttons: ["Sponsor A Surgery", "Help Fight Cancer", "Donate", "Sponsor A Surgery"],
};

export const footer = {
  columns: [
    // [heading, underline width px, lines]
    ["Address", 141, ["2/21 Babor Road,", "Block-B,", "Mohammadpur,", "Dhaka-1207."]],
    [
      "Kishoreganj Eye Hospital",
      256,
      "Address: Latibabad, Kishoreganj. Mobile: +880 1324-735141 Email: kishoreganj.eye.hospital@gmail.com",
    ],
    [
      "Egarosindur Community Hospital",
      256,
      "Address: Egarosindur, Mothkhola, Pakundia, Kishorganj. Mobile: +880 1324-735122 Email: asachdmn@gmail.com",
    ],
    [
      "Nari Uddug Kendra Eye Hospital",
      256,
      "Address: SA Tower 2nd Floor, Kathaltola Mor, Vhadail Bazar, Ashulia, Savar. Mobile: +880 1324-735120 Email: nukeh2021@gmail.com",
    ],
    ["Contact", 141, ["Mobile: +880 1711-522843", "Email: nari@bangla.net.bd", "info@nukbd.org"]],
    ["Fundraising", 176, ["Sponsor A Surgery", "Help Fight Cancer", "Donate", "Cancer Patients"]],
    ["Useful Links", 176, ["Kishoreganj Eye Hospital (KEH)", "NUK Programs", "NUK Background", "LEGAL STATUS"]],
    ["Social Links", 176, null],
  ],
  copyright: "©Copyright 2025 NUK. All rights reserved",
};
