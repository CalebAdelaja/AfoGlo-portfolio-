import SectionHeading from './SectionHeading';
import Arrow from './Arrow';

const Contact = () => {
    const email = "mailto:tegapeace88@gmail.com?subject=Project%20enquiry";
    const whatsapp = "https://wa.me/2347043796510?text=Hi%20AfoGlo%2C%20I%27d%20like%20a%20quote%20for%20a%20project.";
  return (
    <>
        <section className="contact section-pink" id="contact">
            <div className="wrap">
                <SectionHeading number="04" label="LET'S CONNECT" title="Let's make something worth keeping." />
                <div className="contact-actions reveal">
                <a className="button button-dark" href={email}>Contact me <Arrow diagonal /></a>
                <a className="button button-outline" href={whatsapp} target="_blank" rel="noreferrer">Get a quote <Arrow diagonal /></a>
                </div>
                <div className="contact-details">
                <div><small>EMAIL</small><a href={email}>tegapeace88@gmail.com</a></div>
                <div><small>WHATSAPP</small><a href={whatsapp} target="_blank" rel="noreferrer">0704 379 6510</a></div>
                <div><small>SOCIAL</small><a href="https://www.instagram.com/tegadesigns/" target="_blank" rel="noreferrer">@tegadesigns</a></div>
                </div>
                <footer><span>© {new Date().getFullYear()} AfoGlo <i>·</i> Made with feeling.</span><a href="#top">BACK TO TOP ↑</a></footer>
            </div>
        </section>
    </>
  )
}

export default Contact
