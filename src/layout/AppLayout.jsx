import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import TopBar from "../components/TopBar";
import Header from "../components/Header";
import GetInvolved from "../components/GetInvolved";
import Footer from "../components/Footer";

export default function AppLayout() {
  const { pathname, hash } = useLocation();

  // Scroll to the #section on in-page links, otherwise to the top on route change.
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Outlet />
      </main>
      <GetInvolved />
      <Footer />
    </>
  );
}
