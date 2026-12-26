import { useState, useEffect, useRef } from 'react'

const Badge = () => {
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
    <>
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
    </>
  )
}

export default Badge
