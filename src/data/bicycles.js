// Content for the Bicycles for Girls' Empowerment detail page. Block types: see ProgramDetail.jsx.
// Original typos ("sexual abuses", "instalment", "Done" in black ...) are kept. Photos are placeholders.

const h = (text, extra) => ({ t: "h", small: true, text, ...extra });
const big = (text, extra) => ({ t: "h", size: "lg", text, ...extra });
const p = (text, extra) => ({ t: "p", text, ...extra });
const cap = (text) => ({ t: "cap", dark: true, text });

const lav = "#cdbfdb";

export const bicycles = {
  title: "Bicycles for Girls' Empowerment",
  sub: "Previous Programs",
  image: "https://picsum.photos/seed/bicycle-hero/890/466",
  aspect: "445 / 233",
  blocks: [
    big("BACKGROUND:", { tight: false }),
    p(
      "Bicycle is considered as an agent of social change and empowerment of girls and young women as independent, visible, faster, safe mobility as chief mode of transport. It helps girls and young women increase physical and mental growth through gain of riding and maintenance skill on Bicycle. Since 1993, **NUK** runs sport and self-defense (Karate) training Programmes for girl's empowerment to equip them to defend against physical and sexual violence during their commuting to and from school. Now, **NUK** includes Bicycle project as an agent of girls and women empowerment. This Programme aims to increases women and girls' self-esteem and their physical and mental confidence and develop bicycle riding skills to young school-going girls. This project is helpful to girls' physical growth, mental development and their empowerment to reduce domestic and other violence.",
    ),
    p(
      "**Bengal Tiger Bicycles** for Girls in Bangladesh is a project of **NUK** to provide school-going girls in Bangladesh with safe, faster and affordable transportation. This idea is to manufacture bicycles, sell them at a reduced price and provides bicycle training for girls. The bicycle project for girl's empowerment in Bangladesh is an innovative, tradition breaking, sustainable social enterprise Programme to improve girl's safe mobility. The project offers training course in bicycle riding skills to young school going girls. Riding bicycle helps reduce the risk of everyday harassment that girls suffer walking to and from schools. The Programme also breaks the gender stereotypes that cycling is only for boys.",
    ),
    { t: "img", seed: "bicycle-training", h: 210 },
    cap("Trainer providing Bicycle riding skill training to school girls'"),
    p(
      "In Bangladesh, girls must walk in an average of 3-5 kilometres to school. Girls face daily intimidation, cat calls, eve teasing, and other forms sexual abuses including rape, kidnapping and trafficking. As a result many girls do not enrol in schools because of the risks of walking the long distances from their home to school. The problems are worse in poor rural and semi urban areas. These leads to many girls dropping out of schools, which contributes to the risk of child marriage, polygamy, dowry violence, teenage pregnancy, domestic violence and many other forms of social problems. Due to social taboos, riding bicycle is considered male form of transportation. Socially girl are not allowed to ride bicycle, as girls must stay away from public places, they must cover themselves, must be escorted by a male person everywhere. Parents would rather prefer invest in male child, even if they can afford a bicycle for their daughter. Hence the project works together with school teachers, parents, local women groups, community leaders to change the attitudes towards girls. Through assembling, manufacturing, distribution and providing riding skill to the girls overcome the said social and economic problems.",
    ),
    big("GOAL", { gapTop: true }),
    p("To improve basic skills and social protection, create an enabling environment to empower and building healthy girl in community."),
    {
      t: "ul",
      compact: true,
      items: [
        "Enhance self-esteem and confidence of girls and young women through cycling.",
        "To ensure safer and faster mobility of school and college going girls and young women.",
        "Break the stereotypes of using bicycles only for boys",
        "Introducing bicycles riding skills for girls and young    women.",
        "To increase capacity of Girls and Young Women to  be able to defend gender base violence.",
      ],
    },
    h("Beneficiaries", { gapTop: true }),
    p(
      "The direct beneficiaries of the project are the girls and young women both in the rural areas, semi urban and district towns. To increase girls' affordability to purchase the bicycle **NUK**'s Bicycle Programmes set up a manufacturing unit which is looking after the production and distribution of the bicycles among the girls. Poor girls' those are unable to purchase bicycles in cash payments are provided bicycle with credit or instalment. The total cost needs to be paid in three instalment through the local NGOs and civil society organization as distributor. Marketing with instalment standard industrial management tools ensures personal and social empowerment of the girls.",
    ),
    p(
      "The other target participants for this project are working women those travel long for workplace, specially the garment workers, School Boys, Community Groups, Parents groups Garments Workers, Dealer/Retailer shops. This project is funded by **NUK**'s own fund. However, external funding support is necessary to expand the project to cover more girls.",
    ),
    { t: "imgs", seeds: ["bicycle-ride-1", "bicycle-ride-2"], widths: [224, 217], h: 162, gapPx: 4 },
    cap("Girls are riding Bi-cycle to attend their school in Kishoreganj district"),
    h("Implementation", { gapTop: true }),
    p(
      "**NUK** started this project with assembling and manufacturing the bicycles at **NUK**-run factories on its own land in Kishoreganj town and also in Dhaka at a location near its head office. **NUK** is selling bicycles at 1% above costs to school girls, and to the public at a 5% profit margin. The project implements an effective marketing and distribution plan to allow the sale of the bicycles to girls who cannot afford to purchase the bicycle in a one-time transaction **NUK** has enabled 3 methods of instalments – 3 months, 6 month and 12 months instalment, according to their level of affordability to create a sustainable social enterprise model for girls empowerment.",
    ),
    p("Every recipient receives basic training about bicycle riding, maintenance and safety free of cost, and signs a contract of commitment when receiving her bike."),
    h("Outcomes"),
    {
      t: "ul",
      items: [
        "Safety of girls is improved;",
        "Girls' empowerment is enhanced;",
        "Riding skill of girls is established;",
        "Physical fitness of girls is increased,",
        "Employment opportunity of girls in the manufacturing unit is created;",
        "Girls dropout rates from schools are reduced;",
        "Sustainable social enterprises are created;",
      ],
    },
    { t: "cap", center: true, bold: true, text: "Achievement during the reporting period (2014-2015)" },
    {
      t: "grid",
      compact: true,
      w: 341,
      ml: 52,
      headBg: lav,
      valign: "mid",
      widths: ["9.6%", "33.7%", "12.3%", "28.6%", "15.8%"],
      align: ["text-center", "text-center", "text-center", "text-center", "text-center"],
      head: [[{ t: "No." }, { t: "Project Activities" }, { t: "Target" }, { t: "Achievements" }, { t: "Present Status" }]],
      rows: [
        { h: 56, cells: ["1.", "Bi-Cycle Riding Training Module", "01", { t: "Done", bold: false }, ""] },
        { h: 81, cells: ["2.", "Parents gathering meeting", "50", "30 meetings conducted up to October'15", "Ongoing 20 Parents Gathering meeting."] },
        { h: 104, cells: ["3.", "Bi-Cycle Riding Training", "40 batches, 600 girls", "10 batch, per batch 15 girls and total 150 girls Training completed up to October'15", "Ongoing 13 batch girls training."] },
        { h: 98, cells: ["4.", "Gender & Life Skill Training", "40 batches, 600 girls", "20 batches with 300 girls under GPP up to October'15", "Ongoing"] },
        { h: 104, cells: ["5.", "Bi-Cycle Sale to  Girls\n**Sales Area**: 03 Upazila Kishoreganj Sadar, Pakundia, Hossainpur in Kishoreganj District.", "200", "60 bi-cycle sale to girls and Garments Worker up to October'15", "Ongoing"] },
        { h: 138, cells: ["6.", "Bi-Cycle Sale to Other Stakeholder\n**Sales Area:** Savar, Nobinagor,. Kalampur, Dhamrai Sadar, Ashulia , in Dhaka District. And Konabari, Gazipur District.", "100", "75 bicycle sale local NGO and Dealer up to October'15", "Ongoing"] },
        { h: 105, cells: ["7.", "Promote Bi-Cycle through Rally", "02", "02 Rally done with 250 girls in Kishoreganj and\n01 Rally done with 120 girls in Dhaka", "Ongoing"] },
        { h: 72, cells: ["8.", "Organize Annual Bi-Cycle Riding Competition", "02", "01 event done with 30 girls in Kishoreganj.", "Ongoing"] },
      ],
    },
    { t: "gap" },
    { t: "imgs", seeds: ["bicycle-rally-1", "bicycle-rally-2"], widths: [135, 307], h: 162, gapPx: 4 },
    cap("Promoting bi-cycle through awareness raising rally at Kishoreganj Sadar"),
    big("SUCCESS HISTORY", { gapTop: true }),
    {
      t: "media",
      bn: true,
      seed: "bicycle-tanzina",
      w: 217,
      h: 245,
      paras: [
        "জান্নাতুল ফেরদৌস তানজিনা পাকুন্দিয়া পাইলট উচ্চ বিদ্যালয়ের এস এস সি পরীক্ষার্থী। স্কুল থেকে প্রায় তিন কিলোমিটার দূরে তার বাড়ী। প্রতিদিন সকাল ৬ টায় বাড়ী থেকে পায়ে হেঁটে এসে পাকুন্দিয়ায় কোচিং করতে হয় তাকে। তারপর সেখান থেকে স্কুল শেষ করে আবারও প্রাইভেট পড়ে বাড়ী ফিরতে ফিরতে সন্ধ্যা হয়। যা নিয়ে পরিবারের সবাই চিন্তিত থাকে। প্রতিদিন এভাবে যাতায়াত করতে তাকে অনেক গুলো টাকা খরচ করতে হয় যা তার পরিবারের জন্য কষ্টকর। তাই সে এক সময় তার বাবা মাকে একটি বাই সাইকেল কিনে দিতে বলে। কিন্তু পরিবারের সবাই তাকে বলে যে মেয়েদের সাইকেল চালানো উচিত নয়। সাইকেল চালালে সবাই তাকে খারাপ বলবে। কিন্তু সে তাদেরকে বুঝায় যে মেয়েদের সাইকেল চালানো মুটেই খারাপ কিছু নয়। বরং সাইকেল চালিয়ে সে দ্রুত কোচিং, প্রাইভেট এবং স্কুলে যেতে পারবে। রাস্তায় তাকে রিক্সা বা অটোর জন্য অপেক্ষা করে সময় নষ্ট করতে হবে না। তার যাতায়তের জন্য কোন টাকা পয়সাও খরচ করতে হবে না।। কিন্তু পরিবারে সেরকম কোন সচ্ছলতা না থাকায়",
        "তার বাবা-মা বাই-সাইকেল কিনে দিতে পারেননা। কিন্তু তার মনের মধ্যে বাই সাইকেল কেনার ইচ্ছাটা থেকেই যায়।",
        "তার কিছুদিন পর তানজিনা তার স্কুল থেকে জানতে পারে নারী উদ্যোগ কেন্দ্র থেকে মেয়েদের বিনামূল্যে বাই-সাইকেল চালানোর প্রশিক্ষণ দিচ্ছে এবং যারা এককালীন টাকা দিয়ে বাই-সাইকেল কিনতে না পারে তাদের জন্য অল্প টাকার কিস্তিতে ক্রয়ের সুযোগ দিচ্ছে। সেদিনই সে বাই-সাইকেল প্রশিক্ষণ নেয়ার জন্য আবেদন করে এবং পরবর্তীতে প্রশিক্ষণটি শেষ করে তার বাবা-মাকে কিস্তিতে বাই-সাইকেল কিনে দেওয়ার কথা আবারও বলে। কিন্তু বাবা-মা তাকে নানা ধরনের অজুহাত দেখিয়ে বাই-সাইকেল কিনে দিতে চাইনি। একসময় তানজিনা তার বাবা-মাকে বলে যে, তার কিছু জমানো টাকা আছে সে টাকা দিয়ে নারী উদ্যোগ কেন্দ্র থেকে কিস্তিতে বাই-সাইকেল আনতে চায়। বাবা-মা মেয়ের একান্ত ইচ্ছে দেখে অবশেষে সাইকেল কিনে দেয়।",
        "বর্তমানে তানজিনা নারী উদ্যোগ কেন্দ্রের বাই-সাইকেল ও কারাতে ট্রেইনার হিসাবে কাজ করছে। পড়াশোনার পাশাপাশি বিভিন্ন স্কুলের মেয়েদের বাই-সাইকেল ও কারাতে প্রশিক্ষণ দিচ্ছে। সকালে-|||বিকালে বাড়ী থেকে এসে পাকুন্দিয়ায় প্রাইভেট পড়ছে বাই-সাইকেল চালিয়ে।এখন তার পরিবারের লোকজনকে রাস্তাঘাটে ইভটিজিং বা অন্যান্য ছোটখাটো সমস্যা নিয়ে চিন্তা করতে হয় না। এই বাই-সাইকেল এক দিকে যেমন তার পরিবারকে স্বস্তি দিয়েছে অন্যদিকে সামাজিকভাবে তাকে করে তুলেছে আরও পরিচিত ও গ্রহনযোগ্য। এখন সে অন্য মেয়েদের এবং অভিভাবকদের কাছে রোল মডেল। তাকে দেখে অন্যরাও মেয়েদেরকে সাইকেল চালাতে দিতে আগ্রহী হয়ে উঠেছে। কেউ যদি তাকে বাই-সাইকেল চালানোর অভিজ্ঞতা সম্পর্কে জানতে চায় সে শুধু হেসে একটি উত্তরই দেয়-",
        "বাই-সাইকেল আমার ভিতরের সব জড়তা কাটিয়ে আমাকে আরও বেশী আত্মবিশ্বাসী ও আত্মনির্ভরশীল করে তুলেছে।",
      ],
    },
    big("CONCLUSION", { gapTop: true }),
    p(
      "Bicycles for Girls in Bangladesh, is a project of **NUK** to provide school-aged girls in Bangladesh with safe, affordable transportation. This idea is to manufacture bicycles, sell them at a reduced price, and provide bicycle training for girls. **NUK** is selling bicycles at 1% above costs to school girls, and to the public at a 5% profit margin. To allow the sale of the bicycles to girls who cannot afford to purchase the bicycle in a one-time transaction **NUK** has enabled 3 (three) methods of instalments – 3 months, 6 month and 12 months instalment, according to their level of affordability. But there are many families with financial constraints who are not able to afford even 12 months instalment. Also Parents would rather prefer invest in male child, even if they can afford a bicycle for their daughter. To provide bicycles to such girls **NUK** is calling for Donations from CSR, Philanthropists and other Individuals or Organizations who wants join **NUK**'s cause to make these girls lives better. Riding bicycle helps reduce the risk of everyday harassment that girls suffer walking to and from schools. **NUK** have the plan to expand the Programme throughout the country for all school going girls.",
    ),
  ],
  prev: { label: "Self Defense (Karate) Training for Girls and Young Women", to: "/nuk-programs/self-defense-karate-training-for-girls-and-young-women" },
  next: { label: "Strengthening Women's Rights And Representation in Local Government (SWRRLG)", to: "#" },
};
