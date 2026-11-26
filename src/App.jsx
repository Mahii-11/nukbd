import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import AppLayout from "./layout/AppLayout";
import Home from "./pages/Home";
import ExecutiveDirectorMessage from "./pages/ExecutiveDirectorMessage";
import NewsDetail from "./pages/NewsDetail";
import OurStory from "./pages/OurStory";
import Network from "./pages/Network";
import GetInvolvedPage from "./pages/GetInvolvedPage";
import ResearchPublications from "./pages/ResearchPublications";
import AllArticles from "./pages/AllArticles";
import AnnualReports from "./pages/AnnualReports";
import Brochures from "./pages/Brochures";
import PhotoGallery from "./pages/PhotoGallery";
import VideoGallery from "./pages/VideoGallery";
import Donate from "./pages/Donate";
import Notice from "./pages/Notice";
import Bgwpa from "./pages/Bgwpa";
import Scib from "./pages/Scib";
import NukPrograms from "./pages/NukPrograms";
import NukProgramDetail from "./pages/NukProgramDetail";
import PreviousPrograms from "./pages/PreviousPrograms";
import NukBackground from "./pages/NukBackground";
import VisionMission from "./pages/VisionMission";
import LegalStatus from "./pages/LegalStatus";
import LeadershipStructure from "./pages/LeadershipStructure";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "executive-director-message", element: <ExecutiveDirectorMessage /> },
      { path: "news/:slug", element: <NewsDetail /> },
      { path: "parent/our-story", element: <OurStory /> },
      { path: "parent/nuk-programs", element: <NukPrograms /> },
      { path: "parent/network", element: <Network /> },
      { path: "parent/get-involved", element: <GetInvolvedPage /> },
      { path: "parent/research-publications", element: <ResearchPublications /> },
      { path: "global-annual-reports", element: <AnnualReports /> },
      { path: "all-articles", element: <AllArticles /> },
      { path: "brochure", element: <Brochures /> },
      { path: "show-photo-gallery", element: <PhotoGallery /> },
      { path: "show-video-gallery", element: <VideoGallery /> },
      { path: "donate", element: <Donate /> },
      { path: "notice", element: <Notice /> },
      { path: "network/bangladesh-garment-workers-protection-alliance-bgwpa", element: <Bgwpa /> },
      { path: "network/social-compliance-initiative-bangladesh-scib", element: <Scib /> },
      { path: "nuk-programs/:slug", element: <NukProgramDetail /> },
      { path: "child/previous-programs", element: <PreviousPrograms /> },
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
