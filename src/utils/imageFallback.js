// Neutral inline placeholder (no network request, never breaks)
export const PLACEHOLDER_IMG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="#E9E9E9"/><g fill="none" stroke="#c9188c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".5"><rect x="210" y="140" width="180" height="130" rx="6"/><circle cx="260" cy="180" r="14"/><path d="M215 262l60-55 45 40 25-20 40 35"/></g></svg>`
  );

export const handleImgError = (e) => {
  const img = e.currentTarget;
  if (img.dataset.fallback) return; // avoid loops
  img.dataset.fallback = "1";
  img.src = PLACEHOLDER_IMG;
};
