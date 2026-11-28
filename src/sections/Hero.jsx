import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import profileImg from '../assets/profile1.png';
import { contactInfo } from '../data/portfolioData';

const Hero = () => (
  <>
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-ghost" data-hero-ghost aria-hidden="true">CN</div>
      <div className="container hero-grid">
        <div className="hero-copy" data-hero-copy>
          <p className="kicker hero-kicker" data-hero-kicker>
            <span className="status-dot" aria-hidden="true" />
            Independent designer &amp; developer
            <span className="kicker-divider">/</span>
            Freelance · 2025 — now
          </p>

          <h1 id="hero-title" className="hero-title">
            <span className="hero-line"><span className="hero-line-inner" data-hero-word-inner>Designing screens</span></span>
            <span className="hero-line"><span className="hero-line-inner" data-hero-word-inner>and building them</span></span>
            <span className="hero-line"><span className="hero-line-inner" data-hero-word-inner>for the <em>web.</em></span></span>
          </h1>

          <p className="hero-lede" data-hero-lede>
            I’m Chamindu Nevandith, a UI/UX designer and software developer. I take projects from early sketches to working pages.
          </p>

          <div className="hero-actions" data-hero-actions>
            <a className="button button--solid" href="#projects">Explore the work <ArrowUpRight size={17} /></a>
            <a className="button button--outline" href="#contact">Start a conversation <ArrowDownRight size={17} /></a>
          </div>

          <div className="hero-meta" data-hero-lede>
            <span>Based in {contactInfo.location.split(',').slice(-2).join(',').trim()}</span>
            <span>UI/UX Design · Software Development</span>
          </div>
        </div>

        <div className="hero-media" data-hero-media>
          <div className="hero-media-frame">
            <img src={profileImg} alt="Chamindu Nevandith, UI/UX designer and software developer" />
          </div>
          <div className="hero-media-footer">
            <div className="hero-badge" data-hero-badge aria-hidden="true">
              <span>Design</span><span>Develop</span><span>Repeat</span>
            </div>
            <p className="hero-note">Currently designing, building, and learning as I go.</p>
          </div>
        </div>
      </div>

      <a className="hero-scroll" href="#about" data-hero-scroll>
        Scroll to explore <span aria-hidden="true" />
      </a>
    </section>

    <div className="marquee" aria-hidden="true">
      <div className="marquee-scroll" data-marquee>
        <div className="marquee-track">
          {Array.from({ length: 4 }, (_, index) => (
            <span className="marquee-set" key={index}>
              UI/UX design <i>✳</i> software development <i>✳</i> user research <i>✳</i> prototypes <i>✳</i> design systems <i>✳</i>
            </span>
          ))}
        </div>
      </div>
    </div>
  </>
);

export default Hero;
