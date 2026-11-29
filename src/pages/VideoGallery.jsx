import { useEffect, useState } from "react";
import PageBanner from "../components/PageBanner";
import VideoGallerySkeleton from "../loader/VideoGallerySkeleton";
import { getVideos } from "../services/api";

const TITLE = "Video Gallery";
const frame = "aspect-video w-full overflow-hidden rounded-[8px] bg-black";

// watch?v=, youtu.be/, shorts/, embed/, live/ — যেকোনো YouTube link থেকে video id; অন্য link হলে null
const youtubeId = (url) =>
  url?.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/)?.[1] ?? null;

function Player({ video }) {
  const id = youtubeId(video.video_link);

  if (!id) {
    return (
      <a href={video.video_link} target="_blank" rel="noopener noreferrer" className={`${frame} flex items-center justify-center text-[14px] text-white underline`}>
        Open video
      </a>
    );
  }

  return (
    <div className={frame}>
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={video.title}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="h-full w-full border-0"
      />
    </div>
  );
}

export default function VideoGallery() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const loadVideos = async () => {
      try {
        setVideos(await getVideos());
      } catch (error) {
        console.error("Error loading Videos", error);
        setFailed(true);
      } finally {
        setLoading(false);
      }
    };

    loadVideos();
  }, []);

  return (
    <>
      <PageBanner title="Research & Publications" crumb={TITLE} />

      <div className="mx-auto w-full max-w-[1200px] px-4 pb-[76px] pt-[41px] xl:px-0">
        <h2 className="text-[26px] font-bold leading-[34px] text-[#990066]">{TITLE}</h2>

        {!loading && videos.length === 0 ? (
          <p className="mt-[28px] text-[14px] text-[#666]">
            {failed ? "Could not load the videos. Please try again later." : "No videos available yet."}
          </p>
        ) : (
          <div className="mt-[28px] grid gap-x-[22px] gap-y-[26px] md:grid-cols-2">
            {loading ? (
              <VideoGallerySkeleton />
            ) : (
              videos.map((v) => (
                <figure key={v.id} className="min-w-0">
                  <Player video={v} />
                  <figcaption className="mx-auto mt-[22px] max-w-[500px] text-center text-[13px] leading-[24px] text-[#666]">{v.title}</figcaption>
                </figure>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
}
