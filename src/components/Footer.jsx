import { useEffect, useState } from "react";
import Logo from "./Logo";
import { ChevronUp } from "./Icons";
import SocialLinks from "./SocialLinks";
import { Link } from "react-router";
import { footer, buttonLinks, hospitalHeadings } from "../data/content";
import { getHospitals } from "../services/api";
import useSettings from "../services/useSettings";

const bodyText = "text-[13px] leading-[23px] text-[#8d8d8d]";

// শুধু ঠিকানা থাকলে comma ধরে আলাদা লাইনে, নাহলে Address / Mobile / Email
const hospitalLines = ({ name, phone, email }) => {
  if (!phone && !email) return name.split(/(?<=,) /);
  return [name && `Address: ${name}`, phone && `Mobile: ${phone}`, email && `Email: ${email}`].filter(Boolean);
};

function ColumnSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-[27px] w-4/5 rounded bg-gray-300" />
      <div className="mt-[14px] space-y-[10px]">
        <div className="h-[13px] w-4/5 rounded bg-gray-300" />
        <div className="h-[13px] w-3/5 rounded bg-gray-300" />
        <div className="h-[13px] w-2/3 rounded bg-gray-300" />
      </div>
    </div>
  );
}

function Column({ heading, width, lines }) {
  return (
    <div>
      <h4
        className="inline-block max-w-full border-b border-[#d33a9a] pb-[2px] text-[19px] font-bold leading-[27px] text-magenta"
        style={{ minWidth: width }}
      >
        {heading}
      </h4>
      <div className="mt-[10px] xl:pr-[24px]">
        {lines ? (
          lines.map((l) => (
            <p key={l} className={bodyText}>
              {buttonLinks[l] ? <Link to={buttonLinks[l]}>{l}</Link> : l}
            </p>
          ))
        ) : (
          <SocialLinks
            className="mt-[6px] gap-[18px]"
            box="h-[27px] w-[27px] rounded-[6px] bg-plum"
            icon="h-[15px] w-[15px] text-white"
          />
        )}
      </div>
    </div>
  );
}

export default function Footer() {
  const [showTop, setShowTop] = useState(false);
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const settings = useSettings();
  const phone = settings?.contact_number || settings?.contact_phone;
  const contactLines = [phone && `Mobile: ${phone}`, settings?.email && `Email: ${settings.email}`].filter(Boolean);

  useEffect(() => {
    const loadHospitals = async () => {
      try {
        setHospitals(await getHospitals());
      } catch (error) {
        console.error("Error loading Hospitals", error);
      } finally {
        setLoading(false);
      }
    };

    loadHospitals();
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <footer>
      <div className="bg-[#f1f1f1] pb-[50px] pt-[76px]">
        <div className="mx-auto w-full max-w-[1200px] px-4 xl:px-0">
          <div className="flex items-center">
            <Logo field="footer_logo" width={240} />
            <span className="ml-[74px] mt-[22px] hidden h-px flex-1 bg-[#d0359a] lg:block" />
          </div>

          <div className="mt-[44px] grid gap-x-[0px] gap-y-[56px] sm:grid-cols-2 xl:grid-cols-[200px_296px_330px_1fr] xl:pl-[55px]">
            {loading
              ? Object.keys(hospitalHeadings).map((id) => <ColumnSkeleton key={id} />)
              : hospitals.map((h) => {
                  const [heading, width] = hospitalHeadings[h.id] || ["Hospital", 256];
                  return <Column key={h.id} heading={heading} width={width} lines={hospitalLines(h)} />;
                })}
            {settings === undefined ? <ColumnSkeleton /> : <Column heading="Contact" width={141} lines={contactLines} />}
            {footer.columns.map(([heading, width, lines]) => (
              <Column key={heading} heading={heading} width={width} lines={lines} />
            ))}
          </div>
        </div>
      </div>

      <div className="bg-pink-bar py-[13px] text-center text-[11px] leading-[14px] text-white">{footer.copyright}</div>

      <button
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-10 right-7 z-40 flex h-[39px] w-[39px] items-center justify-center rounded-[4px] bg-[#ffc2e0] text-white transition-opacity ${
          showTop ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ChevronUp className="h-5 w-5" />
      </button>
    </footer>
  );
}
