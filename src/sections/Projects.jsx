import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, uiuxDesigns } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const normalize = (items, category, getLink, getTools) => items.map((item) => ({
  ...item,
  category,
  link: getLink(item),
  tools: getTools(item),
}));

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef(null);
  const stageImageRef = useRef(null);
  const allItems = useMemo(() => [
    ...normalize(uiuxDesigns, 'UI/UX Design', (item) => item.figma, (item) => item.tools),
    ...normalize(projects, 'Development', (item) => item.liveDemo || item.github, (item) => item.technologies),
  ], []);
  const items = useMemo(() => filter === 'All' ? allItems : allItems.filter((item) => item.category.startsWith(filter)), [allItems, filter]);
  const selectedIndex = Math.min(activeIndex, Math.max(items.length - 1, 0));

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const context = gsap.context(() => {
      const rows = gsap.utils.toArray('.work-row');
      const stage = root.querySelector('.work-stage');
      const list = root.querySelector('.work-list');
      if (!stage || !list || window.matchMedia('(max-width: 800px)').matches) return;
      ScrollTrigger.create({
        trigger: list,
        start: 'top 18%',
        end: 'bottom bottom',
        pin: stage,
        pinSpacing: false,
        anticipatePin: 1,
      });
      rows.forEach((row, index) => {
        ScrollTrigger.create({
          trigger: row,
          start: 'top 55%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
      gsap.from('.work-intro > *', { y: 30, opacity: 0, stagger: .12, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.work-intro', start: 'top 82%', once: true } });
      ScrollTrigger.refresh();
    }, root);
    return () => context.revert();
  }, [filter, items.length]);

  useLayoutEffect(() => {
    if (!stageImageRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(stageImageRef.current, { clipPath: 'inset(0 100% 0 0)', scale: 1.1 }, { clipPath: 'inset(0 0% 0 0)', scale: 1, duration: .8, ease: 'power4.inOut' });
  }, [selectedIndex]);

  return (
    <section id="projects" className="site-section projects work-section" ref={rootRef}>
      <div className="section-wrap">
        <div className="work-intro projects-header">
          <div><p className="eyebrow">Selected work / 02</p><h2 className="section-heading">Work with a point of view.</h2></div>
          <p className="section-copy">A living archive of interface studies and software projects. Scroll through the work, or choose a direction to explore.</p>
        </div>
        <div className="project-filters">{['All', 'UI/UX', 'Development'].map((name) => <button className={`filter ${filter === name ? 'active' : ''}`} onClick={() => setFilter(name)} key={name}>{name}</button>)}</div>
        <div className="work-layout">
          <div className="work-stage">
            <div className="work-stage-frame">
              <img ref={stageImageRef} className="work-stage-image" src={items[selectedIndex]?.image} alt={items[selectedIndex]?.title} />
              <div className="work-stage-shade" />
              <div className="work-stage-top"><span>Selected / {String(selectedIndex + 1).padStart(2, '0')}</span><span>{items.length} projects</span></div>
              <div className="work-stage-info"><p>{items[selectedIndex]?.category}</p><h3>{items[selectedIndex]?.title}</h3>{items[selectedIndex]?.link?.trim() && <a href={items[selectedIndex].link} target="_blank" rel="noreferrer">Open project <ArrowUpRight size={16} /></a>}</div>
            </div>
          </div>
          <div className="work-list">
            {items.map((item, index) => <motion.article className={`work-row ${selectedIndex === index ? 'is-active' : ''}`} key={`${item.id}-${item.category}`} data-index={index} onPointerEnter={() => setActiveIndex(index)} onClick={() => setActiveIndex(index)}>
              <span className="work-row-number">{String(index + 1).padStart(2, '0')}</span>
              <div><p>{item.category}</p><h3>{item.title}</h3><div className="tag-row">{(item.tools || []).slice(0, 4).map((tool) => <span className="tag" key={tool}>{tool}</span>)}</div></div>
              <ArrowUpRight className="work-row-arrow" size={20} />
            </motion.article>)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
