import ProgramDetail from "./ProgramDetail";
import { garmentFactory } from "../data/garmentFactory";

export default function GarmentFactory() {
  return <ProgramDetail data={garmentFactory} />;
}
