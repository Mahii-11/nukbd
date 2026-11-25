import StoryDetail from "../components/StoryDetail";
import { visionMission as d } from "../data/visionMission";

export default function VisionMission() {
  return <StoryDetail title={d.title} icon="target" blocks={d.blocks} related={d.related} />;
}
