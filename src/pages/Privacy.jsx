import { useEffect } from 'react';
import { contactInfo } from '../data/portfolioData';
import RouteLink from '../components/RouteLink';
import LegalPage from './LegalPage';

const Privacy = () => {
  useEffect(() => {
    document.title = 'Privacy Policy — Chamindu Nevandith';
  }, []);

  return (
    <LegalPage
      active="privacy"
      number="01"
      title="Privacy policy."
      intro="What happens to the details you send through the contact form."
      updated="28 November 2026"
    >
      <section className="legal-block">
        <span className="legal-block-number mono">01 / Summary</span>
        <div>
          <h2>Short version.</h2>
          <p className="legal-callout">
            Your contact details are only used for contacting you as a client and replying to your enquiry.
          </p>
          <p>
            I don’t sell, rent, trade, or add your details to marketing lists. I only use them to have the conversation you started.
          </p>
        </div>
      </section>

      <section className="legal-block">
        <span className="legal-block-number mono">02 / Information</span>
        <div>
          <h2>What I receive.</h2>
          <p>
            When you complete the contact form, I receive the name, email address, subject, and message you choose to send.
          </p>
          <p>
            I don’t ask for passwords, payment card details, government IDs, or other sensitive personal information. Please don’t send information I don’t need.
          </p>
        </div>
      </section>

      <section className="legal-block">
        <span className="legal-block-number mono">03 / Usage</span>
        <div>
          <h2>How it is used.</h2>
          <ul>
            <li>To reply to your message and answer your questions.</li>
            <li>To discuss your project, availability, scope, and next steps.</li>
            <li>To keep a record of the enquiry so I can follow up if needed.</li>
          </ul>
          <p>
            Your contact details are used only to contact you about your enquiry. They are not used for advertising, profiling, or automated decision-making.
          </p>
        </div>
      </section>

      <section className="legal-block">
        <span className="legal-block-number mono">04 / Services</span>
        <div>
          <h2>Third-party services.</h2>
          <p>
            Contact form submissions are delivered through <strong>EmailJS</strong> to my inbox. The form does not write your details to this website’s own database.
          </p>
          <p>
            Fonts are loaded from <strong>Google Fonts</strong>. Your browser requests those font files directly from Google, so Google may receive technical data such as your IP address. See the <RouteLink to="/license">License page</RouteLink> for font attributions.
          </p>
        </div>
      </section>

      <section className="legal-block">
        <span className="legal-block-number mono">05 / Storage</span>
        <div>
          <h2>Retention and safety.</h2>
          <p>
            Details stay in my email inbox only as long as they are useful for the conversation, then they can be deleted. I take reasonable care to keep messages private and do not forward them to others without a clear reason.
          </p>
          <p>
            No analytics or advertising cookies are set by this portfolio’s own code.
          </p>
        </div>
      </section>

      <section className="legal-block">
        <span className="legal-block-number mono">06 / Choices</span>
        <div>
          <h2>Your choices.</h2>
          <p>
            You can ask to see, correct, or delete the details you sent me. Email <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a> and I will handle the request.
          </p>
          <p>
            If you would rather not use the form, you can contact me directly by email or through the social links on the main portfolio.
          </p>
        </div>
      </section>
    </LegalPage>
  );
};

export default Privacy;
