import { useEffect, useState } from "react";
import { getSettings } from "./api";

// site setting (logo, ফোন, ইমেইল, ঠিকানা)। load হওয়ার সময় undefined, না পেলে null।
// একাধিক component ব্যবহার করলেও request একবারই যায় (api.js-এর cache)।
export default function useSettings() {
  const [settings, setSettings] = useState();

  useEffect(() => {
    const loadSettings = async () => {
      try {
        setSettings(await getSettings());
      } catch (error) {
        console.error("Error loading Settings", error);
        setSettings(null);
      }
    };

    loadSettings();
  }, []);

  return settings;
}
