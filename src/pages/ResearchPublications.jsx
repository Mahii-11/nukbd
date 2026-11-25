import PageBanner from "../components/PageBanner";
import ImageCard from "../components/ImageCard";
import { researchPublications as d } from "../data/researchPublications";

export default function ResearchPublications() {
  return (
    <>
      <PageBanner title={d.title} />
      <div className="mx-auto w-full max-w-[1200px] px-4 pb-[179px] pt-[47px] xl:px-0">
        <div className="grid gap-x-[144px] gap-y-[93px] sm:grid-cols-2">
          {d.cards.map((c) => (
            <ImageCard key={c.label} c={c} />
          ))}
        </div>
      </div>
    </>
  );
}
