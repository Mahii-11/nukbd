import StoryDetail from "../components/StoryDetail";
import { legalStatus as d } from "../data/legalStatus";

export default function LegalStatus() {
  return <StoryDetail title={d.title} icon="doc" blocks={d.blocks} related={d.related} />;
}
