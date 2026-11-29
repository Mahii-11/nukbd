import { useEffect, useState } from "react";
import DOMPurify from "dompurify";
import { Link, useParams } from "react-router";
import PageBanner from "../components/PageBanner";
import NewsDetailSkeleton from "../loader/NewsDetailSkeleton";
import ProgramDetail from "./ProgramDetail";
import { getNetworks } from "../services/api";

const pager = (n) => n && { label: n.title, to: `/network/${n.slug}` };

// short_description হলো লেখার শুরুর অংশ (plain text); ":" দিয়ে শেষ হলে সেটা heading
const introHtml = (text) => {
  const t = text?.trim();
  if (!t) return "";
  const p = document.createElement("p");
  const target = t.endsWith(":") ? p.appendChild(document.createElement("strong")) : p;
  target.textContent = t; // textContent নিজেই escape করে
  return p.outerHTML;
};

export default function NetworkDetail() {
  const { slug } = useParams();
  const [networks, setNetworks] = useState(null); // null = load হচ্ছে

  useEffect(() => {
    const loadNetworks = async () => {
      try {
        setNetworks(await getNetworks());
      } catch (error) {
        console.error("Error loading Network", error);
        setNetworks([]);
      }
    };

    loadNetworks();
  }, []);

  const index = networks?.findIndex((n) => n.slug === slug) ?? -1;
  const item = networks?.[index];

  if (!item) {
    return (
      <>
        <PageBanner title="Network" />
        {networks === null ? (
          <NewsDetailSkeleton />
        ) : (
          <div className="mx-auto max-w-[950px] px-4 py-[80px] text-center text-[#666]">
            <p>Network not found.</p>
            <Link to="/parent/network" className="mt-4 inline-block text-magenta">
              ← Back to Network
            </Link>
          </div>
        )}
      </>
    );
  }

  return (
    <ProgramDetail
      data={{
        title: item.title,
        image: item.image,
        aspect: "auto",
        html: introHtml(item.short_description) + DOMPurify.sanitize(item.long_description || ""),
        prev: pager(networks[index - 1]),
        next: pager(networks[index + 1]),
      }}
    />
  );
}
