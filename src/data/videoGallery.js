// Content for the Video Gallery page (/show-video-gallery). Real videos are not available: each item is a poster + play button.
// kind: "file" = black player with a title bar and "Open in browser" (the .mp4 items), "yt" = YouTube-style tile.
// `empty: true` mirrors the live capture, where the third player did not render (caption only).

const ph = (seed) => `https://picsum.photos/seed/${seed}/1180/940`;

export const videoGallery = {
  title: "Video Gallery",
  items: [
    {
      kind: "file",
      name: "GTV.mp4",
      poster: ph("vg-gtv"),
      caption: "Ms. Masuda Khatun Shefali's Interview on GTV: Advocating for Women's Rights & Community Development",
    },
    { kind: "yt", poster: ph("vg-womenwin"), caption: "WomenWin Organization | Nari Uddug Kendra", h: 442 },
    { empty: true, h: 470, caption: "Gender-Responsive Eye Care: Promoting Inclusive Vision Health for All" },
    {
      kind: "file",
      name: "Interview in Channel Independent.mp4",
      poster: ph("vg-independent"),
      caption: "Ms. Masuda Khatun Shefali Speaks on Independent TV: Strengthening Local Governance and Women's Empowerment",
    },
    {
      kind: "yt",
      dark: true,
      title: "জরায়ু-মুখ ও স্তন ক্যান্সার প্রতিরোধ সপ্তাহ",
      poster: ph("vg-rally"),
      caption: "NUK Organizes Awareness Rally for Cervical and Breast Cancer Prevention Week 2025",
      h: 470,
    },
  ],
};
