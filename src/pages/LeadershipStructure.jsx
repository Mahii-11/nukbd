import StoryDetail from "../components/StoryDetail";
import { leadershipStructure as d } from "../data/leadershipStructure";

export default function LeadershipStructure() {
  return <StoryDetail title={d.title} icon="org" blocks={d.blocks} related={d.related} />;
}
