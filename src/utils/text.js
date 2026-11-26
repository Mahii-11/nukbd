// ব্যাকএন্ডের long_description plain text বা HTML — যাই হোক, card-এর জন্য পরিষ্কার টেক্সট বের করে।
// DOMParser inert document বানায়, তাই <img> (base64 সহ) লোড বা script চলে না।
export const htmlToText = (html) => {
  if (!html) return "";
  if (!/<\/?[a-z][\s\S]*>/i.test(html)) return html.replace(/\s+/g, " ").trim();
  const doc = new DOMParser().parseFromString(html, "text/html");
  return (doc.body.textContent || "").replace(/\s+/g, " ").trim();
};

export const snippet = (html, max = 85) => {
  const t = htmlToText(html);
  return t.length > max ? `${t.slice(0, max).trimEnd()}...` : t;
};
