import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile1.png';

const splitWord = (word) => [...word].map((letter, index) => <span className="hero-char" key={`${letter}-${index}`}>{letter}</span>);

const Hero = () => (
  <>
    <section id="home" className="site-section hero">
      <div className="orb" style={{ width: 260, height: 260, right: '-5%', top: '14%', background: 'rgba(214,230,242,.85)' }} />
      <div className="grain" />
      <div className="section-wrap hero-grid">
        <motion.div className="hero-copy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }}>
          <div className="hero-kicker">Independent designer & developer</div>
          <h1 className="hero-title"><span className="hero-word">{splitWord('Ideas')}</span><span className="hero-word">{splitWord('into impact.')}</span></h1>
          <p className="hero-lede">I’m Chamindu Nevandith - a UI/UX designer who enjoys creating clean, simple, and useful digital experiences that live on the internet.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
            <a className="button-ghost" href="#contact">Start a conversation <ArrowDownRight size={17} /></a>
          </div>
        </motion.div>
        <motion.div className="hero-art" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .25 }}>
          <div className="hero-image-wrap"><img src={profileImg} alt="Chamindu Nevandith" /></div>
          <div className="hero-image-label">DESIGN<br />DEVELOP<br />REPEAT</div>
          <p className="hero-note">Currently shaping thoughtful interfaces and learning something new every day.</p>
        </motion.div>
      </div>
      <a className="hero-scroll" href="#about">Scroll to discover</a>
    </section>
    <div className="marquee" aria-hidden="true"><div className="marquee-track"><span>UI/UX design</span>✦<span>software development</span>✦<span>human-centred thinking</span>✦<span>UI/UX design</span>✦<span>software development</span>✦<span>human-centred thinking</span>✦</div></div>
  </>
);

export default Hero;
