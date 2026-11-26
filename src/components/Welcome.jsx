import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getDirectorMessage, getWelcomeStory } from "../services/api";
import WelcomeStorySkeleton from "../loader/WelcomeStorySkeleton";
import DirectorCardSkeleton from "../loader/DirectorCardSkeleton";
import { handleImgError } from "../utils/imageFallback";

const readMore =
  "flex h-[24px] w-[116px] items-center justify-center rounded-full text-[10px] font-bold uppercase";

export default function Welcome() {
  const [director, setDirector] = useState(null);
  const [story, setStory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStory = async () => {
      try {
        setLoading(true);
        const [storyData, directorData] = await Promise.all([getWelcomeStory(), getDirectorMessage()]);
        setStory(storyData);
        setDirector(directorData);
      } catch (error) {
        console.error("Error loading Welcome Story data", error);
      } finally {
        setLoading(false);
      }
    };

    loadStory();
  }, []);

  return (
    <section className="bg-[#f8f9fb] py-12 lg:py-[81px]">
      <div className="mx-auto grid w-full max-w-[1200px] gap-6 px-4 lg:grid-cols-[385px_1fr] lg:gap-[23px] xl:px-0">
        {/* Executive Director message */}
        {loading ? (
          <DirectorCardSkeleton />
        ) : (
          director && (
            <article className="flex min-h-[754px] flex-col rounded-[16px] bg-[#7c1f5b] p-[11px] text-white">
              <div className="rounded-[10px] bg-white p-1">
                <img
                  src={director.image}
                  onError={handleImgError}
                  alt={director.name}
                  className="h-[424px] w-full rounded-[7px] object-cover object-top"
                />
              </div>
              <div className="px-[25px] pt-[50px]">
                <h3 className="text-[21px] font-bold leading-[28px]">{director.title}</h3>
                <p className="mt-[18px] line-clamp-6 text-justify text-[13.5px] leading-[24px] text-[#b4739f]">
                  {director.short_description || director.quote}
                </p>
                <Link to="/executive-director-message" className={`${readMore} mt-[18px] bg-white text-[#7c1f5b]`}>
                  Read more
                </Link>
              </div>
            </article>
          )
        )}

        {/* Our Story */}
        {loading ? (
          <WelcomeStorySkeleton />
        ) : (
          story && (
            <article className="flex min-h-[754px] flex-col rounded-[16px] bg-[#ead0e0] p-[11px]">
              <div className="grid h-[424px] grid-cols-2 grid-rows-2 gap-[14px] rounded-[10px] bg-gradient-to-br from-[#ffd6e8] to-[#ffc0dc] p-[19px]">
                <div className="col-span-1 row-span-1 bg-white p-[3px]">
                  <img src={story.first_image} onError={handleImgError} alt={story.title} className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-col items-center justify-center text-center">
                  <span className="font-bold text-[#c9188c]" style={{ fontSize: 13 }}>
                    {story.tagline}
                  </span>
                  <span className="mt-2 text-[26px] font-bold leading-[30px] tracking-wide text-[#e0165f]">{story.name}</span>
                  <span className="mt-2 text-[11px] text-[#7c1f5b]">{story.address}</span>
                </div>
                <div className="bg-white p-[3px]">
                  <img src={story.second_image} onError={handleImgError} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="bg-white p-[3px]">
                  <img src={story.third_image} onError={handleImgError} alt="" className="h-full w-full object-cover" />
                </div>
              </div>
              <div className="px-[25px] pt-[41px]">
                <h3 className="text-[24px] font-bold leading-[30px] text-[#8b0f6a]">{story.title}</h3>
                <p className="mt-[16px] text-justify text-[14px] leading-[26px] text-[#777]">{story.description}</p>
                <a href="#" className={`${readMore} mt-[20px] bg-plum text-white`}>
                  Read more
                </a>
              </div>
            </article>
          )
        )}
      </div>
    </section>
  );
}
