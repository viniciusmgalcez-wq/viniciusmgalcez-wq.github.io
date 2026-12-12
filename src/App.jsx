import ProgressBar from "./components/ProgressBar.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Journey3D from "./components/Journey3D.jsx";
import Marquee from "./components/Marquee.jsx";
import { Sobre } from "./components/Sobre.jsx";
import Trajetoria from "./components/Trajetoria.jsx";
import Projetos from "./components/Projetos.jsx";
import Certs from "./components/Certs.jsx";
import Stack from "./components/Stack.jsx";
import { Contato, Footer, BackToTop, CursorGlow } from "./components/Footer.jsx";
import SpaceBackground from "./components/SpaceBackground.jsx";

export default function App() {
  return (
    <>
      <ProgressBar />
      <CursorGlow />
      <SpaceBackground />
      <Nav />
      <Hero />
      <Marquee />
      <Journey3D />
      <main>
        <Sobre />
        <Trajetoria />
        <Projetos />
        <Certs />
        <Stack />
        <Contato />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
