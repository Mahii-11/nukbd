// Content for the Research & Publications page. Photos are placeholders (the live site uses stock photos).

const ph = (seed) => `https://picsum.photos/seed/${seed}/1056/376`;

export const researchPublications = {
  title: "Research & Publications",
  cards: [
    { label: "Global Annual Reports", image: ph("gi-sponsor"), to: "/global-annual-reports" },
    { label: "News And Articles", image: ph("gi-cancer"), to: "/all-articles" },
    { label: "Brochures", image: ph("gi-donate"), to: "/brochure" },
    { label: "Photo Gallery", image: ph("rp-photo"), to: "/show-photo-gallery" },
    { label: "Video Gallery", image: ph("gi-sponsor"), to: "/show-video-gallery" },
  ],
};
