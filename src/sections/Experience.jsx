import { motion } from 'framer-motion';
import { experience } from '../data/portfolioData';

const Experience = () => (
  <section id="experience" className="site-section experience">
    <div className="section-wrap">
      <p className="eyebrow">The journey</p>
      <h2 className="section-heading">Experience that keeps moving.</h2>
      <div className="timeline">
        {experience.map((job, index) => <motion.article className="timeline-item" key={job.id || index} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}>
          <div className="timeline-date">{job.duration}</div><div><h3>{job.title}</h3><div className="timeline-company">{job.company} · {job.location}</div></div><p className="timeline-description">{job.description}</p>
        </motion.article>)}
      </div>
    </div>
  </section>
);

export default Experience;
