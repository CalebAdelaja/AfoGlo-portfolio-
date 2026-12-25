import {useState, useEffect, useRef} from 'react'
import photos from './images/photo'
import SectionHeading from './SectionHeading';
import Arrow from './Arrow';
const Work = () => {
    const [selected, setSelected] = useState(null);
    const track = useRef(null);
    const [progress, setProgress] = useState(0);

    const scroll = direction => {
        if (track.current) track.current.scrollBy({ left: direction * 360, behavior: "smooth" });
    };

    const update = () => {
        const el = track.current;
        if (!el) return;
        const max = el.scrollWidth - el.clientWidth;
        setProgress(max > 0 ? el.scrollLeft / max : 0);
    };

    useEffect(() => {
        const el = track.current;
        if (!el) return;
        el.addEventListener("scroll", update, { passive: true });
        update();
        return () => el.removeEventListener("scroll", update);
    }, []);

    useEffect(() => {
        if (!selected) return;
        const onKey = e => { if (e.key === "Escape") setSelected(null); };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [selected]);
  return (
    <div>
        <section className="work section-pink" id="work">
            <div className="wrap">
                <div className="work-heading">
                <SectionHeading number="01" label="THE PORTFOLIO" title="Selected work" description="A few stories told in photographs." />
                <div className="gallery-controls">
                    <button onClick={() => scroll(-1)} aria-label="Scroll gallery left">←</button>
                    <button onClick={() => scroll(1)} aria-label="Scroll gallery right">→</button>
                </div>
                </div>
            </div>
            <div className="gallery-outer">
                <div className="gallery-track" ref={track}>
                {photos.map((photo, index) => (
                    <button className="project-card" key={photo.title} onClick={() => setSelected(photo)}>
                    <span className="project-image"><img src={photo.image} alt={photo.alt} loading="lazy" /><span className="image-open">↗</span></span>
                    <span className="project-caption"><span><strong>{photo.title}</strong><small>{photo.category}</small></span><Arrow diagonal /></span>
                    </button>
                ))}
                </div>
            </div>
            <div className="wrap progress-row"><span className="progress-line"><i style={{ transform: `scaleX(${Math.max(.12, progress)})` }} /></span><small>{String(Math.min(4, Math.floor(progress * 3) + 1)).padStart(2, "0")} / 04</small></div>
            {selected && (
                <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}>
                <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close image">×</button>
                <img src={selected.image} alt={selected.alt} onClick={e => e.stopPropagation()} />
                <p>{selected.title} <span>· {selected.category}</span></p>
                </div>
            )}
        </section>
    </div>
  )
}

export default Work
