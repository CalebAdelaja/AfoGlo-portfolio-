import { useState, useEffect, useRef } from "react";
import useReveal from "./components/hokks/useReveal";
import Work from "./components/Work";
import About from "./components/About";
import Services from "./components/Services";
import Marquee from "./components/Marquee";
import Contact from "./components/Contact";
import WhatsAppFloat from "./components/WhatsAppFloat";


function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? "↗" : "→"}</span>;
}

function Badge() {
  const [flipped, setFlipped] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    timer.current = window.setInterval(() => setFlipped(v => !v), 5200);
    return () => window.clearInterval(timer.current);
  }, []);

  const flip = () => {
    setFlipped(v => !v);
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => setFlipped(v => !v), 5200);
  };

  return (
    <div className="badge-wrap">
      {/* <div className="lanyard" aria-hidden="true"><span /></div> */}
      <button className={`badge ${flipped ? "is-flipped" : ""}`} onClick={flip} aria-label="Flip AfoGlo photographer ID card" aria-pressed={flipped}>
        <span className="badge-inner">
          <span className="badge-face badge-front">
            <span className="badge-photo">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85" alt="Sample editorial portrait" />
              <span className="photo-tag">AFOGLO STUDIO</span>
            </span>
            <span className="badge-info">
              <span className="badge-kicker">PHOTOGRAPHER / LAGOS</span>
              <strong>AfoGlo</strong>
              <span className="badge-role">People · Portraits · Stories</span>
              <span className="badge-bottom"><i /> AVAILABLE FOR SHOOTS <small>ID 0001</small></span>
            </span>
          </span>
          <span className="badge-face badge-back">
            <span className="badge-kicker">A LITTLE NOTE</span>
            <strong>Always looking for the light.</strong>
            <span>Portraits · Couples · Brands</span>
            <em>AfoGlo</em>
            <span className="barcode" />
            <small>FLIP BACK TO THE FRONT</small>
          </span>
        </span>
      </button>
      <span className="flip-hint">✧ Tap the card to flip</span>
    </div>
  );
}

function Header() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.55);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <nav className={`floating-nav ${visible ? "visible" : ""}`} aria-label="Main navigation">
      <a className="nav-logo" href="#top">AfoGlo<span>✳</span></a>
      <div className="nav-links">
        <a href="#work">Work</a><a href="#about">About</a>
        <a className="nav-contact" href="#contact"><i /> Contact</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <Header />
      <div className="hero-top wrap">
        <a href="#top" className="wordmark">AfoGlo<span>✳</span></a>
        <span className="availability"><i /> AVAILABLE FOR SHOOTS</span>
      </div>
      <div className="hero-main wrap">
        <div className="hero-copy">
          <p className="eyebrow reveal">LAGOS-BASED PHOTOGRAPHER</p>
          <h1><span>Life in</span><span>focus<span className="pink-dot"></span></span></h1>
          <p className="hero-description">Portraits, people, and the little things worth remembering.</p>
          <a href="#work" className="button button-light">Explore my work <span>↓</span></a>
        </div>
        <div className="hero-card"><Badge /></div>
        <span className="orbit orbit-one" aria-hidden="true" />
        <span className="orbit orbit-two" aria-hidden="true" />
      </div>
      <div className="hero-foot wrap">
        <span>PEOPLE, PLACES & LITTLE DETAILS</span>
        <a href="#work">SCROLL <b>↓</b></a>
      </div>
    </section>
  );
}

function SectionHeading({ number, label, title, description }) {
  return (
    <div className="section-heading reveal">
      <p className="eyebrow">{number} / {label}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

// function Work() {
//   const [selected, setSelected] = useState(null);
//   const track = useRef(null);
//   const [progress, setProgress] = useState(0);

//   const scroll = direction => {
//     if (track.current) track.current.scrollBy({ left: direction * 360, behavior: "smooth" });
//   };

//   const update = () => {
//     const el = track.current;
//     if (!el) return;
//     const max = el.scrollWidth - el.clientWidth;
//     setProgress(max > 0 ? el.scrollLeft / max : 0);
//   };

//   useEffect(() => {
//     const el = track.current;
//     if (!el) return;
//     el.addEventListener("scroll", update, { passive: true });
//     update();
//     return () => el.removeEventListener("scroll", update);
//   }, []);

//   useEffect(() => {
//     if (!selected) return;
//     const onKey = e => { if (e.key === "Escape") setSelected(null); };
//     window.addEventListener("keydown", onKey);
//     return () => window.removeEventListener("keydown", onKey);
//   }, [selected]);

//   return (
//     <section className="work section-pink" id="work">
//       <div className="wrap">
//         <div className="work-heading">
//           <SectionHeading number="01" label="THE PORTFOLIO" title="Selected work" description="A few stories told in photographs." />
//           <div className="gallery-controls">
//             <button onClick={() => scroll(-1)} aria-label="Scroll gallery left">←</button>
//             <button onClick={() => scroll(1)} aria-label="Scroll gallery right">→</button>
//           </div>
//         </div>
//       </div>
//       <div className="gallery-outer">
//         <div className="gallery-track" ref={track}>
//           {photos.map((photo, index) => (
//             <button className="project-card" key={photo.title} onClick={() => setSelected(photo)}>
//               <span className="project-image"><img src={photo.image} alt={photo.alt} loading="lazy" /><span className="image-open">↗</span></span>
//               <span className="project-caption"><span><strong>{photo.title}</strong><small>{photo.category}</small></span><Arrow diagonal /></span>
//             </button>
//           ))}
//         </div>
//       </div>
//       <div className="wrap progress-row"><span className="progress-line"><i style={{ transform: `scaleX(${Math.max(.12, progress)})` }} /></span><small>{String(Math.min(4, Math.floor(progress * 3) + 1)).padStart(2, "0")} / 04</small></div>
//       {selected && (
//         <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}>
//           <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image">×</button>
//           <img src={selected.image} alt={selected.alt} onClick={e => e.stopPropagation()} />
//           <p>{selected.title} <span>· {selected.category}</span></p>
//         </div>
//       )}
//     </section>
//   );
// }

// function About() {
//   return (
//     <section className="about section-purple" id="about">
//       <div className="wrap about-grid">
//         <div className="about-visual reveal">
//           <div className="about-photo"><img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85" alt="Portrait in soft natural light" loading="lazy" /></div>
//           <span className="hand-note">hello, I'm AfoGlo</span>
//           <span className="about-sticker">THROUGH<br />MY LENS ✳</span>
//         </div>
//         <div className="about-copy">
//           <SectionHeading number="02" label="BEHIND THE LENS" title="A little about me." />
//           <p className="body-copy reveal">I’m Afolabi Glory, a photographer based in Lagos and working beyond it. I’m drawn to honest expressions, beautiful light and details that are easy to miss. I make portraits and tell stories for people and brands.</p>
//           <a className="text-link" href="https://www.instagram.com/tegadesigns/" target="_blank" rel="noreferrer">Find me on Instagram <Arrow diagonal /></a>
//         </div>
//       </div>
//     </section>
//   );
// }

// function Services() {
//   return (
//     <section className="services section-pink">
//       <div className="wrap">
//         <SectionHeading number="03" label="WHAT I SHOOT" title="Made to be remembered." />
//         <div className="service-list">
//           {services.map(([icon, title, description], index) => (
//             <div className="service-row reveal" key={title}>
//               <span className="service-icon">{icon}</span><h3>{title}</h3><p>{description}</p><span className="service-number">0{index + 1}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// function Marquee() {
//   const words = ["Portraits", "Editorial", "Couples", "Brand stories", "Lagos & beyond", "Shot with feeling"];
//   return <div className="marquee"><div className="marquee-track">{[0, 1].map(copy => <div className="marquee-group" key={copy}>{words.map(word => <span key={word}>{word}<b>✳</b></span>)}</div>)}</div></div>;
// }

// function WhatsAppIcon() {
//   return (
//     <svg className="whatsapp-icon" viewBox="0 0 32 32" aria-hidden="true">
//       <path fill="currentColor" d="M16 3C8.83 3 3 8.72 3 15.75c0 2.25.62 4.45 1.79 6.36L3.2 28.8l6.83-1.78A13.1 13.1 0 0 0 16 28.5c7.17 0 13-5.72 13-12.75S23.17 3 16 3Zm0 23.3c-2.05 0-4.06-.55-5.81-1.59l-.42-.25-4.05 1.06 1.08-3.94-.27-.44A10.36 10.36 0 0 1 5.2 15.75C5.2 9.99 10.04 5.2 16 5.2s10.8 4.79 10.8 10.55S21.96 26.3 16 26.3Z"/>
//       <path fill="currentColor" d="M22.03 18.2c-.32-.16-1.9-.92-2.19-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.35-.49-2.57-1.57-.95-.83-1.59-1.86-1.77-2.18-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.7-.97-2.33-.26-.61-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.39-.29.32-1.11 1.08-1.11 2.63s1.14 3.05 1.3 3.26c.16.21 2.24 3.58 5.53 4.87.77.33 1.37.53 1.84.68.77.24 1.47.21 2.03.13.62-.09 1.9-.77 2.17-1.52.27-.74.27-1.38.19-1.52-.08-.13-.29-.21-.61-.37Z"/>
//     </svg>
//   );
// }

// function Contact() {
//   const email = "mailto:tegapeace88@gmail.com?subject=Project%20enquiry";
//   const whatsapp = "https://wa.me/2347043796510?text=Hi%20AfoGlo%2C%20I%27d%20like%20a%20quote%20for%20a%20project.";
//   return (
//     <section className="contact section-pink" id="contact">
//       <div className="wrap">
//         <SectionHeading number="04" label="LET'S CONNECT" title="Let's make something worth keeping." />
//         <div className="contact-actions reveal">
//           <a className="button button-dark" href={email}>Contact me <Arrow diagonal /></a>
//           <a className="button button-outline" href={whatsapp} target="_blank" rel="noreferrer">Get a quote <Arrow diagonal /></a>
//         </div>
//         <div className="contact-details">
//           <div><small>EMAIL</small><a href={email}>tegapeace88@gmail.com</a></div>
//           <div><small>WHATSAPP</small><a href={whatsapp} target="_blank" rel="noreferrer">0704 379 6510</a></div>
//           <div><small>SOCIAL</small><a href="https://www.instagram.com/tegadesigns/" target="_blank" rel="noreferrer">@tegadesigns</a></div>
//         </div>
//         <footer><span>© {new Date().getFullYear()} AfoGlo <i>·</i> Made with feeling.</span><a href="#top">BACK TO TOP ↑</a></footer>
//       </div>
//     </section>
//   );
// }

// function WhatsAppFloat() {
//   const [visible, setVisible] = useState(false);
//   useEffect(() => {
//     const onScroll = () => setVisible(window.scrollY > window.innerHeight * .7);
//     window.addEventListener("scroll", onScroll, { passive: true });
//     onScroll();
//     return () => window.removeEventListener("scroll", onScroll);
//   }, []);
//   return (
//     <a
//       className={`whatsapp-float ${visible ? "show" : ""}`}
//       href="https://wa.me/2347043796510?text=Hi%20AfoGlo%2C%20I%27d%20like%20a%20quote%20for%20a%20project."
//       target="_blank"
//       rel="noreferrer"
//       aria-label="Chat with AfoGlo on WhatsApp"
//     >
//       <WhatsAppIcon />
//     </a>
//   );
// }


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
