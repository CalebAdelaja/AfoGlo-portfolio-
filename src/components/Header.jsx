import React, { useState, useEffect } from 'react'

const Header = () => {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.55);
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
  return (
    <>
        <nav className={`floating-nav ${visible ? "visible" : ""}`} aria-label="Main navigation">
            <a className="nav-logo" href="#top">AfoGlo<span>✳</span></a>
            <div className="nav-links">
                <a href="#work">Work</a><a href="#about">About</a>
                <a className="nav-contact" href="#contact"><i /> Contact</a>
            </div>
        </nav>
    </>
  )
}

export default Header
