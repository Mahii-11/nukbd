// Content for the NUK Programs listing page. Images reuse the home-page program photos (placeholders for now).

import { programs, previousPrograms } from "./content";

const texts = [
  "Kishoreganj Eye Hospital is established by Nari Uddug Kendra (NUK) by the support of Christian Blindness Mission (CBM), Germany is incorporated in 2006 at NUK Eye care service, initially started in 2003 at Egarosindur Community Hospital which had expansion in 2005 at the regional office, NUK in Kishoreganj Sadar.",
  "Egarosindur Community Hospital (ECH)  was established in October 2000 with  financial assistance from Japanese  Embassy for addressing maternal, child  and adolescent girls' health care as well as  for providing basic health care services to  the poorest community of Pakundia",
  "Nari Uddug Kendra Eye Hospital (NUKEH) is established in February 2021 in Vadail Bazar area, Ashulia, Savar Dhaka by Nari Uddug Kendra (NUK) with the financial assistance from Andheri Hilfe, Germany. The main objectives of the Centre are to provide intensive eye care service to underprivileged population though its base Centre and outreach services. As an exclusive and modern eye hospital is having the coverage for 200,000 people including the surrounding Ashulia and Savar upazila extending high quality eye care to the rural poor specially Garments workers for the prevention and eradication of blindness.",
  "The Women's Cancer Control Program (WCCP) is a new healthcare initiative by Nari Uddug Kendra (NUK) focused on preventing, detecting, and treating cancers that predominantly affect women.",
  'The Rural Women\'s Economic Empowerment Program was renamed in the 2007-2008 fiscal year. It was initially launched as the "Poverty Alleviation and Family Development Program" in September 1996 in Pakundia Upazila, Kishoreganj District. The program targets women aged 20 to 45 years, along with their male counterparts.',
];

const fullTitles = [
  "Kishoreganj Eye Hospital (KEH)",
  "Egarosindur Community Hospital",
  "Nari Uddug Kendra Eye Hospital",
  "Women's Cancer Control Program",
  "Rural Women's Economic Empowerment Program",
];

export const nukPrograms = {
  title: "NUK Programs",
  items: programs.map((p, i) => ({
    title: fullTitles[i],
    image: p.image,
    text: texts[i],
    to: ["/nuk-programs/kishoreganj-eye-hospital-keh", "/nuk-programs/egarosindur-community-hospital", "/nuk-programs/nari-uddug-kendra-eye-hospital", "/nuk-programs/womens-cancer-control-program", "/nuk-programs/rural-womens-economic-empowerment-program"][i] ?? "#",
    serif: i === 0, // the live site renders the first blurb in a serif face
  })),
  previous: {
    title: "PREVIOUS PROGRAMS",
    text: "Previous Program",
    thumbs: previousPrograms.thumbs,
    to: "/child/previous-programs",
  },
  pages: 3,
};
