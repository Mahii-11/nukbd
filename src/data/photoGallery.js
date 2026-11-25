// Content for the Photo Gallery page (/show-photo-gallery). Only the first tab's photos are visible on the live capture;
// the other tabs reuse placeholders until their screenshots arrive. Photos are placeholders.

const ph = (seed) => `https://picsum.photos/seed/${seed}/456/316`;

export const photoGallery = {
  title: "Photo Gallery",
  tabs: [
    { label: "Nari Uddug Kendra", photos: ["pg-nuk-1", "pg-nuk-2", "pg-nuk-3", "pg-nuk-4"].map(ph) },
    { label: "Kishoreganj Eye Hospital", photos: ["pg-keh-1", "pg-keh-2"].map(ph) },
    { label: "Egaroshindur Community Hospital", photos: ["pg-ech-1", "pg-ech-2"].map(ph) },
    { label: "Nari Uddug Kendra Eye Hospital", photos: ["pg-nukeh-1", "pg-nukeh-2"].map(ph) },
    { label: "Women's Cancer Control Program", photos: ["pg-wccp-1", "pg-wccp-2"].map(ph) },
    { label: "Other", photos: ["pg-other-1", "pg-other-2"].map(ph) },
  ],
};
