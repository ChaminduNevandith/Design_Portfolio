import { ArrowDownRight, Lightbulb, Palette, Zap } from 'lucide-react';
import CVFile from '../assets/Chamindu_Nevandith_CV.pdf';

const features = [
  ['01', Palette, 'Design tools', 'Figma, Canva, Auto Layout, wireframes, prototypes, and reusable components.'],
  ['02', Zap, 'Clean interfaces', 'Layouts built around clear content, consistent patterns, and easy navigation.'],
  ['03', Lightbulb, 'Problem solving', 'Turning user problems into clear layouts and working screens.'],
];

const About = () => (
  <section id="about" className="section about">
    <span className="section-ghost about-ghost" data-chapter-drift="12" aria-hidden="true">01 / ABOUT</span>
    <div className="container">
      <div className="about-grid">
        <div className="about-aside" data-reveal>
          <span className="section-index" aria-hidden="true">01</span>
          <p className="kicker">A little about me</p>
        </div>

        <div className="about-copy">
          <h2 className="display section-heading" data-line-reveal data-heading-drift>
            From wireframes to <em>working pages.</em>
          </h2>
          <div className="about-body" data-stagger>
            <p>I’m a UI/UX designer. I start with what people need, then work through wireframes and prototypes until the layout is easy to follow.</p>
            <p>I’ve designed responsive web and mobile interfaces with user flows and components in Figma. I keep patterns consistent so each screen has a clear job.</p>
            <p>I also build responsive web apps with React, JavaScript/TypeScript, Node.js, and REST APIs, so I can take a design through to implementation.</p>
            <a className="button button--solid" href={CVFile} download="Chamindu_Nevandith_CV.pdf">Download resume <ArrowDownRight size={17} /></a>
          </div>
        </div>
      </div>

      <span className="section-rule" data-section-rule aria-hidden="true" />

      <div className="about-features" data-stagger>
        {features.map(([number, Icon, title, description]) => (
          <article className="feature" key={title}>
            <div className="feature-top">
              <span className="mono feature-number">{number}</span>
              <Icon size={20} aria-hidden="true" />
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default About;
