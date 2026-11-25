import PageBanner from "../components/PageBanner";
import StoryCard from "../components/StoryCard";
import { ourStory } from "../data/content";

export default function OurStory() {
  return (
    <>
      <PageBanner title="Our Story" />
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[72px] px-4 pb-[156px] pt-[48px] xl:px-0">
        {ourStory.map((s) => (
          <StoryCard key={s.id} s={s} />
        ))}
      </div>
    </>
  );
}
