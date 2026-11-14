import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { title: 'About', href: '#about' },
    { title: 'Work', href: '#projects' },
    { title: 'Experience', href: '#experience' },
  ];

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <nav className="site-nav">
      <div className="nav-inner">
        <a className="nav-logo" href="#home" aria-label="Chamindu Nevandith home">
          CN<span>.</span>
        </a>
        <div className="nav-links">
            {menuItems.map((item, index) => (
              <motion.a
                key={index}
                href={item.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="nav-link"
              >
                <span>0{index + 1}</span>{item.title}
              </motion.a>
            ))}
        </div>
        <a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen}>
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {isOpen && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mobile-menu">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="mobile-link"
              >
                0{index + 1} — {item.title}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsOpen(false)} className="button-primary">Let's talk <ArrowUpRight size={16} /></a>
        </motion.div>
      )}
    </nav>
  );
};

export default Navbar;
