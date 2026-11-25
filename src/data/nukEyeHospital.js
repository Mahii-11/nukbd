// Content for the Nari Uddug Kendra Eye Hospital (NUKEH) detail page. Block types: see ProgramDetail.jsx.
// Typos ("ere care", "tin good visual out comes", "chock full" ...) are kept as on the live page. Photos are placeholders.

const ph = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

const s = "serif";

export const nukEyeHospital = {
  title: "Nari Uddug Kendra Eye Hospital",
  sub: "NUKEH",
  image: ph("nukeh-hero", 1440, 814),
  aspect: "720 / 407",
  blocks: [
    { t: "h", font: s, small: true, text: "Background:" },
    {
      // this paragraph is set in the default sans face on the live page
      t: "p",
      text: "Nari Uddug Kendra Eye Hospital (NUKEH) is established in February 2021 in Vadail Bazar area, Ashulia, Savar Dhaka by Nari Uddug Kendra (NUK) with the financial assistance from Andheri Hilfe, Germany. The main objectives of the Centre are to provide intensive eye care service to underprivileged population though its base Centre and outreach services. As an exclusive and modern eye hospital is having the coverage for 200,000 people including the surrounding Ashulia and Savar upazila extending high quality eye care to the rural poor specially Garments workers for the prevention and eradication of blindness. NUKEH is engaged in conducting frequent outreach eye screening camps for Garment's workers of all age’s groups, free visions screening in a lowest cost and awareness raising on eye diseases for school’s children for early Childhood blindness prevention and performing cataract surgeries. Also, Nari Uddug Kendra Eye Hospital, Nari Uddug Kendra (NUK) and ANDHERI HILFE Bonn, Germany jointly conducted a Project on “Primary and Occupational Eye Care Services for Garments Factory Workers” were initiated since July 2015. During July 2023 - June 2024 this project has served 3038 adult patients and prevented them from different types of eye diseases induced blindness in Kishoreganj District. Among them 06 were adult blinds due to cataract. After the IOL implantation surgery (SICS) they regained their functional vision. It also has provided free spectacles for 604 and free medicine for 894 poor patients.",
    },
    { t: "h", font: s, size: "lg", text: "Goal:" },
    {
      t: "p",
      font: s,
      text: "The goal of the Nari Uddug Kendra Eye Hospital is to provide high quality eye care services to the rural poor patients with garments workers community for prevention and control of needless and avoidable blindness in Bangladesh.",
    },
    { t: "h", font: s, size: "lg", indent: true, text: "Objectives:" },
    {
      t: "ul",
      font: s,
      items: [
        "Provide the intensive eye care facilities for non-privileged and privileged population through base hospital and camps;",
        "Prevention and control of occupational eye complications and avoidable blindness;",
        "Ensure the quality and low cost ere care   services (70% lesser than the usually private practitioners);",
        "Scope with VISION 2020 aim for eradicating the needless blindness due to avoidable eye diseases and conditions;",
        "Awareness rising and community mobilization.",
        "Enhance life quality and job satisfaction both for workers and their family through eye care services and awareness rising;",
        "To enhance easy, accessible, and affordable services for factory workers group, otherwise workers does not have access is such services;",
        "Advocacy to incorporate the eye care services in the existing health services unit of each factory.",
        "Reduce the avoidable and occupational blindness among the workers in the catchment area.",
        "Conduct eye screening camps at different types of factories.",
      ],
    },
    { t: "h", font: s, size: "lg", text: "Core Activities:" },
    { t: "h", font: s, size: "lg", text: "Through the Out Patient Department (OPD):" },
    {
      t: "ul",
      font: s,
      items: [
        "Eye Specialist Consultation: Quality treatment for eye diseases and surgery patient’s selection;",
        "Eye Investigations: All investigation facilities are available for conducting surgeries on eye;",
        "Refractive Error Management: Identification of Refractive error and its interventions;",
        "Pathology: High quality pathological service at minimum cost;",
        "Counselling: Comprehensive and individual counselling;",
        "Optical Dispensing: Low-cost spectacle & instant delivery;",
        "Pharmacy: Collections of local & foreign eye medicines at reasonable cost;",
      ],
    },
    { t: "h", font: s, size: "lg", text: "Through the In-Patient Department (IPD):" },
    { t: "ul", font: s, items: ["Cataract Surgery", " Duct Surgeries", "Other Minor Services."] },
    { t: "h", font: s, size: "lg", text: "Through Out Reach Program (ORP):" },
    {
      t: "ul",
      font: s,
      items: [
        "Conduct intensive out-reach programs for patients screening camps at community.",
        "Conduct eye screening camp at garments factories.",
      ],
    },

    { t: "c", size: "lg", text: "Out Patients Department (OPD):" },
    { t: "imgs", seeds: ["nukeh-opd-1", "nukeh-opd-2"], widths: [1, 1], h: 313, gapPx: 14 },
    { t: "h", font: s, small: true, text: "Eye Specialist Consultation:" },
    {
      t: "p",
      font: s,
      text: "The consultation faculties in Nari Uddug Kendra Eye Hospital is split into few steps, this are after the registration each patient will go for their eye sight testing and the patient’s ocular complaints and previous history of diseases as well as the systemic illness history also will be recorded here. After that the patients go to Medical Officer. According to patients requirement   after   doing   the investigation the eye consultant will advise the medicine/surgeries. During the reporting period total 873 patients were consulted & treated through base hospital Out Patient Department (OPD).",
    },
    { t: "h", font: s, small: true, text: "Eye Investigations:" },
    { t: "imgs", seeds: ["nukeh-inv-1", "nukeh-inv-2"], widths: [1, 1], h: 283, gapPx: 10 },
    {
      t: "p",
      font: s,
      text: "The required investigation for complete eye care is available at Nari Uddug Kendra Eye Hospital under the same roof. So the patients from the remotes do not require moving to other places for investigations. The ocular investigation facilities are available in the hospital. During the reporting period the reported numbers of investigations were done for the patient’s treatments and surgery required",
    },
    { t: "h", font: s, small: true, text: "Refractive Error Management:" },
    {
      t: "p",
      font: s,
      text: "Refractive error management profile of Nari Uddug Kendra Eye Hospital is quite outstanding from the other eye service providers in Savar upazila. The Refraction departments prescribe the glass or contact lens as interventions, as well as provide the low vision care for the patients with poor vision. At the age of around 40 years’ peoples suffer with the difficulties for reading at near, holding books far away from the eye is called presbyopia. And there are other types of refractive errors which can see in all age group and sex. During the reporting period total 214 walk in patients done their refraction test from the base hospital out of 214 were identified as refractive error.",
    },
    { t: "h", font: s, small: true, text: "Optical Dispensation Unit:" },
    {
      t: "p",
      font: s,
      text: "There is well facilitated optical shop in Nari Uddug Kendra Eye Hospital from where patients can easily purchase required spectacles with low cost compare with other providers in the town. During the reporting period total 214 spectacles prescribed and among them 205 patients purchased spectacles from the NUKEH shop. The average spectacle acceptance rate was 96% based on total prescribed.",
    },
    { t: "h", font: s, small: true, text: "Medicine Services (Pharmacy):" },
    {
      t: "p",
      font: s,
      text: "There are well facilities for purchasing the medicine from Nari Uddug Kendra Eye Hospital which is full with all the required ocular drugs including the local and foreign products, is making the eye care services more intense and one stop for the accessed patients at NUKEH. Thus, the chock full collections of eye medicine is to ensure the quick access, getting the right medicine at right time with good quality. All this cycle of medication would help the faster healing the eye disease thus contribute to reduce the avoidable blindness. During the reporting period total 773 patients taken the medicine from the medicine corner of the hospital.",
    },
    { t: "c", size: "lg", text: "In Patient Department (IPD)" },
    {
      // sans face on the live page
      t: "p",
      text: "The In Patients department stands for the surgical patients’ admission, doing different types of eye surgeries and their management. Its service length comes to end by the post-operative counseling and patient discharge. They also ensure the post-operative patients follow. Which is indirectly contributing tin good visual out comes by reducing the infection case or in time management. For male & female there is separate accommodation is there at Nari Uddug Kendra Eye Hospital. Total it has an arrangement for total 20 patients, including 2 cabin facilities.",
    },
    { t: "h", font: s, small: true, text: "Surgeries Performed During the Reporting Period:" },
    { t: "p", font: s, text: "The following types of surgeries are performed in Nari Uddug Kendra Eye Hospital –" },
    { t: "imgs", seeds: ["nukeh-surg-1", "nukeh-surg-2"], widths: [1, 1], h: 283, gapPx: 18 },
    { t: "h", font: s, small: true, text: "Cataract Surgery-" },
    {
      t: "p",
      font: s,
      text: "During the reporting period a total of 46 cataract surgeries have been performed through the skilled surgeon of Nari Uddug Kendra Eye Hospital.",
    },
    { t: "h", font: s, small: true, indent: true, text: "Duct Surgeries-" },
    { t: "ul", font: s, items: ["DCT Surgery", "DCR Surgery"] },
    {
      t: "p",
      font: s,
      text: "During the reporting period a total of 11 Duct surgeries have been performed through the skilled surgeon of Nari Uddug Kendra Eye Hospital.",
    },
    { t: "h", font: s, small: true, indent: true, text: "Other Minor Services-" },
    { t: "ul", font: s, items: ["Pterygium Surgery", "Chalazion Surgery"] },
    {
      t: "p",
      font: s,
      text: "During the reporting period a total of 06 minor surgeries have been performed through the skilled surgeon of Nari Uddug Kendra Eye Hospital.",
    },
    { t: "h", font: s, size: "lg", text: "Conduct intensive out-reach Programs for patients screening camps:" },
    { t: "imgs", seeds: ["nukeh-orp-1", "nukeh-orp-2"], widths: [530, 412], h: 313, gapPx: 12 },
    {
      t: "p",
      font: s,
      text: "There is a strong outreach department with some personnel’s who conducted the community-based eye screening camp in the hard-to-reach area to provide   accessible, affordable eye care services for remote community people. Cataract patient is identified through the camp and perform surgery in the Nari Uddug Kendra Eye Hospital by providing transport and other facilities for the patients.",
    },
    {
      t: "p",
      font: s,
      text: "During the reporting period NUKEH outreach team conducted total 43 camps where 1250 patients were screened. Through the eye screening camp there identified 126 cataract patients and 16 patients performed cataract surgery and 143 patients corrected their vision error by refraction test & 54 patients purchased spectacles and 227 patients purchased medicines from the camp site.",
    },
    { t: "h", font: s, size: "lg", text: "Occupational Eye care for RMG Workers:" },
    { t: "imgs", seeds: ["nukeh-rmg-1", "nukeh-rmg-2", "nukeh-rmg-3"], widths: [1, 1, 1], h: 235, gapPx: 7 },
    {
      t: "p",
      font: s,
      tight: true,
      text: "A total of 3038 workers get screened. Among them, 2796 (92.03%) workers identified with different eye diseases or conditions. Out of 3038 workers 604 workers (19.88%) got on spot free spectacles. Among them 295 (48.84%) were female and 309 (51.15%) were Male workers. Among the 3038 workers 894 workers (29.43%) workers got the free medicine. Among of them 449 (50.22 %) were female and 445 (49.78 %) were male workers.",
    },
    {
      t: "p",
      font: s,
      text: "During this reporting period total six (6) garments factories in different locations of Dhaka (2), Gazipur (4) have participated in this program. From these garments out of total 41 identified surgery patients (garments workers), 12 patient eye surgery has been completed. All the surgeries take place at the Nari Uddug Kendra Eye Hospital, Ashulia, Savar, Dhaka.",
    },
    { t: "h", font: s, size: "lg", text: "Occupational Eye Care Awareness Rising:" },
    { t: "imgs", seeds: ["nukeh-aware-1", "nukeh-aware-2"], widths: [1, 1], h: 283, gapPx: 10 },
    {
      t: "p",
      font: s,
      text: "Health education session on primary eye care was organized in each factory. Total 18 batches of orientation sessions have been conducted in 6 days in all factories for three different groups of stakeholders. The worker’s orientation sessions aimed to make them understand the most common causes of blindness, how to protect themselves and family members from losing eye sight. Make them familiar with the eye care service point in their surroundings areas.",
    },
    {
      t: "p",
      font: s,
      text: "Three set of orientation course module has been designed with necessary information and messages developed by Dr. Mahbuba Khondaker.",
    },
    {
      t: "p",
      font: s,
      text: "All these sessions are conducted by eye doctor. The factories do not have formal training center or large sitting spaces. Therefore, some of the orientation sessions conducted in the dinning spaces with fewer facilities for the participants. A total of 638 participants from 6 factories were attended the orientation sessions.",
    },
  ],
  prev: { label: "Egarosindur Community Hospital", to: "/nuk-programs/egarosindur-community-hospital" },
  next: { label: "Women's Cancer Control Program", to: "/nuk-programs/womens-cancer-control-program" },
};
