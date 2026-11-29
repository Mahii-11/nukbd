import { useEffect, useState } from "react";
import PageBanner from "../components/PageBanner";
import StoryCard from "../components/StoryCard";
import NetworkSkeleton from "../loader/NetworkSkeleton";
import { getNetworks } from "../services/api";
import { snippet } from "../utils/text";

// API-তে badge icon নেই, তাই id অনুযায়ী; নতুন network হলে সাধারণ "org" icon
const icons = { 2: "bgwpa", 3: "scib" };

// API item → StoryCard-এর shape; badge পর্যায়ক্রমে বামে/ডানে বসে
const toCard = (n, i) => {
  // short_description কখনো শুধু "Background:" এর মতো heading থাকে, তখন long_description থেকে নেওয়া হয়
  const short = n.short_description?.trim();
  return {
    id: n.slug,
    title: snippet(n.title, 36),
    text: snippet(short && !short.endsWith(":") ? short : n.long_description, 135),
    to: `/network/${n.slug}`,
    side: i % 2 ? "right" : "left",
    icon: icons[n.id] || "org",
    minHeight: 212,
    badgeTop: -33,
  };
};

export default function Network() {
  const [networks, setNetworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const loadNetworks = async () => {
      try {
        setNetworks(await getNetworks());
      } catch (error) {
        console.error("Error loading Networks", error);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    };

    loadNetworks();
  }, []);

  return (
    <>
      <PageBanner title="Network" />
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[72px] px-4 pb-[156px] pt-[48px] xl:px-0">
        {loading ? (
          <NetworkSkeleton />
        ) : networks.length === 0 ? (
          <p className="text-center text-[14px] text-[#666]">
            {failed ? "Could not load the networks. Please try again later." : "No networks available yet."}
          </p>
        ) : (
          networks.map((n, i) => <StoryCard key={n.id} s={toCard(n, i)} />)
        )}
      </div>
    </>
  );
}
