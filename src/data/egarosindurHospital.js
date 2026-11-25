// Content for the Egarosindur Community Hospital detail page.
// Block types: h (bold heading), p (paragraph; **x** = bold), ul (bullets), c (centered heading), imgs (photo row), gap (extra space).
// font: "serif" switches a block to Times New Roman, as on the live page. Photos are placeholders.

const ph = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const egarosindurHospital = {
  title: "Egarosindur Community Hospital",
  sub: "ECH",
  image: ph("ech-hero", 1440, 754),
  blocks: [
    { t: "h", text: "Egarosindur Community Hospital", indent: true },
    {
      t: "p",
      text: 'Egarosindur Community Hospital was established in October 2000 with financial assistance from the Japanese Embassy for addressing maternal, child and adolescent girls\' health care as well as for providing basic health care services to the poorest community of Pakundia Upazila in Kishoreganj district. Nari Uddug Kendra (NUK) started its **"Integrated Health & Family Development Project"** following the devastating flood and cyclone in 1998 in the locality. As an expansion of its health care, NUK set up the Egarosindur Community Hospital in Egarosindur Union under Pakundia Upazila where there was serious lack of basic health care facilities.',
    },
    {
      t: "p",
      text: "The Egarosindur Community Hospital has been restructured and is being developed as an individual eye hospital in Pakundia Upazila to address the serious lack of eye health care facilities.",
    },
    { t: "h", text: "Goal:", tight: true },
    {
      t: "p",
      tight: true,
      text: "The immediate goal of the project is sustainable improvement of the eye care service and health status of women and children in the rural population. The long-term goal is to provide low-cost medical services to the total population of Kishoreganj district, particularly the poorer section of Pakundia and other adjacent areas of the hospital.",
    },
    { t: "h", text: "Objectives:" },
    {
      t: "ul",
      items: [
        "Make the eye care services accessible and affordable for the hard-to-reach area people.",
        "To identify cataract patients and increase the surgery volume of base hospital.",
        "To mobilize community people for getting special eye care services from Kishoreganj Eye Hospital.",
        "Increase the women and children access in the eye care according to NUK's motto.",
        "To reduce the mortality and morbidity rates associated with diseases, malnutrition through providing antenatal, postnatal care counseling and sanitary conditions.",
        "To address the gender dimension of health problems (i.e. women's exclusion from participating in basic health care services in the locality).",
        "To organize community-based health promotion and health care services.",
        "To mobilize community people for getting services from base hospital.",
        "To improve awareness of safe motherhood, preventive health care, and access to health services in Pakundia Upazila through community-based gender-focused outreach and clinic-based health care facilities.",
      ],
    },

    { t: "h", font: "serif", text: "Background of the NUK and SOL’s Friendship Project:" },
    {
      t: "p",
      font: "serif",
      text: "Nari Uddug Kendra (NUK), is a non- government women development organization. NUK is operating several projects for long term for gender balance in our society. Integrated Services for Women Industrial Workers project is one of the important and significant activities of NUK where we provide necessary support to ensure social compliance within the garment factory to improve the social, environmental and working condition of the large number of workers engaged in the sector.",
    },
    {
      t: "p",
      font: "serif",
      text: "Anowara Group is a renowned group of RMG factory in Bangladesh. NUK supported the respective group to develop their social, legal and environmental compliance standard up to the highest level to meet the requirements of any eminent buyers around the world. While working with Anowara Group, Mr. Mahabub Alam, Managing Director of Anowara group introduced Mr. Alian Milgrom, General Manager SOL’s Communication Wear with NUK to explore the opportunity of working together to meet the corporate social responsibility. As a part of the CSR SOL’s were seeking a possible partner to support some welfare activities especially health care for the poor. Hence in the introductory meeting an opportunity came up for both the parties to discuss and funding an opportunity to support the operational fund for smooth operation of Egarosindur Community Hospital (ACH) run by NUK.",
    },
    {
      t: "p",
      font: "serif",
      text: "NUK and SOL’s Friendship Project was formally inaugurated at Egarosindur Community Hospital on 24 April 2007 in Kishoreganj by Mr. Salomon MILGROM, Chairman of SOL’s Communication Wear, Mr. Alian Milgrom, General Manager SOL’s, Mr. Mitsuya Kodama, Consultant Japan Embassy and Mr. Mahabub Alam, Managing Director Anowara Group also present on the occasion. Executive Director of Nari Uddug Kendra presided over the ceremony.",
    },

    { t: "h", text: "Hospital Services:" },
    { t: "h", font: "serif", small: true, indent: true, text: "Out Patients Department (OPD):" },
    {
      t: "ul",
      font: "serif",
      compact: true,
      items: [
        "Maternal and child care unit;",
        "Full Pledged Eye Care unit;",
        "Dental Unit;",
        "Physiotherapy Unit;",
        "Pathological Lab;",
        "E.C.G Unit;",
        "X-Ray Unit;",
        "Ultra-Sonogram;",
        "EPI Department.",
      ],
    },
    { t: "h", font: "serif", small: true, indent: true, text: "In-patients (IPD)" },
    {
      t: "ul",
      font: "serif",
      compact: true,
      items: [
        "Perform normal delivery/child birth;",
        "Perform small surgeries;",
        "Perform minor dental surgery",
        "Perform Cataract surgery",
        "Perform Duct & other surgery",
      ],
    },
    { t: "h", font: "serif", small: true, indent: true, text: "Outreach Program:" },
    {
      t: "ul",
      font: "serif",
      compact: true,
      items: [
        "Community based Intensive medical camps;",
        "Blood grouping Camp for School Students.",
        "Community based Eye Screening Camp",
        "Eye Sight Screening Camp for School Children;",
        "Community based Disability Rehabilitation Camp;",
        "Conduct Community based Oral Health Screening Camp.",
      ],
    },

    { t: "gap" },
    { t: "c", text: "Out Patients Department (OPD)" },
    { t: "imgs", seeds: ["ech-opd-1", "ech-opd-2"], widths: [213, 231], h: 175 },
    {
      t: "p",
      font: "serif",
      text: "The Outpatient’s Department is an entry point of the hospital. Patients came with any sorts of health complaints entertain by the OPD medicine doctor counter and referred to the respective departments. Outdoor patients are seen from 9.00 a.m. to 5:00 p.m. Patients are referred to Anti-natal, postnatal care, reproductive health counseling, and consultation, pediatric, Eye Care services, physiotherapy and Dental departments. During the reporting period a total 8527 patient s received services from different departments of the hospital both in base hospital and outreach program.",
    },

    { t: "gap" },
    { t: "c", text: "Eye Care Services" },
    { t: "imgs", seeds: ["ech-eye-1", "ech-eye-2"], widths: [219, 219], h: 136, gapPx: 7 },
    {
      t: "p",
      font: "serif",
      text: "The Eye Care Department provides eye consultation and treatment; primary eye examination & investigations and performed cataract and other surgeries. During the reporting period a total of 2227 eye patients were consulted and treated in the base hospital by skilled eye care medical officer; On the other hand, total 1099 patients identified Both Hospital & Outreach Program Camp with refractive error and 980 patients tested their refraction and 786 patients received spectacles to see properly. There performed total 367 cataract surgery under the in patient’s departments (IPD) of the hospital and 45 patients performed DCR, 61 DCT and 32 Pterygium and 03 Chalazion surgeries during the reporting period.",
    },

    { t: "gap" },
    { t: "h", font: "serif", small: true, text: "Outreach Program (Health camps in the Rural Community)" },
    {
      t: "p",
      font: "serif",
      text: "There has a team of outreach departments in the hospital who conducted the medical and eye screening camp at the community level in different areas of the Kishoreganj district. During the reporting period, the outreach team conducted a total of 114 camps from where 5731 patients were screened and treated.",
    },
    { t: "imgs", seeds: ["ech-out-1", "ech-out-2"], widths: [220, 215], h: 175, gapPx: 8 },
    {
      t: "p",
      font: "serif",
      text: "In the reporting period total of 549 patients were identified with refractive error both in the camps. A total of 506 patients were done refraction test and among them, 390 patients received spectacles for correction of their vision. The remaining patients did not receive spectacles due to various reasons like they have no money instantly to buy spectacles. Usually, female patients did not take decisions about spectacle use until their family/male guardians allow them to use spectacles.",
    },

    { t: "gap" },
    { t: "c", text: "Eye Surgery:" },
    { t: "imgs", seeds: ["ech-surg-1", "ech-surg-2"], widths: [201, 238], h: 205, gapPx: 5 },
    { t: "gap", small: true },
    {
      t: "p",
      font: "serif",
      text: "Blindness is next to death and the cause of poverty. In Bangladesh, 80% of blindness cause due to Cataracts. These specialty services, not all medical doctors can treat the diseases. Only a specialized doctor with a Diploma in of Ophthalmology can treat eye disease and the expert Surgeon can perform the cataract surgeries. WHO lunch a global campaign called “Vision 2020” to eradicate the Blindness by 2020. Bangladesh is far behind the scale of elimination of the avoidable Blindness (Cataract). During the reporting period a total of 759 patients identified as cataract patients in eye screening at the camps. Out of them total 284 cataract Surgeries done from eye camps under the outreach program.",
    },

    { t: "gap" },
    { t: "h", font: "serif", small: true, text: "Maternal and Child Care (ANC & PNC)" },
    {
      t: "p",
      font: "serif",
      text: "Anti-natal and post-natal checkups are regularly maintained in the hospital by a skilled medical officer and experienced midwifery Nurse. Home visits are made by the female field organizers to all those who are pregnant or have given birth. Anti-natal cares include regular health and baby growth checkup, health education and immunization. During the reporting period a total 105 female patients received services on general health problems where 28 were done their anti-natal checkup from the hospital.",
    },
    {
      t: "p",
      font: "serif",
      text: "Doctor regularly maintains medical check-up and laboratory tests for pregnant mothers including providing safe delivery services and childcare facilities. The hospital also provides family planning methods and makes contraceptives available. Child growth monitoring, immunization along with other regular treatment for children is also maintained regularly. During the reporting period, 68 female received Vaccine on Tetanus.",
    },
    { t: "h", font: "serif", small: true, indent: true, text: "Children’s Immunization (EPI Centre):" },
    {
      t: "p",
      font: "serif",
      text: "Expanded Program on Immunization (EPI) is carried out by the government nationwide for Children of 0-5 year's age. Under the program BCG, DPT I, II, III, OPV, and measles vaccination are administered to the children. Government sponsored one of the permanent EPI centers at Egarosindur Community Hospital since June 2003",
    },
    { t: "imgs", seeds: ["ech-epi-1", "ech-epi-2"], widths: [217, 218], h: 204, gapPx: 9 },
    {
      t: "p",
      font: "serif",
      text: "Since then, it has been administering the vaccines to the groups of children of 0-5 age and pregnant women every week. Government trained the Nurses of the hospital and supplies the vaccination regularly. During the reporting period a total of 144 children received the EPI services which were provided in weekly basis in the EPI center.",
    },

    { t: "gap" },
    { t: "h", font: "serif", small: true, text: "The health workers also offer the following services on EPI Day:" },
    {
      t: "ul",
      font: "serif",
      items: [
        "Ante-natal and post-natal care (ANC, PNC);",
        "Tetanus Toxic vaccination for pregnant women",
        "Health education; and",
        "Counseling to Pregnant Mothers.",
      ],
    },

    { t: "gap" },
    { t: "h", font: "serif", small: true, indent: true, text: "Pathological Lab:" },
    {
      t: "p",
      font: "serif",
      text: "The pathology department is working with a well-equipped unit since July 2002. It started in a small sphere. But nowadays it is working more or less all common tests including verities of blood test (like Blood for a routine examination, VDRL, Blood sugar, Vidal test, MP test, HbsAg, Serum bilirubin, Serum urea, Serum keratinize, ASO titer, RA test, SGPT & Serum uric acid (Urine & Stool examination, Pregnancy test also done here). Out of the total patient in base hospital 384 patients were received different pathological services.",
    },

    { t: "gap" },
    { t: "h", text: "Visitor of the Hospital:", tight: true },
    {
      t: "p",
      tight: true,
      text: "In the reporting period two foreigner visitors came from France to visit Egarosindur Community Hospital (ECH) as representative of Solos. Dr. karlos and lauren visit the Hospital and its eye camp and others programs.  Dr. karlos was an Ophthalmologist and he has screened patients in the Hospital.",
    },
    { t: "h", text: "Conclusion:" },
    {
      t: "p",
      text: "Since the target groups of the hospital primarily are the poor women, children and the elderly people and the entire poor population groups of the district, most of the patients has no ability to pay the standard fees for the services. It is therefore; NUK needs external support to continue the services with subsidized rates. Hospital patient have increased then the previous year. Now hospital created more demands for the services from qualified doctors for Eye, general, dental department to provide quality health services.",
    },
  ],
  prev: { label: "Kishoreganj Eye Hospital (KEH)", to: "/nuk-programs/kishoreganj-eye-hospital-keh" },
  next: { label: "Nari Uddug Kendra Eye Hospital", to: "/nuk-programs/nari-uddug-kendra-eye-hospital" },
};
