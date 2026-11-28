import { useEffect, useState } from 'react';
import { ArrowUpRight, Code2, Mail, MapPin, Phone, Send, UserRound } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { contactInfo, socialLinks } from '../data/portfolioData';
import RouteLink from '../components/RouteLink';

const iconByName = { Github: Code2, Linkedin: UserRound, Mail };

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => { emailjs.init('dOJbBP5FiJqcZi8La'); }, []);

  const handleChange = ({ target }) => setFormData((current) => ({ ...current, [target.name]: target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      await emailjs.send('service_1pdty5a', 'template_wlrkfsj', { ...formData, time: new Date().toLocaleString('en-US') });
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Email send failed:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  const details = [
    ['Email', contactInfo.email, `mailto:${contactInfo.email}`, Mail],
    ['Phone', contactInfo.phone, `tel:${contactInfo.phone.replace(/\s/g, '')}`, Phone],
  ];

  return (
    <section id="contact" className="section contact">
      <div className="contact-ghost" data-chapter-drift="14" aria-hidden="true">HELLO</div>
      <div className="container contact-grid">
        <div className="contact-copy">
          <div data-reveal>
            <p className="kicker kicker--light">Get in touch / 05</p>
            <h2 className="display contact-title" data-line-reveal data-heading-drift>Let’s make it <em>real.</em></h2>
            <p className="section-copy section-copy--light">
              Have a project or a role in mind? Send a note with a few details and I’ll get back to you.
            </p>
          </div>

          <div className="contact-details" data-stagger>
            {details.map(([label, value, href, Icon]) => (
              <a className="contact-detail" href={href} key={label}>
                <span className="mono contact-detail-label"><Icon size={13} /> {label}</span>
                <span className="contact-detail-value">{value} <ArrowUpRight size={16} /></span>
              </a>
            ))}
            <div className="contact-detail contact-detail--static">
              <span className="mono contact-detail-label"><MapPin size={13} /> Location</span>
              <span className="contact-detail-value">{contactInfo.location}</span>
            </div>
          </div>

          <div className="contact-social" data-reveal>
            {socialLinks.filter((link) => iconByName[link.icon]).map((link) => {
              const Icon = iconByName[link.icon];
              return (
                <a href={link.url} target="_blank" rel="noreferrer" className="social-link" key={link.name} aria-label={link.name}>
                  <Icon size={17} /> <span>{link.name}</span> <ArrowUpRight size={14} />
                </a>
              );
            })}
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} aria-label="Contact form" data-reveal>
          <div className="form-row">
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" value={formData.name} onChange={handleChange} required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required autoComplete="email" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="subject">Subject</label>
            <input id="subject" name="subject" value={formData.subject} onChange={handleChange} required />
          </div>
          <div className="field">
            <label htmlFor="message">Tell me about it</label>
            <textarea id="message" name="message" rows="6" value={formData.message} onChange={handleChange} required />
          </div>
          {submitStatus && (
            <div className={`form-status ${submitStatus}`} role="status">
              {submitStatus === 'success' ? 'Thanks — your message has been sent.' : 'Something went wrong. Please email me directly instead.'}
            </div>
          )}
          <button className="button button--accent" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending...' : 'Send message'} <Send size={16} />
          </button>
          <p className="form-privacy">
            Your details are only used to reply to your enquiry. <RouteLink to="/privacy">Privacy policy</RouteLink>
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;
