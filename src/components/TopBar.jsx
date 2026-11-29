import { Phone, Pin } from "./Icons";
import SocialLinks from "./SocialLinks";
import useSettings from "../services/useSettings";

export default function TopBar() {
  const settings = useSettings();
  const phone = settings?.contact_number || settings?.contact_phone;

  return (
    <div className="bg-magenta text-white">
      <div className="mx-auto flex h-9 w-full max-w-[1200px] items-center justify-between px-4 text-[12px] font-medium xl:px-0">
        <div className="flex items-center">
          {phone && (
            <span className="mr-[62px] flex items-center gap-2">
              <Phone className="h-3 w-3" />
              {phone}
            </span>
          )}
          {settings?.address && (
            <span className="hidden items-center gap-2 md:flex">
              <Pin className="h-3.5 w-3.5" />
              {settings.address}
            </span>
          )}
        </div>
        <SocialLinks className="gap-[6px]" box="h-[23px] w-[23px] rounded-[5px] bg-white" icon="h-[15px] w-[15px] text-magenta" />
      </div>
    </div>
  );
}
