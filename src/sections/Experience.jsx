import { experience } from '../data/portfolioData';

const Experience = () => (
  <section id="experience" className="section experience">
    <span className="section-ghost experience-ghost" data-chapter-drift="12" aria-hidden="true">04 / HISTORY</span>
    <div className="container">
      <div className="experience-head" data-reveal>
        <p className="kicker">Work history / 04</p>
        <h2 className="display section-heading" data-line-reveal data-heading-drift>A short work <em>history.</em></h2>
      </div>
      <span className="section-rule" data-section-rule aria-hidden="true" />

      <div className="timeline">
        {experience.map((job, index) => (
          <article className="timeline-item" key={job.id || index} data-reveal>
            <div className="timeline-left">
              <span className="mono timeline-date">{job.duration}</span>
              <span className="timeline-dot" aria-hidden="true" />
            </div>
            <div className="timeline-main">
              <h3>{job.title}</h3>
              <p className="mono timeline-company">{job.company} <span>·</span> {job.location}</p>
            </div>
            <p className="timeline-description">{job.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
