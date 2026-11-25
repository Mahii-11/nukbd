import StoryDetail from "../components/StoryDetail";
import { nukBackground as d } from "../data/nukBackground";

const blocks = [{ label: d.lead, mt: 4 }, ...d.paragraphs.map((text, i) => ({ text, mt: i ? 38 : 0 }))];

export default function NukBackground() {
  return <StoryDetail title={d.title} icon="logo" blocks={blocks} related={d.related} />;
}
