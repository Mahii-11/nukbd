// Content for the Kishoreganj Eye Hospital (KEH) detail page. Block types: see egarosindurHospital.js and ProgramDetail.jsx.
// Typos ("ere care", "ophthlmologists", the repeated Refraction item ...) are kept as on the live page. Photos are placeholders.

const ph = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

const s = "serif";

export const kishoreganjEyeHospital = {
  title: "Kishoreganj Eye Hospital (KEH)",
  sub: "An Inclusive & Gender Responsive Eye Care Provider",
  image: ph("keh-hero", 1440, 814),
  aspect: "720 / 407",
  blocks: [
    { t: "h", font: s, small: true, text: "Background:" },
    {
      t: "p",
      font: s,
      text: "Kishoreganj Eye Hospital is established by Nari Uddug Kendra (NUK) by the support of Christian Blindness Mission (CBM), Germany is incorporated in 2006 at NUK Eye care service, initially started in 2003 at Egarosindur Community Hospital which had expansion in 2005 at the regional office, NUK in Kishoreganj Sadar. The hospital has always been at the forefront of every community based ophthalmic care in Kishoreganj has several firsts to its credit. The Hospital is engaged in conducting frequent outreach eye camps, free vision screening and awareness rising on eye programs for school children, unprivileged folks of all age group and doing large no of cataract surgeries, for reducing avoidable blindness and early childhood blindness from the region, developed an excellent team of skilled Ophthalmologist and surgeons, to assist in its growth plans. It remains the first and only independent secondary for eye hospital in the district of Kishoreganj, with a population of 3.5 million.  Since the inception over the last 19 years, Kishoreganj Eye Hospital provided services to some **907,719** including **42,880** Cataract surgeries from Kishoreganj and neighboring districts includes Mymensingh, Narsingdi, Bhaluka, Gazipur and Gaforgaon received treatment from Kishoreganj Eye Hospital.",
    },
    { t: "p", font: s, text: "Also, Kishoreganj Eye Hospital, Nari Uddug Kendra (NUK) and ANDHERI HILFE" },
    {
      t: "p",
      font: s,
      text: "Bonn, Germany jointly conducted a Project on **“Elimination of avoidable blindness in Kishoreganj and adjacent districts through Kishoreganj Eye Hospital”** were initiated since July 2015. During July 2023 - June 2024 this project has served 8,380 adult patients and 4,420 children, in total 12,800 people were served and prevented them from different types of eye diseases induced blindness in Kishoreganj District. Among them 790 were adult blinds due to cataract. After the IOL implantation surgery (SICS) they regained their functional vision. It also has provided free spectacles for 270 and free medicine for 321 poor patients.",
    },
    { t: "h", font: s, size: "lg", text: "Goal:" },
    {
      t: "p",
      font: s,
      text: "The goal of the Kishoreganj Eye Hospital is to provide high quality eye care services to the rural poor for prevention and control of needless and avoidable blindness in Bangladesh.",
    },
    { t: "h", font: s, size: "lg", indent: true, text: "Objectives:" },
    {
      t: "ul",
      font: s,
      items: [
        "Provide the intensive eye care facilities for non-privileged and privileged population through base hospital and camps.",
        "Ensure the quality and low cost ere care   services (70% lesser than the usually private practitioners)",
        "Scope with VISION2020 aim for eradicating the needless blindness due to avoidable eye diseases and conditions",
        "Easily accessible and affordable services for all age groups and gender away from the metropolitan area",
      ],
    },
    { t: "h", font: s, size: "lg", indent: true, text: "Service Characteristics:" },
    {
      t: "ul",
      font: s,
      items: [
        "One Stop & Every Day Hospital in round the year for complete eye care solutions in the district.",
        "Recognized as only one full pledge eye hospital, and the major eye centers in the 17 upazila of mentioned region.",
        "Has several creditable achievements such as suture less Cataract Surgery (both the SICS & Phaco Emulsification), No G. Anesthesia Cataract Surgery. All types of ducts and other minor eye surgery in the town surgeries, highly skilled optical section with on spot spectacle delivery with in very short time.",
        "Skilled and motivated team of Ophthalmologists and Surgeons, to support the core team. Successful expansion of satellite clinic (vision center) at Pakundia upazila, Kotiadi upazila, Karimganj upazila, Nikli upazila, Tarail upazila and Itna upazila with expansion to Mitomion, Austoragram.",
        "The hospital with a special emphasis on poor women and children, provide preventive & curative quality eye care for all at low and compensated cost in the area.",
        "In KEH destitute patients are decide on for free cataract surgery and spectacles Core **Activities:**",
      ],
    },

    { t: "h", font: s, size: "xl", text: "The Out Patient Departments (OPD) Covers the following services:" },
    {
      t: "ul",
      font: s,
      compact: false,
      items: [
        { b: "Eye Consultation & Screening", sub: ["Eye disease diagnosis by specialist ophthalmologists", "Detection of common and complex eye conditions"] },
        { b: "Refraction Test & Vision Assessment", sub: ["Determination of eye power", "Diagnosis of myopia, hyperopia, and astigmatism"] },
        { b: "Refraction Test & Vision Assessment", sub: ["Determination of eye power", "Diagnosis of myopia, hyperopia, and astigmatism"] },
        { b: "Prescription of Glasses", sub: ["Prescription of corrective lenses based on need", "Accurate power report after refraction test"] },
        { b: "Slit Lamp Examination", sub: ["Microscopic examination of the anterior segment (cornea, conjunctiva, iris)", "Assessment of infections or eye injuries"] },
        { b: "Intraocular Pressure (IOP) Test", sub: ["Eye pressure measurement for glaucoma diagnosis"] },
        { b: "Fundus / Retina Examination", sub: ["Examination of the posterior segment (retina)", "Detection of diabetic retinopathy and other retinal diseases"] },
        { b: "Minor Procedures & Eye Dressing", sub: ["Eye cleaning, application of drops, dressing changes", "Minor treatments such as removal of foreign particles"] },
        { b: "Patient Counseling", sub: ["Advice on diagnosis and treatment plan", "Instructions for eye care and lifestyle management"] },
        { b: "Referral for Surgery (If Required)", sub: ["Referral to hospital for surgical intervention if necessary", "Preparation for surgeries like cataract, DCR, DCT, etc."] },
        { b: "Affordable Services", sub: ["High-quality eye care at low cost", "Special support for the poor and underprivileged"] },
      ],
    },

    { t: "h", font: s, size: "xl", text: "The In Patient Department (IPD) Covers the following services:" },
    {
      t: "ul",
      font: s,
      items: [
        { b: "Post-operative Care for Eye Surgeries", sub: ["Cataract Surgery (SICS & Phaco)", "Duct Surgeries", "Other Minor Surgeries."] },
        { b: "Full-Time Bed Facility", sub: ["Indoor admission with monitoring", "Observation beds for critical patients", "Clean and safe environment for patient stay"] },
        { b: "Doctor's Daily Round", sub: ["Daily rounds conducted by experienced ophthlmologists.", "Regular assessment and update of treatment plans"] },
        { b: "Nursing Support", sub: ["24/7 nursing care by trained professional", "Medicationadministration, eye drops, and basic eye care."] },
        { b: "Medication Administration", sub: ["Timely delivery of prescribed medicines and injections", "Administered according to doctor's injections"] },
        { b: "Post-surgical Dressing & Eye Care", sub: ["Eye bandage removal and dressing changes", "Infection control guidance and care services."] },
        { b: "Patient Counseling & Discharge Guidelines", sub: ["Counseling for patients and family members on treatment and recovery", "Clear discharge instructions and follow-up schedule"] },
        { b: "Admission & Billing Services", sub: ["Patient admission processing", "Affordable treatment and financial support services."] },
      ],
    },

    { t: "h", font: s, size: "xl", text: "Out Reach Program (ORP)" },
    {
      t: "ul",
      font: s,
      items: [
        "Conduct intensive out-reach Programs for patients screening camps (PSC)",
        "Vision Center Activity.",
        "School children eye screening activity",
      ],
    },

    { t: "gap" },
    { t: "img", seed: "keh-waiting", h: 480 },
    { t: "c", sans: true, text: "Out Patients Department (OPD)" },
    { t: "h", font: s, small: true, text: "Eye Specialist Consultation:" },
    {
      t: "p",
      font: s,
      text: "The consultation faculties in Kishoreganj Eye Hospital is split into few steps, this are after the registration each patient will go for their eye sight testing and the patient’s ocular complaints and previous history of diseases as well as the systemic illness history also will be recorded here. After that the patients go to Medical Officer. According to patient’s requirement after doing the investigation the eye consultant will advise the medicine/ surgeries. During the reporting period total 38,153 patients were consulted & treated through base hospital Out Patient Department (OPD).",
    },
    { t: "h", font: s, small: true, text: "Eye Investigations:" },
    {
      t: "p",
      font: s,
      text: "All required investigation for complete eye care is available at Kishoreganj Eye Hospital under the same roof. So the patients from the remote areas do not need to go to other places for investigations. The ocular investigation facilities are available in the hospital. During the reporting period all reported numbers of investigations total of 34,952 were done for the patient’s complete treatments.",
    },
    { t: "h", font: s, small: true, text: "Refractive Error Correction and Management:" },
    {
      t: "p",
      font: s,
      text: "Refractive error management profile of Kishoreganj Eye Hospital is quite outstanding from the other eye service providers in Kishoreganj District. The Refraction departments prescribe the glass or contact lens as interventions, as well as provide the low vision care for the patients with poor vision. During the reporting period a total of 14,463 walk in patients done their refraction test from the base hospital out of 15,759 were identified as refractive error.",
    },
    { t: "h", font: s, small: true, text: "Optical Dispensation Unit:" },
    {
      t: "p",
      font: s,
      text: "There is well facilitated optical shop in Kishoreganj Eye Hospital from where patients can easily purchase required spectacles with low cost compare with other providers in the town. During the reporting period total 14463 spectacles prescribed and among them 6324 patients purchased spectacles from the KEH shop. The average spectacle acceptance rate was 44% based on total prescribed.",
    },
    { t: "h", font: s, small: true, text: "Medicine Services (Pharmacy):" },
    {
      t: "p",
      font: s,
      text: "There is well facilities for purchasing the medicine from Kishoreganj Eye Hospital which is full with all the required ocular drugs including the local and foreign products, is making the eye care services more intense and one stop for the accessed patients at KEH. During the reporting period total 20,829 patients taken the medicine from the medicine corner of the hospital.",
    },
    { t: "h", font: s, small: true, text: "In Patient Department (IPD)" },
    {
      t: "p",
      font: s,
      text: "The in Patients Department (IPD) stands for the different types of eye surgeries and their management including patient’s admission, surgery done and after surgery services and advises. Its service length comes to end by the post-operative counseling and patient discharge. They also ensure the post-operative patients follow. Which is indirectly contributing tin good visual out comes by reducing the infection case or in time management. For male & female there is separate accommodation is there at Kishoreganj Eye Hospital. Still now KEH does have any segregated accommodation for the subsidized patients to reduce his operating cost. Total it has an arrangement for total 20 patients, including 4 cabin facilities.",
    },
    { t: "h", font: s, small: true, text: "Surgeries Performed During the Reporting Period:" },
    { t: "p", font: s, text: "The following types of surgeries are performed in Kishoreganj Eye Hospital" },
    { t: "h", font: s, small: true, text: "– Cataract Surgery-" },
    { t: "img", seed: "keh-surgery", h: 480 },
    {
      t: "p",
      font: s,
      text: "During the reporting period a total of 2351 cataract surgeries have been performed through the skilled surgeon of Kishoreganj Eye Hospital.",
    },
    { t: "h", font: s, small: true, indent: true, text: "Duct Surgeries" },
    { t: "ul", font: s, items: ["DCR Surgery", "DCT Surgery"] },
    {
      t: "p",
      font: s,
      text: "During the reporting period a total of 573 Duct surgeries have been performed through the skilled surgeon of Kishoreganj Eye Hospital.",
    },
    { t: "h", font: s, small: true, text: "Other Minor Services -" },
    { t: "ul", font: s, items: ["Pterygium Surgery", "Chalazion Surgery"] },
    {
      t: "p",
      font: s,
      text: "During the reporting period a total of 333 minor surgeries have been performed through the skilled surgeon of Kishoreganj Eye Hospital.",
    },

    { t: "gap" },
    { t: "c", text: "Out Reach Programs:" },
    { t: "imgs", seeds: ["keh-orp-1", "keh-orp-2"], widths: [1, 1], h: 400, gapPx: 15 },
    { t: "gap" },
    { t: "h", font: s, small: true, text: "Conduct intensive out-reach Programs for patients screening Camps (PSC):" },
    {
      t: "p",
      font: s,
      text: "There is a strong outreach department with Camp Organizer who regularly mobilizes community people and conduct Intensive Eye Screening Camps. The objectives of the PSC are to provide accessible, affordable eye care services for community people lives in remote areas. Basically, Cataract patient are identified through the camp and transport them to base hospital for performing surgeries in the base hospital in Kishoreganj Eye Hospital.",
    },
    { t: "p", font: s, text: "All patients receive pick up and drop services by the KEH Bus from and to the hospital and patients’ home." },
    {
      t: "p",
      font: s,
      text: "During the reporting period KEH outreach team conducted a total of 229 camps where 11263 patients were screened. Through the eye screening camps 1510 cataract patients were identified and 733 patients performed cataract surgery. Also 1800 patients corrected their vision error by refraction test & 713 patients purchased spectacles and 3019 patients purchased medicines from the camp site.",
    },
    { t: "h", font: s, small: true, text: "Childhood blindness preventions program: Free eye screening for 0-16 years community & school children" },
    { t: "imgs", seeds: ["keh-child-1", "keh-child-2"], widths: [1, 1], h: 330, gapPx: 18 },
    {
      t: "p",
      font: s,
      text: "NUK-KEH has conducted the eyesight screening programs at schools and madrasah of the Kishoreganj district. With the purpose to early detection the eye sight problems or any other eye complications of children and take measures to overcome the problems through proper treatment. Kishoreganj Eye Hospital conducted **12** eye sight screening camps for schools’ children in different upazilas (sub district) of Kishoreganj district under the project. During the reporting period total **3492** students were screened their eyes. Out of the total screened students 111 were identified with refractive error and done their refraction test.  After the refraction test, 100 students received spectacles at free of cost. Students who received spectacles feel much better and comfortable.",
    },
    { t: "h", font: s, small: true, text: "Orientation on Awareness rising of Eye Problems and Gender Disparity in Students with Teachers at schools:" },
    { t: "imgs", seeds: ["keh-orient-1", "keh-orient-2"], widths: [1, 1], h: 500, gapPx: 15 },
    {
      t: "p",
      font: s,
      text: "Under the component of the project in Kishoreganj District, a total of 24 orientation sessions will be organized into this project. During the reporting period, 24 orientation sessions have been organized in 10 upazila of Kishoreganj district. The main purpose of the orientation would be to sensitize the common eye diseases, eye health care and the gender discrimination dimension in eye care, care for women and to take measures to reduce the disparity. Through 24 trainings total of 2390 participants such as school students with teachers were oriented on common eye diseases, eye health care and gender disparity in eye care.",
    },
    { t: "h", font: s, small: true, text: "Celebration the 18th anniversary of the Kishoreganj Eye Hospital:" },
    {
      t: "p",
      font: s,
      text: "14 May is the day of the anniversary of Kishoreganj Eye Hospital. Every year KEH and NUK jointly celebrates this day with different activities. On the occasion of the 18th anniversary of KEH, a free eye screening camp was organized by Kishoreganj Eye Hospital. The eye screening is done free of cost at the base hospital. In the day-long eye screening activity.",
    },
    {
      t: "p",
      font: s,
      text: "A discussion session has been organized by Kishoreganj Eye Hospital and Nari Uddug Kendra on the occasion of the 16th anniversary of KEH. The session discussed the 18 years of achievement of KEH and get the speech from staff. This discussion session was chaired by the Executive director, NUK with the participation of all staff of Nari Uddug Kendra. This discussion session ended with the different entertainment activities.",
    },
    { t: "gap" },
    { t: "h", font: s, small: true, text: "World Sight Day Observation 2023:" },
    { t: "imgs", seeds: ["keh-wsd-1", "keh-wsd-2"], widths: [1, 1], h: 500, gapPx: 25 },
    {
      t: "p",
      font: s,
      text: "Each year the Kishoreganj Eye Hospital celebrates World Sight Day with the coordination of Nari Uddug Kendra (NUK) which is funded by Andheri Hilfe. The program includes rallies, awareness raising miking with songs on eye diseases and free eye care services to poor patients with disability and local ethnic groups. Kishoreganj Civil Surgeon Officer Dr. Saiful Islam was the chief guest in this program. Kishoreganj Civil Surgeon Officer Dr. Saiful Islam inaugurated this rally.",
    },
    {
      t: "p",
      font: s,
      text: "A total of more than 70 people including 20 rickshaws participated in this rally. On this day, a total of 199 poor patients of govt. Ashroyon project with disability screened their eyes. Among them 41 patients received free refractive error tests, 48 patients were provided with free medicines and 31 patients were provided spectacles free of cost. Out of the total screened patients, 16 patient’s patients were identified with cataracts. Out of these patients, a total of 04 patients had cataract surgery performed on this day and the rest of the patients will perform as their convenient time.",
    },
  ],
  next: { label: "Egarosindur Community Hospital", to: "/nuk-programs/egarosindur-community-hospital" },
};
