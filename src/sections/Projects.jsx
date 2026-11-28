import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Code2, Plus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, uiuxDesigns } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const isValidLink = (url) => Boolean(url && url.trim() && !url.includes('yourusername'));
const countLabel = (count) => String(count).padStart(2, '0');

const designWork = uiuxDesigns.map((item) => ({
  ...item,
  type: 'UI/UX Design',
  primaryLink: item.figma,
  tools: item.tools,
  notes: item.highlights || [],
}));

const developmentWork = projects.map((item) => ({
  ...item,
  type: 'Software Development',
  primaryLink: isValidLink(item.liveDemo) ? item.liveDemo : (isValidLink(item.github) ? item.github : ''),
  sourceLink: isValidLink(item.github) ? item.github : '',
  tools: item.technologies,
  notes: item.features || [],
}));

const tracks = [
  {
    id: 'design-work',
    number: '01',
    label: 'UI/UX Design',
    description: 'Wireframes, user flows, UI components, and prototypes for product and web interfaces.',
    items: designWork,
  },
  {
    id: 'development-work',
    number: '02',
    label: 'Software Development',
    description: 'React interfaces, APIs, dashboards, and full-stack apps — front end through back end.',
    items: developmentWork,
  },
];

const WorkLinks = ({ item }) => (
  <div className="row-actions">
    {isValidLink(item.primaryLink) && (
      <a className="text-link" href={item.primaryLink} target="_blank" rel="noreferrer">
        View project <ArrowUpRight size={14} />
      </a>
    )}
    {isValidLink(item.sourceLink) && item.sourceLink !== item.primaryLink && (
      <a className="text-link text-link--muted" href={item.sourceLink} target="_blank" rel="noreferrer">
        <Code2 size={14} /> Source
      </a>
    )}
  </div>
);

const WorkNotes = ({ item }) => (item.notes?.length > 0 ? (
  <details className="work-details">
    <summary>Project notes <Plus size={14} aria-hidden="true" /></summary>
    <ul>{item.notes.map((note) => <li key={note}>{note}</li>)}</ul>
  </details>
) : null);

const WorkShowcase = ({ items, trackId }) => {
  const [activePreview, setActivePreview] = useState(0);
  const rowsRef = useRef(null);

  useLayoutEffect(() => {
    const rows = rowsRef.current;
    if (!rows) return undefined;

    const context = gsap.context(() => {
      gsap.utils.toArray('.work-row').forEach((row, index) => {
        ScrollTrigger.create({
          trigger: row,
          start: 'top 62%',
          end: 'bottom 38%',
          onEnter: () => setActivePreview(index),
          onEnterBack: () => setActivePreview(index),
        });
      });
    }, rows);

    return () => context.revert();
  }, [items]);

  const featured = items[0];
  const rest = items.slice(1);
  const preview = rest[activePreview] || rest[0];

  return (
    <>
      {featured && (
        <article className="featured-work" data-reveal>
          {isValidLink(featured.primaryLink) ? (
            <a className="featured-media" href={featured.primaryLink} target="_blank" rel="noreferrer" aria-label={`View ${featured.title}`}>
              <div className="featured-image-wrap" data-work-media>
                <img src={featured.image} alt={featured.title} loading="eager" decoding="async" />
              </div>
              <div className="featured-overlay">
                <span className="mono">Featured / {trackId === 'design-work' ? 'Design' : 'Development'} · {featured.category || featured.type}</span>
                <h3 className="featured-title">{featured.title}</h3>
                <span className="featured-cta">View project <ArrowUpRight size={15} /></span>
              </div>
            </a>
          ) : (
            <div className="featured-media">
              <div className="featured-image-wrap" data-work-media>
                <img src={featured.image} alt={featured.title} loading="eager" decoding="async" />
              </div>
              <div className="featured-overlay">
                <span className="mono">Featured / {trackId === 'design-work' ? 'Design' : 'Development'} · {featured.category || featured.type}</span>
                <h3 className="featured-title">{featured.title}</h3>
              </div>
            </div>
          )}
          <div className="featured-meta">
            <span className="mono work-category">{featured.category || featured.type}</span>
            <p className="work-description">{featured.description}</p>
            <div className="tag-row">
              {(featured.tools || []).map((tool) => <span className="tag" key={tool}>{tool}</span>)}
            </div>
            <WorkLinks item={featured} />
            <WorkNotes item={featured} />
          </div>
        </article>
      )}

      <div className="work-index" data-reveal>
        <div className="work-preview" aria-hidden="true">
          <div className="work-preview-frame">
            {rest.map((item, index) => (
              <img
                key={`${trackId}-${item.id}`}
                className={index === activePreview ? 'is-active' : ''}
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
              />
            ))}
            {preview && (
              <div className="work-preview-caption">
                <span className="mono">{preview.category || preview.type}</span>
                <strong>{preview.title}</strong>
              </div>
            )}
          </div>
          <p className="work-preview-hint mono">Hover a project to preview · {countLabel(rest.length)} more</p>
        </div>

        <div className="work-rows" ref={rowsRef}>
          {rest.map((item, index) => (
            <article
              className={`work-row ${index === activePreview ? 'is-active' : ''}`}
              key={`${trackId}-${item.id}`}
              onPointerEnter={() => setActivePreview(index)}
              onFocus={() => setActivePreview(index)}
            >
              <span className="mono row-index">{countLabel(index + 2)}</span>

              <div className="row-main">
                <div className="row-mobile-media">
                  <img src={item.image} alt={item.title} loading="lazy" decoding="async" />
                </div>
                <span className="mono row-category">{item.category || item.type} · {item.type}</span>
                <h3 className="row-title">{item.title}</h3>
                <p className="row-description">{item.description}</p>
                <div className="tag-row">
                  {(item.tools || []).map((tool) => <span className="tag" key={tool}>{tool}</span>)}
                </div>
                <WorkLinks item={item} />
                <WorkNotes item={item} />
              </div>

              <div className="row-tools" aria-hidden="true">
                {(item.tools || []).slice(0, 3).map((tool) => <span className="tag" key={tool}>{tool}</span>)}
              </div>
              <ArrowUpRight className="row-arrow" size={20} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </>
  );
};

const Projects = () => (
  <section id="projects" className="section projects">
    <span className="section-ghost projects-ghost" data-chapter-drift="14" aria-hidden="true">02 / WORK</span>
    <div className="container">
      <div className="projects-head">
        <div data-reveal>
          <p className="kicker">Selected work / 02</p>
          <h2 className="display section-heading" data-line-reveal data-heading-drift>Design files and <em>working builds.</em></h2>
        </div>
        <p className="section-copy" data-reveal>
          Two tracks: UI/UX design and software development. Pick a track, then scroll through the projects.
        </p>
      </div>
      <span className="section-rule" data-section-rule aria-hidden="true" />

      <nav className="work-tracks-nav" aria-label="Work tracks" data-reveal>
        {tracks.map((track) => (
          <a className="track-jump" href={`#${track.id}`} key={track.id}>
            <span className="mono">{track.number}</span>
            <strong>{track.label}</strong>
            <span className="mono">{countLabel(track.items.length)} projects</span>
          </a>
        ))}
      </nav>

      {tracks.map((track) => (
        <div className="work-track" id={track.id} key={track.id}>
          <div className="work-track-head" data-reveal>
            <div>
              <p className="kicker">Track {track.number} / {countLabel(track.items.length)} projects</p>
              <h3 className="display work-track-title" data-line-reveal>{track.label}</h3>
            </div>
            <p className="section-copy">{track.description}</p>
          </div>
          <WorkShowcase items={track.items} trackId={track.id} />
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
