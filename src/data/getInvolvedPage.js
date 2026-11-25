// Content for the Get Involved page. Photos are placeholders (the live site uses stock photos).

const ph = (seed) => `https://picsum.photos/seed/${seed}/1056/376`;

export const getInvolvedPage = {
  title: "Get Involved",
  sections: [
    {
      heading: "Donation",
      cards: [
        { label: "Sponsor A Surgery", image: ph("gi-sponsor"), to: "/donate" },
        { label: "Help Fight Cancer", image: ph("gi-cancer"), to: "/donate" },
        { label: "Donate", image: ph("gi-donate"), to: "#" },
      ],
    },
    {
      heading: "Volunteers & Career",
      cards: [
        { label: "Volunteers", image: ph("gi-sponsor"), to: "#" },
        { label: "Career", image: ph("gi-cancer"), to: "#" },
      ],
    },
  ],
  contact: { heading: "Contact Us", fields: ["Enter Name", "Enter Email", "Enter Phone"], message: "Enter Message", submit: "Submit" },
};
