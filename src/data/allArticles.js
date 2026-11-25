// Content for the News & Articles listing (/all-articles), page 1 of 3. Photos are placeholders.

const ph = (seed) => `https://picsum.photos/seed/${seed}/694/710`;

export const allArticles = {
  title: "News & Articles",
  tags: ["News and articles", "Press"],
  pages: 3,
  items: [
    {
      title: "Tribute to Language Martyrs on International Mother Language Day by Kishoreganj Eye Hospital",
      image: ph("art-language-day"),
      text: "On the occasion of **Shaheed Day and International Mother Language Day**, observed...",
      date: "22 February 2026",
    },
    {
      title: "Common Eye Diseases in Bangladesh: Causes, Symptoms, Prevention, and Treatment",
      image: ph("art-eye-diseases"),
      text: "Eye health is a growing public health concern in Bangladesh. Due to factors such as poverty, lac...",
      date: "04 January 2026",
    },
    {
      title: "Breast and Cervical Cancer Orientation Session.",
      image: ph("art-cancer-session"),
      text: "As part of NUK's Women's Cancer Control Program, two comprehensive awareness sessions were conducted to educate young women on cancer prevention, with a parti...",
      date: "01 September 2025",
    },
    {
      title: "Awareness Session on Breast and Cervical Cancer: Prevention and Challenges",
      image: ph("art-awareness-bank"),
      text: "At the beginning of the session, Mashuda Khatun Shefali, Executive Director of Nari Uddug Kendra (NUK), warmly welcomed the participants and employees of Grihayan Tahobil Bangladesh Bank. She intro...",
      date: "02 August 2025",
    },
  ],
};
