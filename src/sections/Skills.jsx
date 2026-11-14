import { motion } from 'framer-motion';
import { skills } from '../data/portfolioData';

const groups = [
  ['UI / UX design', skills?.design || ['Figma', 'Canva', 'UI Design', 'Responsive Design', 'Prototyping', 'User Flows', 'User Research', 'Usability Testing']],
  ['Frontend development', ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS']],
  ['Backend & data', ['Node.js', 'Express', 'Python', 'SQL', 'MongoDB']],
  ['Tools & technologies', ['Git', 'Docker', 'OpenAI', 'FastAPI']],
];

const Skills = () => (
  <section id="skills" className="site-section skills dark-panel">
    <div className="section-wrap">
      <div className="skills-head"><div><p className="eyebrow">The toolkit</p><h2 className="section-heading">Tools for turning thought into form.</h2></div><p className="section-copy">A practical mix of design and development tools I use to explore, prototype, and build useful experiences.</p></div>
      <div className="skill-groups">{groups.map(([title, items]) => <motion.div className="skill-group" key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}><h3>{title}</h3><div className="skill-list">{items.map((item) => <span className="skill-pill" key={item}>{item}</span>)}</div></motion.div>)}</div>
    </div>
  </section>
);

export default Skills;
