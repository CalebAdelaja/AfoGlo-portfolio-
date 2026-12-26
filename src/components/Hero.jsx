import { useState, useEffect } from 'react'
import Header from './Header'
import Badge from './Badge'
const Hero = () => {
  return (
    <>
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
    </>
  )
}

export default Hero
