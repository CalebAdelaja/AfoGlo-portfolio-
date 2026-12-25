import React from 'react'
import SectionHeading from './SectionHeading';
import Arrow from './Arrow';
const About = () => {
  return (
    <>
        <section className="about section-purple" id="about">
        <div className="wrap about-grid">
            <div className="about-visual reveal">
            <div className="about-photo"><img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85" alt="Portrait in soft natural light" loading="lazy" /></div>
            <span className="hand-note">hello, I'm AfoGlo</span>
            <span className="about-sticker">THROUGH<br />MY LENS ✳</span>
            </div>
            <div className="about-copy">
            <SectionHeading number="02" label="BEHIND THE LENS" title="A little about me." />
            <p className="body-copy reveal">I’m Afolabi Glory, a photographer based in Lagos and working beyond it. I’m drawn to honest expressions, beautiful light and details that are easy to miss. I make portraits and tell stories for people and brands.</p>
            <a className="text-link" href="https://www.instagram.com/tegadesigns/" target="_blank" rel="noreferrer">Find me on Instagram <Arrow diagonal /></a>
            </div>
        </div>
        </section>
    </>
  )
}

export default About
