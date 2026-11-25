import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AppLayout from "./layout/AppLayout";
import Home from "./pages/Home";
import OurStory from "./pages/OurStory";
import Network from "./pages/Network";
import GetInvolvedPage from "./pages/GetInvolvedPage";
import ResearchPublications from "./pages/ResearchPublications";
import AllArticles from "./pages/AllArticles";
import Brochures from "./pages/Brochures";
import PhotoGallery from "./pages/PhotoGallery";
import VideoGallery from "./pages/VideoGallery";
import Donate from "./pages/Donate";
import Notice from "./pages/Notice";
import Bgwpa from "./pages/Bgwpa";
import Scib from "./pages/Scib";
import NukPrograms from "./pages/NukPrograms";
import EgarosindurHospital from "./pages/EgarosindurHospital";
import KishoreganjEyeHospital from "./pages/KishoreganjEyeHospital";
import NukEyeHospital from "./pages/NukEyeHospital";
import WomensCancerProgram from "./pages/WomensCancerProgram";
import Rweep from "./pages/Rweep";
import PreviousPrograms from "./pages/PreviousPrograms";
import GarmentFactory from "./pages/GarmentFactory";
import SocialJustice from "./pages/SocialJustice";
import Arsp from "./pages/Arsp";
import SportsActivities from "./pages/SportsActivities";
import KarateTraining from "./pages/KarateTraining";
import Bicycles from "./pages/Bicycles";
import NukBackground from "./pages/NukBackground";
import VisionMission from "./pages/VisionMission";
import LegalStatus from "./pages/LegalStatus";
import LeadershipStructure from "./pages/LeadershipStructure";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "parent/our-story", element: <OurStory /> },
      { path: "parent/nuk-programs", element: <NukPrograms /> },
      { path: "parent/network", element: <Network /> },
      { path: "parent/get-involved", element: <GetInvolvedPage /> },
      { path: "parent/research-publications", element: <ResearchPublications /> },
      { path: "all-articles", element: <AllArticles /> },
      { path: "brochure", element: <Brochures /> },
      { path: "show-photo-gallery", element: <PhotoGallery /> },
      { path: "show-video-gallery", element: <VideoGallery /> },
      { path: "donate", element: <Donate /> },
      { path: "notice", element: <Notice /> },
      { path: "network/bangladesh-garment-workers-protection-alliance-bgwpa", element: <Bgwpa /> },
      { path: "network/social-compliance-initiative-bangladesh-scib", element: <Scib /> },
      { path: "nuk-programs/egarosindur-community-hospital", element: <EgarosindurHospital /> },
      { path: "nuk-programs/kishoreganj-eye-hospital-keh", element: <KishoreganjEyeHospital /> },
      { path: "nuk-programs/nari-uddug-kendra-eye-hospital", element: <NukEyeHospital /> },
      { path: "nuk-programs/womens-cancer-control-program", element: <WomensCancerProgram /> },
      { path: "nuk-programs/rural-womens-economic-empowerment-program", element: <Rweep /> },
      { path: "child/previous-programs", element: <PreviousPrograms /> },
      { path: "nuk-programs/garment-factory-and-workers-support-program", element: <GarmentFactory /> },
      { path: "nuk-programs/social-justice-counselling-and-legal-aid-program", element: <SocialJustice /> },
      { path: "nuk-programs/adolescent-right-support-programme-arsp", element: <Arsp /> },
      { path: "nuk-programs/sports-and-physical-activities-for-womens-empowerment", element: <SportsActivities /> },
      { path: "nuk-programs/self-defense-karate-training-for-girls-and-young-women", element: <KarateTraining /> },
      { path: "nuk-programs/bicycles-for-girls-empowerment", element: <Bicycles /> },
      { path: "story/nuk-background", element: <NukBackground /> },
      { path: "story/vision-mission", element: <VisionMission /> },
      { path: "story/legal-status", element: <LegalStatus /> },
      { path: "story/leadership-structure", element: <LeadershipStructure /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
