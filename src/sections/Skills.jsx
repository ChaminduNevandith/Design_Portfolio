import { skills } from '../data/portfolioData';

const groupOrder = ['design', 'frontend', 'backend', 'database', 'tools', 'other'];
const groupLabels = {
  design: 'UI/UX design',
  frontend: 'Frontend development',
  backend: 'Backend & data',
  database: 'Databases',
  tools: 'Tools & technologies',
  other: 'Ways of working',
};

const Skills = () => (
  <section id="skills" className="section skills">
    <span className="section-ghost skills-ghost" data-chapter-drift="13" aria-hidden="true">03 / TOOLKIT</span>
    <div className="container">
      <div className="skills-head">
        <div data-reveal>
          <p className="kicker kicker--light">The toolkit / 03</p>
          <h2 className="display section-heading" data-line-reveal data-heading-drift>What I use to <em>design and build.</em></h2>
        </div>
        <p className="section-copy section-copy--light" data-reveal>
          A mix of design and development tools, from Figma wireframes to React, Node.js, and databases.
        </p>
      </div>
      <span className="section-rule" data-section-rule aria-hidden="true" />

      <div className="skill-groups">
        {groupOrder.map((key, index) => (
          <article className="skill-group" key={key} data-reveal>
            <div className="skill-group-head">
              <span className="mono">0{index + 1}</span>
              <h3>{groupLabels[key]}</h3>
            </div>
            <div className="skill-list">
              {(skills[key] || []).map((skill) => <span className="skill-pill" key={skill.name}>{skill.name}</span>)}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
