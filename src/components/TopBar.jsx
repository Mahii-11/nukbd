import { Phone, Pin, SocialLinks } from "./Icons";
import { contact } from "../data/content";

export default function TopBar() {
  return (
    <div className="bg-magenta text-white">
      <div className="mx-auto flex h-9 w-full max-w-[1200px] items-center justify-between px-4 text-[12px] font-medium xl:px-0">
        <div className="flex items-center">
          <span className="flex items-center gap-2">
            <Phone className="h-3 w-3" />
            {contact.phone}
          </span>
          <span className="ml-[62px] hidden items-center gap-2 md:flex">
            <Pin className="h-3.5 w-3.5" />
            {contact.address}
          </span>
        </div>
        <SocialLinks className="gap-[6px]" box="h-[23px] w-[23px] rounded-[5px] bg-white" icon="h-[15px] w-[15px] text-magenta" />
      </div>
    </div>
  );
}
