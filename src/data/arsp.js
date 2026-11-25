// Content for the Adolescents Right Support Programme (ARSP) detail page. Block types: see ProgramDetail.jsx.
// This page uses the larger 15px copy (big: true). Original typos ("Proramme", "0rganized", "tarteted", "und Girl Power" ...)
// are kept. Photos are placeholders.

const ph = (seed) => seed;

const h = (text, extra) => ({ t: "h", size: "lg", text, ...extra });
const c = (text) => ({ t: "c", sans: true, size: "lg", text });
const p = (text, extra) => ({ t: "p", text, ...extra });
const pair = (a, b, hgt, gapPx = 8) => ({ t: "imgs", seeds: [ph(a), ph(b)], widths: [1, 1], h: hgt, gapPx });
const ul = (items, extra) => ({ t: "ul", items, ...extra });

const forum = (n, school, activity, place, name = ",,") => [String(n), name, school, activity, "25 prs", place];

export const arsp = {
  title: "Adolescents Right Support Proramme (ARSP)",
  sub: "Previous Program",
  image: "https://picsum.photos/seed/arsp-hero/1894/950",
  aspect: "947 / 475",
  big: true,
  blocks: [
    h("Background", { tight: false }),
    p(
      "**NUK** started working with adolescents in high schools and colleges since 1993. More recently, it has been able to expand the Programme to nearly 300 schools and colleges in six districts by working through ten local women’s organizations it has trained.\nThe training and sensitization Programmes are targeted at both female and male students and cover gender, human rights and health issues and are conducted at their schools. Adolescents attending the training courses are encouraged to work with their peers to share experience and disseminate messages. **NUK** continually encourages them to search for innovative ways to peer educate (though sports, recreation, mentoring etc.). Teachers and School Management Committees also receive training on gender issues and facilitation of gender-friendly school environments.",
    ),
    p(
      "Upazila-based Student Forums have been established between the years 2004 to 2007, 60 such forums will have been set up. Comprised of students, teachers, community leaders and law enforcing agencies, they meet regularly to review and mediate on issues of abuse and insecurity facing adolescent girls. These Forums draw up, implement and monitor their own annual action plans which address-prioritized gender issues facing adolescents at school and in the community. As well as the benefits of dealing with such issues collectively, students’ involvement on formal action-oriented committees provides invaluable experience of raising their voice and taking action in the public sphere.",
    ),
    p(
      "The Forums of Local Government Women’s representatives are encouraged to link with Student Forums to listen to their young constituents, provide guidance and act as role models. **NUK** encourages students to participate in diverse forums which support civil society/government interface.",
    ),
    h("Activities under ARSP"),
    p("In this year ARSP has formed 9 student forums and follow up their activity for against Eve-teasing, drug and violence against women."),
    p("Table–3: List of Students Forums for prevention of violence against women:"),
    {
      t: "grid",
      headBg: "#cdbfdb",
      widths: ["5.8%", "20%", "24%", "21.8%", "13%", "15.4%"],
      align: ["text-center", "text-center", "text-center", "text-center", "text-left", "text-left"],
      head: [[{ t: "Sl" }, { t: "Name of the forum" }, { t: "Place" }, { t: "Activity" }, { t: "Total member" }, { t: "Remarks" }]],
      rows: [
        forum(1, "Korimgonj Pilot Girls’ High School, Korimgonj, Kishoregonj", "Stop 4 early marriage and 0rganized 1 marriage with Salish.", "Korimgonj", "Student forum for violence against women"),
        forum(2, "Jangalia High and college, Pakundia, Kishoregonj", "Stop 3 early marriage and 0rganized 2 marriage with Salish.", "Pakundia"),
        forum(3, "Talganga R. C. Ray  High School, Tarail, Kishoregonj", "Stop early marriage with Salish.", "Tarial"),
        forum(4, "Katabaria A. R. Khan High School, Kishoregonj", "Stop 2 early marriage and 0rganized 1 marriage with Salish.", "Sadar"),
        forum(5, "ArjotAtorjan  High School, Kishoregonj", "Stop 4 early marriage and 0rganized 1 marriage with Salish.", "Sadar"),
        forum(6, "Korimgonj Pilot Girls’ High School,Korimgonj, Kishoregonj", "Stop 3 early marriage and 0rganized 1 marriage with Salish.", "Korimgonj"),
        forum(7, "Korimgonj Pilot Girls’ High School,Korimgonj, Kishoregonj", "Stop 4 early marriage and 0rganized 1 marriage with Salish.", "Kotiadi"),
        forum(8, "Pakundia Pilot Adarsh High School,Pakundia, Kishoregonj", "Stop 3 early marriage and 0rganized 1 marriage with Salish.", "Pakundia"),
        forum(9, "Adarsh  High School,Hossainpur, Kishoregonj", "Stop 4 early marriage and 0rganized 1 marriage with Salish.", "Hossainpur"),
      ],
    },
    h("Potentiality of the Programme", { gapTop: true }),
    p(
      "Women’s Leadership & Representation has been implementing Programmes to promote the rights of female workers, support leadership within the local women organizations, increase awareness of gender equality amongst adolescent female students, facilitate an expanded role for women in local government, ensure access of women and families to adequate and dependable primary healthcare, and advocate economic and social equality of women in Bangladesh.  **NUK** wants to foster gender equality through innovative project, research and advocacy activities.",
    ),
    h("Conclusion"),
    p(
      "The interventions made by NUK under SLWOP, SWRRLG and ARSP components are unique. Local Administration, including the Union Parishad Chairmen, UNOs, DCs, Chairpersons of Municipalities, Mayors of City Corporations, Ministry of Local Government, Local Women Organizations and Student forums with other relevant stakeholders, has greatly appreciated NUK's initiatives for undertaking such type of Programme. The stakeholders acknowledged the extreme importance of fostering the women’s leadership and representations from local level to national level, as it only would lead the country towards prosperity and development.",
    ),

    { t: "gap" },
    c("A. GIRL POWER PROJECT (GPP)"),
    h("Background"),
    p(
      "**Nari Uddug Kendra (NUK)** is a non-government women development organization at National Level worked since 1991. NUK emerged with its organizational efforts towards institutionalizing gender and women’s, human rights in development process, based on increased concern, regarding women’s extreme vulnerability to poverty, lack of decision-making power, susceptibility to violence and insecurity and overall marginalization in the development process. Since October 2011 NUK is implementing with financial support of Plan International Bangladesh. In a great learn of time going to a discrimination against women at five Upazilas (Kishoreganj Sadar, Pakundia, Hossainpur, Karimganj and Nikli) in Kishoreganj District. Kishoreganj district is located in northeast of Bangladesh under Dhaka Division. The district is characterized by many “haors” (low lying areas, where water stagnant for 9 months of a year) and plain land. The remoteness of the area deprives most poor people in getting development services including legal services. Poverty and fundamentalism are major threats to protection and participation of girls and women in the target area. Almost half of population is the women of our country they are not concern about their rights. It is 2012, but in this time our woman does not know how to leave as a human. In every moment women are violated. But they can’t protect this. To reduce to violence against woman almost need concern & aware to woman rights and support to other stakeholders. NUK have planned to include every level of people who is involving with women right and protection for successful implementation of the project.",
    ),
    h("Goal"),
    p("Reduce gender based violence against Girl and Young Women."),
    h("Objectives"),
    ul([
      "To strengthen Civil Society Organizations on influencing policy through  lobby and advocacy to establish rights and justice for girls and young women",
      "To increase awareness and sensitize duty bearers on the rights of Girls and Young Women",
      "To improve legal protection system for Girls and Young Women",
      "To increase capacity of right holders (Girls and Young Women) to protect gender base violence.",
    ]),
    h("Target Groups"),
    ul(["Civil Society Organizations", "Sports Institutions", "Duty Bearers", "Community Groups", "Right Holders"]),
    h("Direct Beneficiaries"),
    p("Girls and young women of 10-25 years (either married, unmarried or separated) within the target area who are victims and at risk of sexual abuses/sexual discrimination, exploitation and or other forms of violence."),
    h("Highlighted Activities during the Reporting Period"),
    p("**Nari Uddug Kendra (NUK)** implementing Girl Power project with different types of components in four level of intervention like Individual, Socio cultural, Institutional and Civil Society organizational level. There have the different types of activities under each level of intervention of Girl Power Project**.**"),
    h("Individual Level"),
    c("Life Skill Training for Girl and Young Women"),
    p(
      "During the reporting period NUK conducted **50** batches life skill training for individual girls and young women in 5 upazilas of Kishoreganj district with **1,140** participants where **1,047** were girls and **93** were community young girls. It is a daylong training which was implements by CSO’s representatives and GYWs forum member with the cooperation of Technical Officer.  There **600** participants were attend in the training. The participants were very curious to learn what is life skill? Local resource person from GYW forum who was trained up to facilitate life skill training and monitor the training Programme by TO. During the training period all participants were so much attentive to receive the training. They learn what is life skill? They know how easy to shine in their future life. The trainer discusses detail about the 11 components of the life skill training. These are take right decision, communication, survive in emotional moment, survive in mental pressure etc. Life skill training helps to change the knowledge and behavior of a woman and man and helps to adapt them with any kind of situation. Every girls and young women of our country should take at least life skill training in her life. Because it helps to change character, behavior and develop decision making power.",
    ),
    pair("arsp-life-1", "arsp-life-2", 280, 8),
    { t: "cap", text: "Local resource person (forum member) provides the life skill training in Saidhar School at Nikli Upazila of Kishoreganj district." },
    p(
      "Maximum time we fail to take right decision in our life. So life develop decision making power. Maximum time we fail to take right decision in our life. So life skill training is very essential for girls and young women of our country which are suffering every time in their life for taking right decision and for that they can protect from various types of violence and discrimination. They are able protect child marriage, be practical about life, be technical to maintain critical situation, emotional moment. Capable to understand protocol that means how to contact with a responsible authority to stop any kind of child violence.",
      { gapTop: false },
    ),
    c("Diploma / Coaches training for karate trainee girls"),
    p(
      "Chief guest Shri Biren Sikhder said that to develop and empower the girls need to increase their mental and self-confidence, he said Karate training can increase their mental strength and self-confidence. If girls are confident & mentally strong, nobody can violate them. Karate is a very important tool to protect girls and women from violence. He gave especial thanks to the organizer for arranging this type of training. He committed that he will try to incorporate Karate with the national curriculum sharing and collaborating with Education ministry.",
    ),
    pair("arsp-dip-1", "arsp-dip-2", 283, 15),
    p(
      "41 girls were attended in diploma training on karate. Out of the total participants, 15 were of NUK participants with financial support of Women Win and rest of the girls were from other 7 partner organization of GPP with financial assistance of Plan BD.  One month long especial type of training was completed in the Sultana Kamal Women’s Sports Complex since 20th December 2014 and ended in the 20th January 2015. From this training girl have been learn more techniques and rules & regulations of Karate which help them to work as a effective Karate trainer, girls are more confident and committed that they will organize Karate training regularly in their educational institution and in their community for other girls. As a result, these activities will expand to the community.",
    ),
    p(
      "During the closing ceremony of the diploma training on Karate was in 20th January, 2015  Mr. Shri Biren Sikhder, State Minister of Youth & Sports Ministry as a chief guest, Mr. Toriqul Islam, Secretary of Women’s and Children Affairs of Bangladesh. Mr. Muklesur Rahman (BPM) were presented as Chairperson of the ceremony and Mashuda Khatun Shefali was the chief facilitator in the ceremony. Chief facilitator Mashuda Khatun Shefali explains the background of starting the Karate and its importance for girls and young women to use as tools for their protection from violence. She said, Nari Uddug Kendra (NUK) started karate from 2008 by the financial support of Women Win and gradually expands it in different upazilas of Kishoreganj district. During the period NUK provided karate training for about 1,800 girls in Kishoreganj district 1200 girls of other GPP partner organization of 8 Northern district of Bangladesh. Mashuda Khatun Shefali Also said that girls who receive basic Karate training previously, from them, 15 girls of Kishoreganj district were received advance technical training on Karate and then they also provided the karate training to the other community girls. To expand this part of Advance Karate training, NUK organized this advance karate training in this year with the participation of more girls of different districts as because these girls will cover the training in their community and as a result large number of girls and young women can received Karate training and be able to protect themselves from any kind of violence may posed against them.",
    ),
    h("Outcomes"),
    p(
      "Before starting of the project activities girls have no capacity to protect themselves from violence, they did not know their rights, mentally they were very week, do not move alone, during school going period they suffer from eve-teasing, sexual harassments. During the project implementation period there have a significant change took place in the working area. Girls are more aware on their rights, know about the sources from where they get support, increased their self-confidence through self-defense (Karate) training, and created employment opportunity by receiving advance technical training on karate and presently they provide Karate training for other girls. Girls and young women’s participation has been increased in decision making process in the family and society level as because they are involved in income generating activities as a karate coach, as players participated in different completion, trained up girls are also engaging in the job, especially category of Karate quota. After receiving the advance karate training girls are more able to provide karate training to the other girls in their community. Completion and return of the advance karate trainee girls, 5 girls already organized 5 batches karate (2 batches in Kishoreganj, 1 batch in Nilphamary, 2 batch in Dinajpur)  training the community by their own initiatives. This is means that it will be continued by girls and spread out the karate all over the country, girls will self-confident and ultimately reduces the gender base violence against girls and young women.",
    ),
    h("Socio-Cultural Level"),
    c("Declaration of Child Marriage Free Union"),
    p(
      "Child Marriage Free village/Zone/ union a movement led by local government which aims to stop child marriage. A zone is defined as a Union, smallest rural administrative and local government units in Bangladesh. Once a formal declaration of “from today this union is child marriage free” is made by the Union Parishad, all are committed to work collectively to stop child marriage. As per the plan of GPP secretariat, Nari Uddug Kendra (NUK) initiated to implement the Programme on “Declaration of Child Marriage Free Union” for three union named Noabad Union in Karimganj, Jaroitala Union in Nikli and Hosendi Union in Pakundia Upazila.",
    ),
    p(
      "Child marriage free union declaration ceremony is an initiative of tarteted union named Noabad, Jaroitala and Hosendi union parishad Child Protection Group’s (CPG) and Upazila administration. Under this activity,   relevant upazila CSO network has taken lead to organize and to facilitate the child marriage free union declaration ceremony. CSO’s and CPG are aware and active on stop child marriage issues in their respective area. So the CPG and CSO network played the main role to arranged and conduct the declaration ceremony.  The Declaration ceremony arranged at 17, 27 and 28 May 2015 respectively in Jaroitala, Noabad and Hosendi union. Respective persons of Upazila administration, representatives of union porishod, CSO’s, members of Girl and Young Women forum, parents of different communities, kazi, imam, school teachers and community people were present in the declaration ceremony.",
    ),
    { t: "img", seed: "arsp-noabad", w: 509, h: 283 },
    p(
      "There is a discussion on child marriage issues, causes and consequences of child marriage and also presents the initiatives that were taken to declare the union as Child Marriage Free. The respective government officers take part of the discussion. “How to be successful to be self-dependent of a woman and protect the child marriage? If a girls are being educated, self-confident and became economically solvent, there is no problem on this issues of the discussion. Chairman of each union parishad, declares as a model union of as Child Marriage Free Union and committed to protect any Child Marriage in their Union.",
    ),
    c("Steps to Declare Targeted Union as Child Marriage Free"),
    p(
      "Historically the girl children have been subjected to different kinds of discrimination. As a result they are behind than the boys in terms of health, education, nutrition and other socio-economic indicators. These systematic discriminations have placed the girl children in a precarious position.  This has cast a shadow of uncertainty over the future of girl children and their contribution in the society and in the country. Early child marriage is one the main fact for the development of the girl child. USS is implementing girl power project with the partnership of Plan International Bangladesh with the goal of “Reduce gender based violence against girl and young women”. To achieve its goal the project is working individual level, Civil Society level, Socio-cultural level and institutional level. Child marriage is the burning issues its working area. To reduce child marriage and to declaration child marriage union and upazila there are series of steps have been followed which is stated as below:",
    ),
    h("a. Formation of Union based Child Protection Group (CPG) and Periodical Meeting:"),
    p(
      "To ensure child rights and to monitor the child marriage activities “Union based child protection group” has been formed in 31 of the targeted union. There are 17 members consists in the committee chaired by UP Chairman of the respective union. Civil Society organization (CSO), Girls and young women forum, youth forum, elites, teachers, Kazi/ Imam, priests, parents and NOGs representatives have been ensured in the committee from all sectors. The CPG is responsible to the union level task force committee for their activities.",
    ),
    h("b. Advocacy Workshop:"),
    p("To reduce child marriage upazila  level advocacy workshop has been implemented with Govt. officials and UP chairmen and members, local elites, SCO, Girls and young women forum, youth forum, health assistant officer, parents representatives were present in the workshop."),
    h("c. Boys and men orientation on child marriage:"),
    p(
      "Child marriage is a curse of society and we want to safe our children from the curse, with this slogan boys and men orientation sessions were implemented in every union and upazila level of the targeted. In the orientation girls and young women forums family members have been ensured so that steps can begin from them. In the orientations they made a plan how they will work to stop child marriage of the area. CSO and Youth forum took leading part of the planned activities. Such as fostering, schools visit, theatre for development show (TFD), parents gathering etc.",
    ),
    h("d. Union level Task Force Committee formation and meeting:"),
    p(
      "Union parishad is the local administration of the government. It has lots of responsibilities towards society. Following this union level task force committees have been formed with the certain period. In union task force committee 17 members consists from different sectors and profession of the union. UP chairmen are the presidents of the union task force committee. The committee will monitor ward based child protection committees activities. Also they made planned of their own activities and reported to upazila level task force committee.",
    ),
    h("e. TFD Show, Promotional Work (Miking) and Signature Campaign on Stop Child Marriage:"),
    p(
      "TFD is one of the important relevant tools for rising mass awareness on child marriage protection and importance of birth registration certificate. To perform TFD show there form TFD group by the support of CSO’s representatives, CSO network and Girls and young women forum member. The developed TFD team demonstrates the show in the community level on child marriage protection and importance of birth registration issues in the community level to mass awareness. During the reporting period, NUK a partner organization of Plan International Bangladesh and member of CSC has conducted total **30** TFD show in 61 communities of five upazila of Kishoreganj district.",
    ),
    h("f. Signature Campaign to stop child marriage:"),
    p("Signature collections were conducted in the communities who are agrees to stop and act on child marriage issues. About 3,000 signatures have been collected from targeted 3 union of Nikli, Karimgang and Pakundia Upazila."),
    h("g. Ward Base Parents Gathering:"),
    { t: "img", seed: "arsp-parents", w: 470, h: 330 },
    p(
      "Parents are the main decision maker in the family and most of the time girls cannot protect the decision of their parents especially on marriage issues. Most of Child marriage occurred due to the force decision of the parents and make serious as well long live violence for a girls. For this point of view, there taken one new activities after getting the learning from the previous implanted activities und Girl Power Project as ward base parents gathering as well as meeting to more aware on the bad effect of the child marriage and also to take preventive steps to protect child marriage. During the reporting period total 27 parents meeting completed in the 3 selected unions which are planning to declare as Child Marriage Free union, named Jaroital union in Nikli Upazila, Hosendi union in Pakundia Upazila, Noabad union in Karimganj Upazila. During the parents meeting discuss about what is child marriage, what is the bad effect of child marriage and long term impact of it, law of Child Marriage, and how to protect child marriage etc. All of the participants agreed that they will not allow child marriage and will support others to protect child marriage.",
    ),
    p("Such steps were taken and implemented ground works before arranging declaration of child marriage free upazila and unions. CSO network were involved in the whole process of the Programme. CSO network implemented all those activities with the help of NUK, Plan International Bangladesh and UNO."),

    { t: "gap" },
    h("Institutional Level"),
    c("Advocacy Workshop with Government Officials"),
    p(
      "Girl power project implemented different type of activities in four level of intervention with the main goal to reduce the gender base violence against girls and young women. Advocacy workshop is one of the main activities which were organized with the participation of governmental officials, UP Chairmen, Kazi, Imam, CSO’s, GYW forum member to make plan of action to stop child marriage in the upazila. Total 5 advocacy workshops were organized during the reporting period. Project Coordinator of GPP facilitated the workshop.  Workshop started with the well come speech and saying the statement of GPP working for reducing the violence against girls and young women. Child Marriage is considered as life-long violence’s for the girls and women that create some serious bad impacts on the lives of women. For the it was the priorities issues in the whole workshop and discussed the about the child marriage scenario in Bangladesh and as well as each targeted upazila level, causes of the child marriage, consequences of child marriage. On the other hand, there also share the success story on child marriage and documentary of Samira, real fact of stop child marriage. After discussing the main component of the workshop, open discussion were done especially with the participation of UP Chairmen, kazi and other governmental officials. All UNO’s gave more emphasis in this issues and quarry to the kazi and UP chairmen during the overall discussions. During the discussion session, there noted some constraints to stop child marriage like birth registration problem, lack of coordination between Kazi and UP personnel, Notary Public certificate, political biasness/personal relationship etc. As a whole, the workshop was more effective and successful as because all participants articulated their commitment to stop child marriage.",
    ),
    h("Outcomes"),
    p("During the workshop there have some important outcomes that are as follows:"),
    ul(
      [
        "Upazila Nirbahi Officer (UNO) of Nikli Upazila Mr. Habibur Rahman stated that he will take the steps to promotional work like miking and leaflet distribution with participation of UP chairmen with the support of NUK and other stakeholders and for that make union wise plan immediately.",
        "He also issued a letter to the Kazi on Issued that no marriage will be done without proper birth registration certificate. If there have any complain against any Kazi of the Nikli upazila that they register any marriage with proper birth registration certificate, then he will take legal steps against the Kazi.",
        "UNO of Karimganj Uapzial Mr. Md. Golam Kabir mostly appreciated for organizing Stop Chill Marriage issue based workshop. He especially gave thanks for making the documentary on Child marriage issue. UNO collected the copy of Samira’s Documentary and committed that he take the initiatives to present this documentary in all Schools in Karimganj Upazila and other public places especially in market places with cost of upazila porishod to aware the mass people on child marriage issue.",
        "UNO of Pakundia Upazila worth to the Marriage Register that they will not register any marriage without any valid documents of the girls and boys especially online birth registration certificate and he also announce that all marriage register will reportable to the UNO for their activities and conduct a monthly coordination meeting with the marriage register.",
      ],
      { decimal: true },
    ),

    { t: "gap" },
    h("Success Story", { gapTop: true }),
    { t: "h", bn: true, size: "lg", center: true, text: "\"অফথ্যালমিক প্যারামেডিক প্রশিক্ষণ গ্রহণ করে রোকসানা এখন স্বাবলম্বি\"" },
    {
      t: "media",
      bn: true,
      big: true,
      seed: "arsp-roksana",
      w: 328,
      h: 251,
      paras: [
        "রোকসানা আক্তার মাতা-মদিনা আক্তার, পিতা-মোঃ ইসরাফিল, গান-সগড়া, কিশোরগঞ্জ তদ্র উপজেলা, কিশোরগঞ্জ। পিতা স্থানীয়,  একটি ওয়ার্কশপ-এ শ্রমিকের কাজ করে যা আয় করে তা দিয়ে ঠিকমত সংসার চলতো না তাদের। প্রায় দিন তাদেরকে অধাহারে   অর্ধাহারে বা অনাহারে থাকতে হতো। রোকসানা আক্তার ১০ম শ্রেণীতে পড়া অবস্থায় তার বাবা তাকে বিয়ে দিতে চায় দারিদ্রতার কারনে।   রোকসানার বাবা মনে করত মেয়েকে বিয়ে দিয়ে দিলে সংসারে এক জনের খরচ কমে যাবে। কিন্তু রোকসানা আক্তার তার বাবার সে  প্রস্তাবে রাজি হয়নি এবং সে অন্তত মাধ্যমিক স্কুল সার্টিফিকেট পরীক্ষায় অংশগ্রহণ করতে চায়। তার বাবার সাথে অনেক আকুতি মিনতি করে এসএসসি পরীক্ষার ফরম পূরণ করে এবং পরীক্ষা দেয়। এসএসসি পরীক্ষা দেওয়ার পরপরই সে এক বিজ্ঞপ্তির মাধ্যমে জানতে পারে যে, নারী উদ্যোগ কেন্দ্র (নউক) কর্তৃক বাস্তবায়িত গার্ল পাওয়ার প্রকল্পের আওতায় কিশোরগঞ্জ চক্ষু হাসাপাতালের মাধ্যমে  বিনামূল্যে \"অফথালমিক প্যারামেডিক\" বিষয়ে প্রশিক্ষণ প্রদান করা হবে। সে উক্ত প্রশিক্ষণে অংশগ্রহণের জন্য আবেদন করে চূড়ান্ত  ভাবে নির্বাচিত হয়। তিন মাস ব্যাপী প্রশিক্ষণ শেষে রোকসানা আক্তার লিখিত ও মৌখিক পরীক্ষায় ভালভাবে উত্তীর্ণ উত্তীর্ণ হয়। তার ভাল  ফলাফলের প্রেক্ষিতে নারী উদ্যোগ কেন্দ্র (নউক) ব্যবস্থাপনা কর্তৃপক্ষ তাকে আরও তিন মাস বিনামূল্যে প্রশিক্ষণ গ্রহণের সুযোগ দেয়।   ছয় মাসের মধ্যে রোকসানা আক্তার তার কর্মদক্ষতা ও গুনগত মান সম্পন্ন কাজ করতে পারায় নউক ব্যবস্থাপনা কর্তৃপক্ষ তাকে ট্রেইনী  নার্স হিসাবে কিশোরগঞ্জ চক্ষু হাসপাতালে নিয়োগ দেয় এবং পরবর্তীতে ছয় মাস ভালভাবে কাজ করায় তাকে অফথালমিক এসিস্টেন্ট   হিসাবে নিয়োগ দেওয়া হয়। বর্তমানে রোকসানা আক্তার নারী উদ্যোগ কেন্দ্র (নউক) পরিচালিত কিশোরগঞ্জ চক্ষু হাসপাতালে চাকুরী পাওয়ার পর সে তার পরিবারে তার বাবাকে আর্থিক সহযোগীতা করতে পারে বলে তার সম্মান ও গ্রহনযোগ্যতা অনেক অনেকগুণ বৃদ্ধি পেয়েছে। সে চাকুরী করার পাশাপাশি উন্মুক্ত বিশ্ববিদ্যালয় হতে এইচএসসি কোর্সে ভর্তি হয়েছে। রোকসান আক্তার জানায় গার্ল পাওয়ার প্রকল্পের আওতায় গৃহীত প্রশিক্ষণ তার জীবনকে বদলে দিয়েছে। সে কর্মরত থাকা অবস্থায় আরও উন্নত প্রশিক্ষণ নিয়ে তার ক্যারিয়ারকে আরও সুন্দর ও সফল করতে চায়। সে সব সময় নউক কর্তৃপক্ষের নিকট কৃতজ্ঞতা প্রকাশ করে তাকে গার্ল পাওয়ার প্রকল্পের আওতায় এরকম একটি প্রশিক্ষণে অংশগ্রহণের সুযোগ তৈরি করে দেওয়ার জন্য। সে মনে করে উক্ত প্রশিক্ষণ কার্যক্রম রোকসানার মত দরিদ্র পরিবারের মেয়ের স্বাবলম্বিতা ও ক্ষমতায়নের জন্য একান্ত গুরুত্বপূর্ণ ভূমিকা রাখছে।",
        "নারী উদ্যোগ কেন্দ্র (নউক) কর্তৃক বাস্তবায়িত \"গার্ল পাওয়ার প্রকল্পের\" প্রকল্প সমন্বয়কারী বলেন, উক্ত প্রকল্পের অধীন জীবন দক্ষতা প্রশিক্ষণের অংশ হিসাবে অতি দরিদ্র পরিবারের মোট ২০ জন কিশোরীকে \"অফথ্যালমিক প্যারামেডিক\" বিষয়ে প্রশিক্ষণ প্রদান করা হয়েছে। তাদের মধ্যে মোট  ৮ জন নউক পরিচালিত কিশোরগঞ্জ চক্ষু হাসপাতালে কর্মসংস্থানের সুযোগ পেয়েছে, ৪ জন কিশোরী সরকারী কমিউনিটি ক্লিনিকে চাকুরী পেয়েছে এবং বাকি ৮ জন কিশোরগঞ্জের বিভিন্ন প্রাইভেট ক্লিনিকে চাকুরী পেয়েছে। প্রকল্প সমন্বয়কারী মন্তব্য করেন জীবন দক্ষতা প্রশিক্ষণের আওতায় অতি দরিদ্র পরিবারের মেয়েদেরকে প্রশিক্ষণ প্রদানের সংখ্যা বৃদ্ধি করা হলে করা হলে তাদের ব্যাপক কর্ম সংস্থানের সুযোগ। যার ফলে মেয়েদের আত্মনির্ভরশীলতা বৃদ্ধির পাশাপাশি তাদের ক্ষমতায়নের ধারা অব্যাহত থাকবে সর্বোপরি শিশু বিবাহ বন্ধসহ কিশোরী মেয়েদের উপর নির্যাতনের মাত্রাও কমবে।",
      ],
    },

    { t: "gap" },
    c("B. SPORTS AND SELF DEFENSE FOR BETTER PROTECTION OF GIRLS AND YOUNG WOMEN PROJECT"),
    h("Background"),
    p(
      "Since September 2011 **NUK** is implementing “Sports and self-defense training for better protection of girls and young women Project” with financial support of Women Win. In a great learn of time going to a discrimination against women at five Upazilas (Sadar, Pakundia, Hossainpur, Karimganj and Nikli) in Kishoreganj District. Kishoreganj district is located in northeast of Bangladesh under Dhaka Division through sports. In every moment woman are violated. But they can’t protect this. To reduce to violence against woman almost need concern & aware to woman rights. In this way **NUK** is implementing this project with girls and young women to reduce gender based violence through Sports.",
    ),
    h("Goal and Objectives of the projects:"),
    p("Protection against Violence:  Working for better protection for girls and young women"),
    ul(
      [
        "**Capacity of girls and young women increased to prevent Gender based Violence**",
        "**Girls and young women are empowered through sports and self- security training and their visibility in sports increased.**",
      ],
    ),
    h("Beneficiaries"),
    p(
      "__Direct beneficiaries:__ Girls and young women of 10-24 years (either married or unmarried or separated) within the target area who are victims and at risk of victims, sexual abuses/sexual discrimination, exploitation and or other forms of violence are the direct beneficiaries of the project. The number of direct beneficiaries is –",
    ),
    ul(["2700 no. of Girls & Young women of secondary school, college and community level."]),
    p(
      "__Indirect beneficiaries:__ All women and other family members of the direct beneficiaries will be ultimately benefited from awareness raising and capacity building activities. The Programme will benefit in the long run approximately thousands of girls and young women in the district. Girls below age of 10 will also be benefited from impacts of the project results. In the long run entire family members including parents will reap benefit from the project outcome since the girls and young women are protected from abuses socially and legally.",
      { gapTop: true },
    ),
    p("The other indirect beneficiaries are -"),
    ul([
      "All the students (boys and girls) of the targeted schools,",
      "Parents of the Students",
      "School Teachers",
      "Sports Teachers",
      "Community Leaders and Community People",
      "Local Government body of the project area",
      "Sports Institutions/Personalities of the target area",
      "Relevant Government officials of the project area",
    ]),
    h("Achievements of the Project Activities during Reporting Period (July 2014-June 2015)"),
    h("The following is a brief report of “Sports and self-defense training for better protection of girls and young women Project” activities for period of July 2014 to June 2015."),
    { t: "cap", center: true, bold: true, text: "At Glance Achievements of the Project during Reporting Period" },
    {
      t: "grid",
      headBg: "#fbd3b5",
      bandBg: "#dfd8c3",
      valign: "mid",
      widths: ["48%", "17.4%", "9.6%", "25%"],
      align: ["text-center", "text-center", "text-center", "text-center"],
      head: [
        [{ t: "Activity title", rs: 2 }, { t: "Planned July 2014 – June 2015", cs: 2 }, { t: "Realized# July’14 – June’15", rs: 2 }],
        [{ t: "Unit" }, { t: "#" }],
      ],
      rows: [
        { band: "Protection" },
        ["1.  Conducted Sports, Gender and Human Rights Training to the Girls.", "Training\n# of Batches", "08\n200\nGirls", "8\n200 girls."],
        ["2.  Organized Self-Defense (karate) Training for Girls and Young Women", "Training\n# of Batches", "10\n200\nGirls", "10\n200 Girls"],
        ["3.  Advance Technical Training on Karate", "Training", "15", "15"],
        ["4.  Workshop on Sports, Gender and Human Rights with Govt. Officials, School Teachers, SMC member and elite persons", "Workshop", "2", "2"],
        ["5.  Football training to the girls", "Training\n# of Batches", "3 with\n75 girls", "3 with\n75 girls"],
        ["6.  Organized Annual karate Competition among the female students and community girls", "Competition", "1", "1"],
        ["7.  Forum formation and forum meeting at Upazila and district level on promotion of sports for girl’s empowerment.", "Forum & forum meeting", "10", "10"],
        ["8.  Stipend for Sports Graduates for BPed training", "Scholarship", "3", "3"],
      ],
    },

    { t: "gap" },
    h("Highlighted Activities"),
    h("1. Self Defense (Karate) Training for Girls and Young Women:", { indent: true }),
    p(
      "NUK has aimed to initiate self-defense training for the female students of secondary schools. Violence against children, adolescents and young women became a regular phenomenon. It occurs in the form of rape and sexual abuse, trafficking and prostitution, domestic violence, dowry related death and psychologically abuse. Gender based violence is universal and cuts across all boundaries of age, class, location, ethnicity and religion. It takes many forms, occurring mostly at the home at the hands of male relatives or with their support. Different types of violence done against adolescent girls and women in Bangladesh constitute serious threat of physical and mental health, personal development and sometimes even their survival. Girls on their way to school and home fall easy victims of eve teasing and harassment. They have similar experiences in the public transport stands, railway stations or at other common places.  However, though NUK for a long time conducted gender and human rights training for the girls, but their self-esteem still seems remain very low.   To build up self-confident, self-motivation and self-protection of girl and young women, Nari Uddug Kendra (NUK) has organized six months long **8** batches Karate training at five upazilas in Kishoreganj just for test district with the participation of **200** GYW by the financial support of Women Win.",
    ),
    p(
      " “Naughty boys are not annoyed us, they tell don’t teaching the girls because they have skilled in Karate, they pass away from our road while going to school & college” said number of girls after completion of the Karate training. “Karate training makes me more confident to go to outside of my family and I can go anywhere without any assistant of my family because I have skilled on Karate, said Tanzina Akter, student of Pakundia Pilot Girls High School. Israt Jahan a marginalize girl who reads in class ten at Karimganj Girls High School, Karimganj, Kishoreganj also repreceived the karate training and said that “We are receiving Karate training for our protection not to hit others but to defend myself, Karate training gave me a new life and it made me change from my previous life”",
    ),
    h("Advanced Technical Training on Karate:", { size: "xl" }),
    pair("arsp-adv-1", "arsp-adv-2", 258, 18),
    p(
      "During the reporting period NUK organized advance technical training on karate which is considered as diploma /coaches training for karate trainee girls who receive basic karate previously with the collaboration of Bangladesh Karate Federation. The mission of the collaboration is to introduce and regularize the karate girls with Bangladesh Karate Federation (BKF) for their future development as a coach and participation of the girls in regular activities of Bangladesh Karate Federation. Total 41 girls were attended in the special diploma/Certificate course on karate. Out of the total participants, 15 were of NUK participants with financial support of Women Win and rest of the girls were from other 7 partner organization of GPP with financial assistance of Plan BD.  One month long especial training was held in the Sultana Kamal Women’s Sports Complex, NSC from 20th December 2014 and ended in the 20th January 2015.",
    ),
    h("Annual Karate Competition for Girls:", { size: "xl" }),
    pair("arsp-comp-1", "arsp-comp-2", 268, 10),
    p(
      "Annual Karate Competition was conducted by Nari Uddug Kendra (NUK) at 28 December 2014 at Kishoreganj district to encourage and motivate the girls and community people to feel the importance and acceptance of the karate training for the protection of girls and young women from any kind of violence. Public Prosecutor of Kishoreganj Judge Court was present as a chief guest and Secretary of District Women Krira Sangsta, was present as special guest in the Karate completion and award giving ceremony. Md. Abdullah, Sports teacher, Arjot Aterjan High School, Kishoreganj operates the whole completion with the presence of thousands of people showing the completion. Day long karate competition was conducted which was categorized in 3 groups based on the weight of the participants. Total 75 participants were participated in the competition where 25 girls and young women were in each group came from different schools of 5 upazilas of Kishoreganj district. The three outstanding performer were selected by a selection committee and awarded them a Certificate of Achievements.",
    ),
    h("2. Football Training:", { size: "xl" }),
    pair("arsp-foot-1", "arsp-foot-2", 283, 8),
    p(
      "To ensure participation of young women and girls in outdoor sports like Football, training to the girl’s student of secondary level were conducted by Nari Uddug Kendra in Kishoreganj districts. Three months (24 sessions) training in 3 batches with 75 school girls (per batch 25 girls) were Organized during the reporting period. After completion of three months football training girls were more confident to play at district level and national level competition. Out of the total football trainee in the reporting period, 20 girls were participate in inter upazila women football completion in Kishoreganj district and 11 girls were participated in the divisional completion in Dhaka in favor of Kishoreganj district. Girls are now self-confidence and self-motivated and their physical and mental growth has increased. They can protect themselves from based violence in their family as well as society.",
    ),
    h("Gender, Sports and Human Rights Training to the Girls:", { size: "xl" }),
    {
      t: "media",
      big: true,
      right: true,
      seed: "arsp-gender",
      w: 369,
      h: 235,
      paras: [
        "NUK has conducted a 5- day long training course on gender, sports and human rights for the secondary level female students and community girls. It has provided with the training to selected participants of female students and community girls of 4 Upazilas.  During the reporting period, |||8 batches of the training courses have been completed on gender, sports and human rights with 200 secondary level female students and other community girls & young women. From the training courses, the participants have learn about gender issues and disparity of Bangladeshi society,  gender role, re-productive health, violence against  women, rights as citizen, human rights and reduction of violence by using sports.  As a result, the participation of girls of secondary level and the community girls are gradually increasing.",
      ],
    },
    h("Workshop on Gender and Sports with Physical Education/Head Teachers, Parents, Local Elites and Govt. Officials:", { size: "xl" }),
    {
      t: "media",
      big: true,
      right: true,
      seed: "arsp-workshop",
      w: 366,
      h: 257,
      paras: [
        "To promote girls sports for empowerment and reduce gender based violence and  to ensure the effective role of physical education teacher in their responsibilities on sport, NUK organized two workshop on “Gender and Sports” with Physical Education and Head Teachers, local elite persons with presence of frontline govt. officials, other govt. staff.  Chief Executive Officer (UNO) of the respective upazila chairs the workshop with presence of Upazila chairman and Vice Chairman as chief guest and especial guest. |||Regional Coordinator of NUK facilitated the sessions in the workshop where  covered the background and scenario of women sports in Bangladesh, constraints to promote women sports, importance and effectiveness of women sports and the role of physical education and head teachers in issues on girls sports in the school level. Most of the physical education teachers who were present in the workshop present their limitations to ensure their role of effective sports implementation in the school level. They said that there no sufficient logistic support for all types of sports, most of the physical education teachers engaged to take regular class without sports, sometimes other teachers not support for the sports, there is no separate time or routine for sports like regular class, sports events started after completion of the regular classes sometimes Tiffin period or after closing of the school. As a result student and teachers feel discouraged to attend the sports class during off period.",
      ],
    },
    h("Outcomes of the Project Activities:", { size: "xl" }),
    ul([
      "Self-esteem and self–defense capacity of girls are increased. Girls now dare to move alone at schools and colleges and young women can go out of home alone for their work.",
      "Increased awareness & knowledge on gender equality, child rights and protection issues of GYW.",
      "Have changed the values of the community members. They do not allow violence against girls and young women. Especially they are more active to protect child marriage in the community.",
      "Government officials are more sensitized on gender, CP & CR issues and protection systems and improved their support to protection of violence against GYW especially for child marriage protection issues.",
    ]),
    h("Conclusion", { gapTop: true, size: "xl" }),
    p(
      "NUK has been organizing, mobilizing networking and partnering among and between the women leadership in different levels and grassroots to national level. Young girls and women lack confidence, self-esteem and leadership. Women and girl's participation in sports, physical education and self-defense training is essential for women and girls to obtain basic recognition as a human being in the society. Due to negligence of girl’s participation in sports, women and girls are less interested to participate in the sports. Hopefully NUK’s initiative is going to help to improve present circumstances of sports & Physical activities and admire to execute and raise women’s participation in sports.",
    ),
  ],
  prev: { label: "Social Justice Counselling and Legal Aid Program", to: "/nuk-programs/social-justice-counselling-and-legal-aid-program" },
  next: { label: "Sports and Physical Activities for Women's Empowerment", to: "/nuk-programs/sports-and-physical-activities-for-womens-empowerment" },
};
