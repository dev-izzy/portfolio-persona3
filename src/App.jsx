import { useEffect, useState } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { STREAMS } from "./data/streams";
import { preloadImpact } from "./data/impacts";
import { PausaFundo } from "../js/background-video";
import { useClickSound } from "./hooks/useClickSound";
import BgVideo from "./components/BgVideo";
import P3Menu from "./components/P3Menu";
import PageTransition from "./components/PageTransition";
import MusicPlayer from "./components/MusicPlayer";
import AboutMe from "./pages/AboutMe";
import ResumePage from "./pages/ResumePage";
import GitHubPage from "./pages/GitHubPage";
import Socials from "./components/Socials";
import SideProjPage from "./pages/SideProjPage";

function MenuScreen() {
  const navigate = useNavigate();
  useEffect(() => preloadImpact("about"), []);

  return (
    <div id="menu-screen">
      <BgVideo src={STREAMS.menu} intro={STREAMS.intro} />
      <P3Menu onNavigate={(page) => navigate("/" + page)} onPrefetch={preloadImpact} />
    </div>
  );
}

export default function App() {
  const { pathname } = useLocation();
  const [pausado, setPausado] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
  useClickSound();

  return (
    <>
      <main data-pagina={pathname.slice(1) || "menu"}>
        <PausaFundo.Provider value={pausado}>
          <PageTransition key={pathname} variant={pathname.slice(1)}>
            <Routes>
              <Route path="/about" element={<AboutMe />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="/github" element={<GitHubPage />} />
              <Route path="/socials" element={<Socials />} />
              <Route path="/sideproj" element={<SideProjPage />} />
              <Route path="*" element={<MenuScreen />} />
            </Routes>
          </PageTransition>
        </PausaFundo.Provider>
      </main>
      <div className="p3-atlus-credit">Persona 3 Reload © ATLUS / SEGA</div>
      <MusicPlayer pausado={pausado} alternarFundo={() => setPausado(!pausado)} />
    </>
  );
}
