// Content for the Rural Women's Economic Empowerment Program (RWEEP) detail page. Block types: see ProgramDetail.jsx.
// Original typos ("House lone receive", "self- dependency" ...) are kept. Photos are placeholders.

const ph = (seed, w, h) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

const h = (text) => ({ t: "h", small: true, text });
const p = (text) => ({ t: "p", text });

export const rweep = {
  title: "Rural Women's Economic Empowerment Program",
  sub: "RWEEP",
  image: ph("rweep-hero", 1440, 754),
  aspect: "445 / 233",
  blocks: [
    h("Background"),
    p(
      'The Rural Women’s Economic Empowerment Programme has been renamed in 2007-2008 fiscal year which was initially started as "Poverty Alleviation and Family Development Programme" since September 1996 in Pakundia Upazila in Kishoreganj District. Women aged twenty years to forty five years and their male counterparts are the target group of this Programme. **NUK** has been contributing to reduce gender inequality, promote human rights and improve overall living conditions for rural poor and destitute women by providing training and proper use of the dormant power in women. **NUK** has been extending all out efforts to economic development of women helping them to create leadership and providing assistance in setting-up of small enterprises for the past thirteen years.',
    ),
    p(
      "The activities under this Programme have been carried out in five upazilas of Kishoreganj district namely Pakundia, Hossainpur, Kishoreganj Sadar, Karimganj and Tarail. After passing 15 years the Programme had a great positive impact in the lives of the rural women like capacity building, leadership development and creating employment opportunities by getting the different types training. Beside this, the micro-finance component had also a great achievement to improve the overall living conditions of the low-income women and their families through setting-up of various profitable income generating activities with capital raised from their savings and the skills earned from the trainings imparted earlier under this Programme.",
    ),
    h("Goal"),
    p("To reduce the gender inequality, promote human rights and improve socio-economic conditions for low-income women and their families."),
    h("Objectives"),
    {
      t: "ul",
      items: [
        "To build up self- dependency of women by awareness and provide support to promote leadership and empowerment.",
        "To assist on the personal development of women for changing their present low status, education, skill capability and economic insolvency.",
        "Provide support to promote leadership and empowerment",
        "To develop socio- economic condition of women by assisting female in self- employment through income generating  activities.",
      ],
    },
    h("Major Activities of the Project"),
    {
      t: "ul",
      items: [
        "Training and Counselling on Gender and Human Rights, Training on Income Generating Activities.",
        "Micro-finance Programme (Women's organization Development, Economic Empowerment of Women Group Members, Fish Farming and  Goat Rearing),",
        "Housing for Rural Poor and Homeless Women",
      ],
    },
    h("Financial Achievement"),
    p(
      "During the reporting period, the women members under the Micro-finance component of Rural Women Empowerment Programme has become more self-reliant. These women are engaged in creating employment opportunities through setting up profitable income earning projects with the capital they raised from their savings and the skills they earned from the training courses, they received earlier under this Programme. During this period **134** women groups are actively engaged in operating through five Micro-finance Unit Offices with the active participation of **1,843** members. From the Programme, **506** members are general loan receivers, **120** members are house loan receivers and the rest are the savings generating members. The Programme is now running with a capital of **Tk. 44,41,177** as outstanding loan. The outstanding amount of the house loan is **Tk. 21,50,809** and total savings is **Tk. 50,24,037.**",
    ),
    {
      t: "table",
      caption: "Micro-credit status at a glance",
      head: ["Category", "Number"],
      rows: [
        ["Women groups", "134"],
        ["Group members", "1843"],
        ["General Loan receives", "506"],
        ["House lone receive", "120"],
        ["Loan outstanding", "44,41,177"],
        ["Total group members savings balance", "50,24,037"],
      ],
    },
    { t: "h", small: true, text: "Achievements", tight: false },
    h("Training and Counselling (Group Training on Gender and Human Rights, Training on Income Generating Activities):"),
    p(
      "Under this Programme, NUK provided group base training to the target women on various issues, like, Awareness rising session on child marriage issue, protection against domestic violence and domestic violence act 2010, eye health, Women Entrepreneurial Development and Micro-credit Management through the Unit Offices.  NUK also offered group counselling and short orientation to the poor women, who would form women group after completion of the base line survey at community level. During the reporting period, NUK staff-member imparted 134 groups counselling with **1,325** new group members on early marriage and its bad effect, family planning, bad effect of dowry, sanitation, primary health care, legal aid support for violence against women, birth registration and its importance etc.",
    ),
    h("Micro-Finance Programme:"),
    p(
      "NUK operates this activity with the active participation of women aged 20 to 45 years and their male counterparts in 86 villages spread across 15 Unions of Pakundia, Hossainpur, and Kishoreganj Sadar Upazila under Kishoreganj District. During the reporting period, NUK had enrolled 135 new members under the existing groups. It has now **1,843** members and **134** groups, who are getting micro-finance support. It may be noted that the group members are now self-motivated; have developed inner power and self-respect. They are confident and are engaged in setting up small trades. The small trades are running smoothly and having substantial profit. The following table gives an overview on the status of NUK's Micro-finance Programme.",
    ),
    h("Empowerment of Rural Women through Economic Support:"),
    p(
      "In the five mentioned upazilas of Kishoreganj district NUK continued the component of Micro-finance under the Rural Women Empowerment Programme to assist the women group members in initiating different profitable income generating activities and to improve the employment situation leading to economic independence and empowerment of rural poor women with capital raised by savings generation of women group members and the financial support provide by NUK.",
    ),
    p(
      "During the reporting period, total member savings generation was **Tk. 1,605,922** while total savings return was **Tk. 2,329,484** to the **605** group members due to their family needs and also some constraints of disbursement. Total general loan disbursement was **Tk. 4,407,000** among the 785 group members for different IGA's. Besides, total general loan realization was Tk. 5,076,709. In the reporting period loan was disbursed on about 25 types of IGA's mostly on cow fattening, grocery shops, vegetable gardening, small business, cow rearing, fish culture and goat rearing.",
    ),
    h("Safe Housing for Rural Poor and Homeless Women:"),
    p(
      'NUK initiated "Safe Housing for Rural Poor and Homeless Women" activities under the Rural Women Empowerment Programme from 2004. Up to the reporting period NUK provided total housing loan **Tk. 97,90,000** to the **300** selected group members under the Jangalia, Pakundia, Motkhola, Charpumdi and Hossainpur unit. All women who have been provided under this component, along with their family members, now enjoy, enhanced the social status of the women and security in their respective communities as a result of their ownership of these houses. During the reporting period provided **Tk. 619,000** to **16** beneficiaries as house loan on the other hand total house loan recovery was **Tk.1,033,710.**',
    ),
    p(
      "NUK carried on with its micro-finance support to the women group members in the 3 upazilas to achieve its goal of bringing economic empowerment of the poor and destitute rural women. The beneficiaries of the micro-finance Programme have developed strong self-respect and confidence and they hardly belief that they can strongly contribute to sustain and develop the family and their family members by setting up small trades and small business and running the same smoothly and profitably on their own.  There have about 5, 84,251 families under 1,742 villages of 117 unions in 13 upazilas of Kishoreganj district but NUK coverage its activities only 1882 families under 105 villages of 19 unions in 4 upazilas in Kishoreganj district. From these scenarios it is clear that there have vast opportunities of NUK to expand and continuing the present activity.",
    ),
    h("Success History:"),
    { t: "h", bn: true, size: "lg", text: "বিউটি আক্তার: আত্মবিশ্বাস ও সাফল্যের এক উজ্জ্বল দৃষ্টান্ত" },
    {
      t: "media",
      bn: true,
      seed: "rweep-beauty",
      w: 233,
      h: 175,
      paras: [
        "১৯৯৩ সালে কিশোরগঞ্জ সদর থানার কুন্ডাব গ্রামে জন্মগ্রহণ করেন বিউটি আক্তার। তার বাবা একজন কৃষক ছিলেন এবং আট সন্তানের সংসারে একমাত্র উপার্জনকারী ছিলেন। পরিবারের প্রথম সন্তান হওয়ায় আর্থিক কষ্টের কারণে বিউটি অল্প বয়সেই পড়ালেখা বন্ধ করতে বাধ্য হন। ১৮ বছর বয়সে তিনি ভালোবাসার মানুষ মো. খোফিল উদ্দিনকে বিয়ে করেন। কিন্তু পারিবারিক সম্মতি না থাকায় কেউ তাদের গ্রহণ করেননি এবং তারা থাকার জন্য স্থায়ী আশ্রয়ও পাননি। বিয়ের পর তার স্বামী চাকরি খুঁজতে গিয়ে দৈনিক মজুরিতে কাজ শুরু করেন। শুরুতে কাজ থাকায় পরিবারে আয় ছিল স্থিতিশীল এবং তাদের ঘরে তিনটি সন্তান জন্ম নেয়। তবে কিছুদিন পর তার স্বামী অনিয়মিতভাবে কাজ করতে থাকেন—মাসের অর্ধেক সময় কাজ করতেন, বাকিটা সময় বেকার থাকতেন। এই অনিয়মের কারণে পরিবারটি কখনো স্বাচ্ছন্দ্যে, কখনো চরম দারিদ্র্যের মধ্যে দিন কাটাতে থাকল। অনেক সময় খাদ্যাভাব দেখা দিত, সন্তানদের পড়ালেখা ক্ষতিগ্রস্ত হতো।",
      ],
    },
    {
      t: "p",
      bn: true,
      text: "এই দুঃসময়ে বিউটি আক্তার **নারী উদ্যোগ মহিলা সমিতি (নউমস)** এর সঙ্গে যুক্ত হন। তিনি গৃহস্থালির কাজ করে সামান্য আয় শুরু করেন এবং প্রতি সপ্তাহে কিছু টাকা সঞ্চয় করতে থাকেন। এখান থেকেই শুরু হয় তার আর্থিক স্বাবলম্বিতার যাত্রা।নারী উদ্যোগ কেন্দ্রের সহায়তায় তিনি **গরু ও ষাঁড় পালন বিষয়ক প্রশিক্ষণ** গ্রহণ করেন। প্রথমে তিনি **৪০,০০০ টাকা ঋণ** নিয়ে একটি গরু ও একটি ষাঁড় কেনেন। তার তিন সন্তান মায়ের সঙ্গে মিলে এগুলোর যত্ন নিতে শুরু করে। এরপর ধীরে ধীরে পরিবারের দারিদ্র্য কমে আসে এবং দুই ছেলেকে স্কুলে ভর্তি করানো সম্ভব হয়। প্রথম ঋণ পরিশোধের পর তিনি দ্বিতীয় দফায় আরও একটি গরু কেনেন। এখন তিনি একটি ছোট্ট মুদির দোকানও চালাচ্ছেন।বর্তমানে বিউটি আক্তারের রয়েছে একটি মুদির দোকান, দুটি গরু, পাঁচটি ছাগল এবং কিছু জমি যেখানে তিনি নিজেই শাকসবজি চাষ করেন। তার দুই ছেলে লেখাপড়া চালিয়ে যাচ্ছেন এবং পরিবার এখন আগের চেয়ে অনেক বেশি আর্থিক স্বচ্ছলতায় আছে। যেসব মানুষ একসময় তাকে সাহায্য করতে ইতস্তত করত, এখন তার কাছেই সাহায্য চায়।বিউটি আক্তার এখন প্রতিদিন কিছু না কিছু আয় করছেন এবং তার স্বামীও আয় করছেন। তিনি প্রতি মাসে কিছু টাকা সঞ্চয় করেন এবং স্বপ্ন দেখেন একদিন নিজের **আধা-পাকা ঘর** বানাবেন। বর্তমানে তার ব্যবসার মাধ্যমে আরও দুজন মানুষের কর্মসংস্থান হয়েছে।",
    },
    { t: "h", bn: true, italic: true, small: true, text: "তার নিজের ভাষায়:" },
    {
      t: "h",
      bn: true,
      italic: true,
      size: "lg",
      tight: true,
      text: "নারী উদ্যোগ মহিলা সমিতি (নারী উদ্যোগ কেন্দ্র) আমার জীবনের মোড় ঘুরিয়ে দিয়েছে। তাদের সহায়তায় আমি দারিদ্র্য থেকে স্বাবলম্বিতা ও সুখের জীবনে পৌঁছাতে পেরেছি।",
    },
    h("Outcomes"),
    {
      t: "ul",
      items: [
        "Developed strong self-respect and confidence of the rural women by receiving training and economical support.",
        "Rural women can strongly contribute to sustain and develop the family and their family members by setting up small trades and small business and running the same smoothly and profitably on their own.",
        "Enhanced the social status of the women and security in their respective communities as a result of their ownership of these houses.",
      ],
    },
    h("Conclusion"),
    p(
      "The grassroots level poor women have been benefited in many ways through the various components under the Rural Women Empowerment Programme like self-confidence of the group members have marked a sharp rise which was evident in the smooth and efficient running of the various IGAs independently and in joint ventures with their male partners. They are constantly contributing in the development of their homes and family members. The number of children of these families studying in schools and colleges has gone up substantially which is another evidence of the economic solvency brought about by their earnings from their IGA's. Besides, Safe Housing also gone a long way in bringing about social empowerment of the rural and destitute women.  Women are now fort to participate in decision making at both opinions inside and outside the house that indicate the ultimate empowerment of the rural women.",
    ),
  ],
  prev: { label: "Women's Cancer Control Program", to: "/nuk-programs/womens-cancer-control-program" },
  next: { label: "PREVIOUS PROGRAMS", to: "/child/previous-programs" },
};
