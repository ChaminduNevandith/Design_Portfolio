import { ArrowDownRight, Lightbulb, Palette, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import CVFile from '../assets/Chamindu_Nevandith_CV.pdf';

const features = [
  ['01', Palette, 'Design tools', 'Figma, Canva, Auto Layout, wireframes, prototypes, and reusable components.'],
  ['02', Zap, 'Clean interfaces', 'Visually appealing layouts with a focus on clarity, consistency, and usability.'],
  ['03', Lightbulb, 'Creative problem solving', 'Turning ideas and user problems into practical and effective design solutions.'],
];

const About = () => (
  <section id="about" className="site-section about">
    <div className="section-wrap">
      <div className="about-grid">
        <div><div className="about-index">01</div><p className="eyebrow">A little about me</p></div>
        <motion.div className="about-copy" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}>
          <h2 className="section-heading">Curious by nature, intentional by design.</h2>
          <p className="section-copy">I’m a passionate UI/UX Designer who enjoys creating clean, simple, and user-friendly digital experiences. I focus on understanding user needs and turning ideas into intuitive designs that are both visually appealing and easy to use.</p>
          <p className="section-copy">I have experience designing responsive web and mobile interfaces, creating wireframes, prototypes, and user flows using tools like Figma. I always try to keep my designs practical, consistent, and focused on making the overall user experience better.</p>
          <a className="button-primary" href={CVFile} download="Chamindu_Nevandith_CV.pdf">Download resume <ArrowDownRight size={17} /></a>
        </motion.div>
      </div>
      <div className="about-features">
        {features.map(([number, Icon, title, description]) => <motion.div className="feature" key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: Number(number) * .1 }}>
          <span className="feature-number">{number}</span><Icon size={20} color="var(--navy)" style={{ float: 'right' }} /><h3>{title}</h3><p>{description}</p>
        </motion.div>)}
      </div>
    </div>
  </section>
);

export default About;
