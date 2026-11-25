// Content for the Self Defense (Karate) Training for Girls and Young Women detail page. Block types: see ProgramDetail.jsx.
// The whole page is set in Times (serif). Original typos ("Girlls", "Rifels", "supervise" ...) are kept. Photos are placeholders.

const s = "serif";
const h = (text, extra) => ({ t: "h", font: s, small: true, text, ...extra });
const sub = (text) => ({ t: "h", font: s, small: true, italic: true, indent: true, text });
const p = (text, extra) => ({ t: "p", font: s, text, ...extra });
const ip = (text, extra) => p(text, { pad: true, ...extra });

const peach = "#fad5b6";

export const karateTraining = {
  title: "Self Defense (Karate) Training for Girls and Young Women",
  sub: "Previous Program",
  image: "https://picsum.photos/seed/karate-hero/888/466",
  aspect: "444 / 233",
  blocks: [
    h("Background", { tight: false }),
    p(
      "This project is about to provide karate training to the schools going girls to increase their physical and mental confidence and necessary skill to protect themselves from any odds and bodily harassment on their way to and from schools. According to the government statistical report, 87% women are the victims of some form of gender based violence at the hands of their male counterparts. As per UNDP’s Gender Inequality Index of 2012, Bangladesh ranked 111 out of 186 countries in terms of occurrence of violence. Young and adolescents girls are the frontline victims, who neither secure on their way to and from schools or being at home. Due to social taboos, any forms of physical and sexual assault being a part of family honor, sexually assaulted girls socially die as soon as it discloses. According to local newspaper report, during January-March 2015, 43 women including young girls were sexually harassed and of them 2 committed suicide and 1 was not able to attend school for the fear of stalkers.",
    ),
    p(
      "With a view to assure self security and make girls mobility and safe stay at home the project has been initiated by NUK in assistance with The American Centre, US Embassy, Dhaka to provide karate skill training to girls. So that girls become skilled and confident enough to protect themselves from any kind of harassment and violence that they may face in their day to day life. Although a large number of NGOs are in Bangladesh; there are hardly any organization that are addressing the issues allied with women’s safety and security. Very few of them are working effectively regarding violence against women and enhancing their security. To overcome these constrain, NUK decided to organize series of Karate training at school level to empower girl students with self defense skill. Nari Uddug Kendra has the expertise particularly on Sports for women’s empowerment program, in which Karate training is a strong component of the program. NUK has been spreading out Karate training as a tool of self esteem building, ensuring self security of the girls and young women to protect them from any forms of gender based violence and insecurity in Bangladesh.",
    ),
    h("Goals and Objectives reached"),
    ip("During the mentioned period following goals and objectives have been achieved:"),
    {
      t: "ul",
      font: s,
      compact: true,
      items: [
        "Covered 2 (two) renowned schools in Dhaka City;",
        "113 girls students were enrolled initially",
        "Motto of this program has been shared with the trainees and their parents clearly",
        "Most of the trainees are found self confident, courageous and enthusiastic to move alone in the society",
        "Trainees got the courage to face any unexpected situation by themselves",
        "Trainees became aware of underage marriage and capable to overcome life-long domestic violence due to dowry with this skill",
        "Trainees got the courage to defend domestic violence or any form of maltreatment in their daily life",
        "At present the trainees are acting as the change agent in the schools as well as in the  society",
      ],
    },
    h("Project Implementation Process"),
    p("NUK has successfully implemented the project according to the approved proposal. Main features of the implementing phase are outlined below:"),
    sub("a. School Selection"),
    ip(
      "After consultation and various discussions with the project team members NUK officials visited good number of schools inside Dhaka City to select the potential beneficiaries. Among these schools Mohammadpur Girls High School, Jamila Inual High School, Shiddeshwori Girls High School, Kishwaloy Girls High School, Nurjahan Girlls High School, Bir-Shreshtho Abdur Rouf School & College and Nur Mohammad Rifels Public School and College, Lalmatia Girls School, Mirpur Girls Ideal Laboratory School and the Kallyanpur Girls High School are mentionable. Out of them the following schools have been selected for this project:",
    ),
    {
      t: "grid",
      font: s,
      compact: true,
      w: 353,
      ml: 18,
      headBg: peach,
      widths: ["9.4%", "34%", "21%", "17%", "18.6%"],
      align: ["text-center", "text-left", "text-center", "text-center", "text-center"],
      head: [[{ t: "Sl #" }, { t: "Name of the School" }, { t: "Location" }, { t: "Project Started on" }, { t: "Students Enrolled" }]],
      valign: "top",
      rows: [
        { h: 56, cells: [{ t: "1." }, "Lalmatia Girls High School", "Lalmatia, Dhaka", { t: "Feb 17, 2015", i: true }, { t: "68", i: true }] },
        { h: 56, cells: [{ t: "2." }, "Jamila Inual High School", "Mohammadpur, Dhaka", { t: "Feb19, 2015", i: true }, { t: "45", i: true }] },
        { h: 72, cells: [{ t: "3." }, "Mirpur Girls Ideal Laboratory School", "Mirpur, Dhaka", { t: "Will start from April 1st", i: true }, { t: "72\n(in two shift)", i: true }] },
        { h: 72, cells: [{ t: "4." }, "Kallyanpur Girls High School", "Kallyanpur, Dhaka", { t: "Will start from May 15.", i: true }, { t: "80\n(in two shift)", i: true }] },
        { h: 32, cells: ["", { t: "Total", cs: 3, bold: true, bg: peach }, { t: "265", i: true, bg: peach }] },
      ],
    },
    sub("b. Involvement of Teachers, Students and Guardians:"),
    ip(
      "Initially NUK conducted discussion meeting with the Heads of selected schools teachers on the aims and objectives of Karate training. When they found agreed with this proposal NUK shared the idea with girl students. The students informed their parents and approach about the Karate training.  NUK issued a formal letter of Consent to the parents with mentioning the project aims and objectives. After receiving the application from parents/guardians had discussion with school teachers and students the enrollment of the potential Trainees for the Karate Courses.",
    ),
    sub("c. Trainee Selection:"),
    ip(
      "Trainees have been selected from grade 8-12 of the foresaid schools with special considerations on participant’s age, physical fitness, interest of the students and permission from School authority as well as guardians. A prescribed structured format has been used for selection of the students. Permission and engagement of Head of the respective education institutions and students’ guardians was mandatory in this process.",
    ),
    sub("d. Hiring of Trainer"),
    ip(
      "Considering the worth of the project NUK call for application from Karate Trainer/Coaches. NUK collected Curriculum Vitae of different trainers/physical instructors/Coach. Finally, two professional Karate trainers were selected; who are renowned in this field and trained from Bangladesh Karate Federation.  All formal procedures of selection have been followed for this selection.",
    ),
    sub("e. Mode of Training"),
    ip("The duration of the training course has been designed for 6 months including 40 practical classes. Duration of each training session is two hours. Trainers facilitate the sessions in participatory method according to course content. Following table shows"),
    ip("up to date Karate training at a glance:"),
    {
      t: "grid",
      font: s,
      compact: true,
      w: 443,
      ml: 32,
      headBg: peach,
      widths: ["25%", "25%", "25%", "25%"],
      align: ["text-center", "text-center", "text-center", "text-center"],
      head: [[{ t: "Duration" }, { t: "Training Hour" }, { t: "No. of Class" }, { t: "No. of Schools" }]],
      rows: [["6 month", "2 Hrs", "40", "04"]],
    },
    sub("f. Uniform of Karate"),
    ip("NUK has designed, procured and provided Karate dress among all the trainees; which are stored at the schools’ office under the custody of the Physical education teachers only for the Karate training sessions. Trainees use the dresses during the session and leave them in the school office after training hour."),
    sub("g. Snacks for Trainees"),
    ip("NUK provides snacks for all trainees during the training period. Both the Trainer and the Monitoring Supervisor look after this service so that each trainee feels comfort after receiving this laborious skill."),
    sub("h. Session Attendance"),
    ip("Each training session is closely monitored by a Monitoring supervisor appointed by NUK. Respective Trainers maintain an attendance register to ensure trainees’ attendance and report regularly."),
    sub("i. Session Conducted"),
    {
      t: "grid",
      font: s,
      compact: true,
      w: 329,
      ml: 32,
      headBg: peach,
      widths: ["29%", "34%", "17.5%", "19.5%"],
      align: ["text-center", "text-center", "text-center", "text-center"],
      head: [[{ t: "Trainer" }, { t: "School" }, { t: "No. of Session" }, { t: "Remarks" }]],
      rows: [
        { h: 56, cells: ["Maya Akther", "Jamila Inual High School", "19", { t: "during\nFeb-March 2015", i: true, rs: 2 }] },
        { h: 48, cells: ["Marium Khatun Bipasha", "Lalmatia Girls High School", "15"] },
      ],
    },
    sub("j. Monitoring & Supervision"),
    p(
      "The Karate training is regularly monitored and supervised by an experienced NUK employee; who has been especially assigned to monitor and supervise this project regularly. The project supervisor prepares necessary report in accordance to the guidelines of NUK management. As a part of this monitoring and supervision process the project supervisor frequently visits and discusses with the Karate trainers, trainees and physical teachers of concerned school about progress, observations, limitations etc. She follows all monitoring tools (e.g. daily progress, class attendance, drop-out, trainers’ regularity and involvement, necessary support to the trainer, training snacks etc.) through prescribed form-formats.",
      { pad: true, indentL: true },
    ),
    { t: "c", font: s, text: "At a Glance Progress & Achievement (Oct 2014 - March 2015)" },
    { t: "p", font: s, center: true, text: "Project progress and achievement are shown in the following table:" },
    {
      t: "grid",
      font: s,
      compact: true,
      w: 367,
      ml: 8,
      headBg: "#d9d9d9",
      widths: ["7%", "36%", "20%", "20%", "17%"],
      align: ["text-center", "text-center", "text-center", "text-center", "text-center"],
      head: [[{ t: "Sl" }, { t: "Activity" }, { t: "Time line" }, { t: "Responsibility" }, { t: "Remarks" }]],
      rows: [
        { h: 71, cells: ["1", "Selection of Schools/college in Dhaka City", "Oct-Nov, 2014", "NUK Team", { t: "2 schools have been selected", i: true }] },
        { h: 71, cells: ["2", "School wise meeting and set regulation (for Karate Training)", "Nov 2014", "NUK Team", { t: "done for 2 schools", i: true }] },
        { h: 47, cells: ["3", "Admission form collection from girls", "Oct -Nov 2014", "Local Partners", { t: "done for 2 schools", i: true }] },
        { h: 47, cells: ["5", "Conduct baseline  assessment for selection of girls", "Oct -Nov 2014", "NUK Team", { t: "done", i: true }] },
        { h: 47, cells: ["6", "Selection of 40 girls from each targeted School", "Nov-Dec 2014", "NUK & Local partners", { t: "done", i: true }] },
        { h: 47, cells: ["7", "Procurement and distribution of karate  Dresses for the girls", "Nov-Dec 2014", "Local Partners", { t: "done", i: true }] },
        { h: 47, cells: ["8", "Hiring and Signing Agreement with Karate Trainer", "Dec 2014", "NUK Team", { t: "done", i: true }] },
        { h: 71, cells: ["9", "Conduct KARATE Training Course", "Feb 2015 to till date", "Selected Karate Trainer", { t: "ongoing", i: true }] },
      ],
    },
    h("Impact/Output/Result", { indent: true }),
    {
      t: "ul",
      font: s,
      decimal: true,
      loose: true,
      items: [
        "Increased confidence level and self defense skill among the targeted school girls",
        "Physical and mental health of the trainees are partially developed",
        "Awareness on domestic violence and women empowerment has been raised among the trainees, their families and schools",
      ],
    },
    h("Participants’ feedback"),
    p("Trainees are highly excited and very happy to participate in the Karate training. Now they are almost confident to move on their way. Parents are feeling free to send their daughters to school. Now the parents have no tension if their girls arrive home lately."),
    h("Special Achievement (if applicable)"),
    p("On 13^^th^^ March 2015, Jamila Inul High School organized Annual Award Distribution and Cultural Program where they invited Ex-Home Minister Dr. Mohiuddin Khan Alamgir and high officials of other GO and NGOs. Our Karate Trainees displayed Karate show in that program. The guests were very happy with Karate display and highly appreciated such initiative. Hundred of persons of different category were present in the program."),
    h("Special Challenges (if applicable)"),
    p("Following challenges deemed serious during this program period:"),
    {
      t: "ul",
      font: s,
      compact: true,
      items: [
        "Due to Political unrest and road blockade in the country trainees could not attend  their school and training sessions regularly",
        "They could not maintain  the training schedule properly",
        "Guardians were afraid to send their girls",
        "The motivation of school managing committee were so challenging",
        "In our country Karate trainers are not available",
        "Due to lack of knowledge and awareness on Karate training the motivation of both teachers and guardians found very tough.",
      ],
    },
    { t: "c", font: s, text: "Enclosure 1: Photo Gallery", gap: true },
    {
      t: "gallery",
      h: 180,
      flex: [
        [215, 215],
        [225, 201],
        [219, 208],
      ],
      rows: [
        [
          { seed: "karate-g1", cap: "Orientation session on Karate Training" },
          { seed: "karate-g2", cap: "Monitoring Supervisor getting feedback from trainees" },
        ],
        [
          { seed: "karate-g3", cap: "Trainees in Action" },
          { seed: "karate-g4", cap: "Trainees in Exercise Session" },
        ],
        [
          { seed: "karate-g5", cap: "Trainees with Monitoring Supervisor" },
          { seed: "karate-g6", cap: "Karate Trainer with Trainees" },
        ],
      ],
    },
    { t: "rule" },
  ],
  prev: { label: "Sports and Physical Activities for Women's Empowerment", to: "/nuk-programs/sports-and-physical-activities-for-womens-empowerment" },
  next: { label: "Bicycles for Girls' Empowerment", to: "/nuk-programs/bicycles-for-girls-empowerment" },
};
