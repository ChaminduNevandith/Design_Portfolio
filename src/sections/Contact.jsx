import { useEffect, useState } from 'react';
import { ArrowUpRight, Code2, Mail, MapPin, Phone, Send, UserRound } from 'lucide-react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { contactInfo } from '../data/portfolioData';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  useEffect(() => { emailjs.init('dOJbBP5FiJqcZi8La'); }, []);
  const handleChange = ({ target }) => setFormData((current) => ({ ...current, [target.name]: target.value }));
  const handleSubmit = async (event) => {
    event.preventDefault(); setIsSubmitting(true);
    try {
      await emailjs.send('service_1pdty5a', 'template_wlrkfsj', { ...formData, time: new Date().toLocaleString('en-US') });
      setSubmitStatus('success'); setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Email send failed:', error); setSubmitStatus('error');
    } finally { setIsSubmitting(false); setTimeout(() => setSubmitStatus(null), 5000); }
  };
  const links = [['Email', contactInfo.email, `mailto:${contactInfo.email}`, Mail], ['Phone', contactInfo.phone, `tel:${contactInfo.phone}`, Phone], ['Location', contactInfo.location, '#', MapPin]];
  return <section id="contact" className="site-section contact">
    <div className="section-wrap contact-grid">
      <motion.div initial={{ opacity: 0, x: -25 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <p className="eyebrow">Have a good idea?</p><h2 className="contact-title">Let’s make it real.</h2><p className="section-copy">Have a project in mind or want to collaborate? I’d love to hear from you. Reach out and let’s create something meaningful.</p>
        <div className="contact-links">{links.map(([label, value, href, Icon]) => <a className="contact-link" href={href} key={label}><span><Icon size={14} /> {label}</span><span>{value} <ArrowUpRight size={15} /></span></a>)}</div>
        <div className="hero-actions"><a className="button-ghost" href="https://github.com/ChaminduNevandith" target="_blank" rel="noreferrer"><Code2 size={16} /> GitHub</a><a className="button-ghost" href="https://www.linkedin.com/in/chamindu-nevandith-1691b9278/" target="_blank" rel="noreferrer"><UserRound size={16} /> LinkedIn</a></div>
      </motion.div>
      <motion.form className="contact-form" onSubmit={handleSubmit} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} aria-label="Contact form">
        <div className="form-row"><div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" value={formData.name} onChange={handleChange} required /></div><div className="field"><label htmlFor="email">Email address</label><input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required /></div></div>
        <div className="field"><label htmlFor="subject">Subject</label><input id="subject" name="subject" value={formData.subject} onChange={handleChange} required /></div>
        <div className="field"><label htmlFor="message">Tell me about it</label><textarea id="message" name="message" rows="7" value={formData.message} onChange={handleChange} required /></div>
        {submitStatus === 'success' && <div className="status">Thanks — your message has been sent.</div>}{submitStatus === 'error' && <div className="status">Something went wrong. Please email me directly instead.</div>}
        <button className="button-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending...' : 'Send message'} <Send size={16} /></button>
      </motion.form>
    </div>
  </section>;
};

export default Contact;
