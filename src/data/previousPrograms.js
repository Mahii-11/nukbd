// Content for the Previous Programs listing page (page 1 of 2). Photos are placeholders.

const ph = (seed) => `https://picsum.photos/seed/${seed}/770/518`;

export const previousProgramsPage = {
  title: "PREVIOUS PROGRAMS",
  items: [
    {
      title: "Garment Factory and Workers Support Program",
      to: "/nuk-programs/garment-factory-and-workers-support-program",
      image: ph("prev-garment"),
      label: "Introduction:",
      paras: [
        "NUK's Garment Factories Support Programme works with both management and workers to improve working conditions and protect workers' rights to secure continued competitiveness and sustainability of the Bangladesh Garments export industry in a global market increasingly requiring adherence to international labor and ethical business standards.",
        "NUK undertakes independent social compliance audits, supports factory management to adopt remediation measures, provides training and services to workers and monitors employment and working conditions in the industry. Through building allia...",
      ],
    },
    {
      title: "Social Justice Counselling and Legal Aid Program",
      to: "/nuk-programs/social-justice-counselling-and-legal-aid-program",
      image: ph("prev-legal-aid"),
      paras: [
        "Running in Dhaka and Kishoreganj this program provides support to the victims of domestic violence (especially women and girls child) irrespective of the social status. The objective of the program is to resolve family problems and prevent domestic violence, mitigation of marital disputes through negotiation and counselling, and also ensure social justices through legal compliance. This program also creates awareness on domestic violence and its effects on assaulted women and girls from the different spheres of society by providing access to legal support and counselling.",
      ],
    },
    {
      title: "Adolescents Right Support Proramme (ARSP)",
      to: "/nuk-programs/adolescent-right-support-programme-arsp",
      image: ph("prev-arsp"),
      paras: [
        "**NUK** started working with adolescents in high schools and colleges since 1993. More recently, it has been able to expand the Programme to nearly 300 schools and colleges in six districts by working through ten local women's organizations it has trained.",
      ],
    },
    {
      title: "Sports and Physical Activities for Women's Empowerment",
      to: "/nuk-programs/sports-and-physical-activities-for-womens-empowerment",
      image: ph("prev-sports"),
      small: true,
      paras: [
        "Bangladesh is a moderate Muslim Country, in which women's mobility in out side home and public places are restricted. Women's Participation in education is much lower than males; despite several affirmative programs of government are exists to balance the enrollment in the primary and secondary and tertiary level education. Women's subordinate and nurturing position in the family and sons preference makes the young girls suffering from less preferences in every spheres of...",
      ],
    },
  ],
  pages: 2,
};
