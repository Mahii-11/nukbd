import { useEffect, useState } from "react";
import { Facebook, Instagram, LinkIcon, Mail, Twitter, Youtube } from "./Icons";
import { getSocialLinks } from "../services/api";

// API-র "icon" নাম (lowercase) → SVG icon। অচেনা নাম এলে সাধারণ link icon দেখায়।
const icons = {
  facebook: Facebook,
  youtube: Youtube,
  gmail: Mail,
  instagram: Instagram,
  twitter: Twitter,
};

// Row of social links. `box` styles each square, `icon` styles the glyph.
export default function SocialLinks({ className = "", box, icon }) {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    const loadLinks = async () => {
      try {
        setLinks(await getSocialLinks());
      } catch (error) {
        console.error("Error loading Social Links", error);
      }
    };

    loadLinks();
  }, []);

  return (
    <div className={`flex ${className}`}>
      {links.map((s) => {
        const Icon = icons[s.icon?.trim().toLowerCase()] || LinkIcon;
        // mailto: link নতুন tab-এ খুললে ফাঁকা tab থেকে যায়
        const external = !s.link.startsWith("mailto:");
        return (
          <a
            key={s.id}
            href={s.link}
            aria-label={s.icon}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={`flex items-center justify-center ${box}`}
          >
            <Icon className={icon} />
          </a>
        );
      })}
    </div>
  );
}
