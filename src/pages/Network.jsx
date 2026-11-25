import PageBanner from "../components/PageBanner";
import StoryCard from "../components/StoryCard";
import { network } from "../data/network";

export default function Network() {
  return (
    <>
      <PageBanner title={network.title} />
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[72px] px-4 pb-[156px] pt-[48px] xl:px-0">
        {network.cards.map((c) => (
          <StoryCard key={c.id} s={c} />
        ))}
      </div>
    </>
  );
}
