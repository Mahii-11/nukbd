import { useEffect, useState } from "react";
import DOMPurify from "dompurify";
import { Link, useParams } from "react-router";
import PageBanner from "../components/PageBanner";
import NewsDetailSkeleton from "../loader/NewsDetailSkeleton";
import { getNukProgram } from "../services/api";
import ProgramDetail from "./ProgramDetail";
import { arsp } from "../data/arsp";
import { bicycles } from "../data/bicycles";
import { egarosindurHospital } from "../data/egarosindurHospital";
import { garmentFactory } from "../data/garmentFactory";
import { karateTraining } from "../data/karateTraining";
import { kishoreganjEyeHospital } from "../data/kishoreganjEyeHospital";
import { nukEyeHospital } from "../data/nukEyeHospital";
import { rweep } from "../data/rweep";
import { socialJustice } from "../data/socialJustice";
import { sportsActivities } from "../data/sportsActivities";
import { womensCancerProgram } from "../data/womensCancerProgram";

// API-তে এখনো যেসব program যোগ হয়নি, সেগুলোর জন্য আগের static content (slug → data)।
// সব program admin panel-এ উঠে গেলে এই map ও data ফাইলগুলো মুছে ফেলা যাবে।
const STATIC_PROGRAMS = {
  "kishoreganj-eye-hospital-keh": kishoreganjEyeHospital,
  "egarosindur-community-hospital": egarosindurHospital,
  "nari-uddug-kendra-eye-hospital": nukEyeHospital,
  "womens-cancer-control-program": womensCancerProgram,
  "rural-womens-economic-empowerment-program": rweep,
  "garment-factory-and-workers-support-program": garmentFactory,
  "social-justice-counselling-and-legal-aid-program": socialJustice,
  "adolescent-right-support-programme-arsp": arsp,
  "sports-and-physical-activities-for-womens-empowerment": sportsActivities,
  "self-defense-karate-training-for-girls-and-young-women": karateTraining,
  "bicycles-for-girls-empowerment": bicycles,
};

// menu-র slug → backend-এ ভুলভাবে ছোট হয়ে যাওয়া slug।
// backend-এ slug ঠিক করা হলে এই entry মুছে ফেলা যাবে।
const BACKEND_SLUGS = {
  "rural-womens-economic-empowerment-program": "rural-womens-economic-empowerment-pro",
};

// URL-এ যে slug-ই থাকুক, menu-র আসল slug বের করে
const toMenuSlug = (slug) => Object.keys(BACKEND_SLUGS).find((key) => BACKEND_SLUGS[key] === slug) ?? slug;

// আগে আসল slug, না পেলে backend-এর slug দিয়ে চেষ্টা
const fetchProgram = async (slug) => {
  try {
    return await getNukProgram(slug);
  } catch (error) {
    if (!BACKEND_SLUGS[slug]) throw error;
    return getNukProgram(BACKEND_SLUGS[slug]);
  }
};

// API response → ProgramDetail-এর data shape
const toDetail = (program, fallback) => ({
  title: program.title,
  sub: program.sub_title,
  image: program.big_image || program.thumb_image,
  aspect: "auto",
  html: DOMPurify.sanitize(program.long_description || ""),
  // API prev/next পাঠায় না, তাই menu-র ক্রম অনুযায়ী আগের link-গুলোই থাকছে
  prev: fallback?.prev,
  next: fallback?.next,
});

export default function NukProgramDetail() {
  const { slug } = useParams();
  const [result, setResult] = useState({ slug: null, data: null });

  useEffect(() => {
    let active = true; // দ্রুত অন্য page-এ গেলে পুরনো response বাদ যাবে
    const menuSlug = toMenuSlug(slug);
    const fallback = STATIC_PROGRAMS[menuSlug];

    const loadProgram = async () => {
      let data = fallback ?? null;
      try {
        const program = await fetchProgram(menuSlug);
        if (program) data = toDetail(program, fallback);
      } catch (error) {
        console.error("Error loading NUK Program", error);
      }
      if (active) setResult({ slug, data });
    };

    loadProgram();
    return () => {
      active = false;
    };
  }, [slug]);

  if (result.slug !== slug) {
    return (
      <>
        <PageBanner title="NUK Programs" />
        <NewsDetailSkeleton />
      </>
    );
  }

  if (!result.data) {
    return (
      <>
        <PageBanner title="NUK Programs" />
        <div className="mx-auto max-w-[950px] px-4 py-[80px] text-center text-[#666]">
          <p>Program not found.</p>
          <Link to="/parent/nuk-programs" className="mt-4 inline-block text-magenta">
            ← Back to NUK Programs
          </Link>
        </div>
      </>
    );
  }

  return <ProgramDetail data={result.data} />;
}
