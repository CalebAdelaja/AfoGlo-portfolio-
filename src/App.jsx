import useReveal from "./components/hokks/useReveal";
import Hero from "./components/Hero";
import Work from "./components/Work";
import About from "./components/About";
import Services from "./components/Services";
import Marquee from "./components/Marquee";
import Contact from "./components/Contact";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  useReveal();
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Services />
      <Marquee />
      <Contact />
      <WhatsAppFloat />
    </>
  );
}
