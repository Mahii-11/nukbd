// Content for the Brochures page (/brochure), page 1 of 3. The covers are placeholders (portrait, 2:3).

const ph = (seed) => `https://picsum.photos/seed/${seed}/460/680`;

export const brochures = {
  title: "Brochures",
  breadcrumb: "Brochures",
  pages: 3,
  items: [
    { title: "Nari Uddug Kendra", image: ph("bro-nuk") },
    { title: "Kishoreganj Eye Hospital", image: ph("bro-keh") },
    { title: "Egarosindur Community Hospital", image: ph("bro-ech") },
    { title: "Nari Uddug Kendra Eye Hospital", image: ph("bro-nukeh") },
    { title: "Women's Cancer Control Program (WCCP)", image: ph("bro-wccp") },
    { title: "Breast Cancer", image: ph("bro-breast") },
    { title: "Cervical Cancer", image: ph("bro-cervical") },
    { title: "Breast Cancer Awareness Day 2023", image: ph("bro-bbcaf") },
  ],
};
