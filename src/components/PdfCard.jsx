import { useState } from "react";
import { handleImgError } from "../utils/imageFallback";

const pill = "flex h-[42px] items-center justify-center rounded-full bg-magenta text-[15px] text-white transition-colors hover:bg-plum";

const openInNewTab = (url) => {
  const tab = window.open(url, "_blank");
  if (tab) tab.opener = null;
  else window.location.assign(url); // popup blocked
};

// অন্য domain-এর ফাইলে <a download> কাজ করে না, তাই blob বানিয়ে নামানো হয়।
// server CORS অনুমতি না দিলে PDF-টি নতুন tab-এ খুলে যায়।
const downloadPdf = async (url) => {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const href = URL.createObjectURL(await res.blob());
    const link = document.createElement("a");
    link.href = href;
    link.download = url.split("/").pop();
    link.click();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  } catch (error) {
    console.error("Error downloading PDF", error);
    openInNewTab(url);
  }
};

// Cover image কার্ড: Download + View বাটন (Annual Reports ও Brochures পেজে ব্যবহৃত)।
// aspect ratio পেজ থেকে className দিয়ে আসে।
export default function PdfCard({ image, pdf, label, className = "" }) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    await downloadPdf(pdf);
    setDownloading(false);
  };

  return (
    <article className={`group relative overflow-hidden rounded-[12px] shadow-[0_10px_30px_rgba(0,0,0,0.1)] ${className}`}>
      <img src={image} onError={handleImgError} alt={label} loading="lazy" className="h-full w-full object-cover" />
      {/* hover/keyboard focus-এ বাটন আসে; touch device-এ hover নেই, তাই সবসময় নিচে দেখায় */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[6px] bg-white/30 opacity-0 transition-opacity duration-300 focus-within:opacity-100 group-hover:opacity-100 [@media(hover:none)]:justify-end [@media(hover:none)]:bg-transparent [@media(hover:none)]:pb-[16px] [@media(hover:none)]:opacity-100">
        <button type="button" onClick={handleDownload} disabled={downloading} className={`${pill} w-[142px] disabled:opacity-70`}>
          {downloading ? "Downloading…" : "Download"}
        </button>
        <a href={pdf} target="_blank" rel="noopener noreferrer" className={`${pill} w-[108px]`}>
          View
        </a>
      </div>
    </article>
  );
}
