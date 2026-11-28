import { useEffect } from 'react';
import RouteLink from '../components/RouteLink';
import LegalPage from './LegalPage';

const fonts = [
  {
    name: 'Manrope',
    use: 'Body copy and interface text',
    author: 'Mikhail Sharanda / Google Fonts',
    source: 'https://github.com/googlefonts/Manrope',
  },
  {
    name: 'DM Mono',
    use: 'Labels, indexes, and small meta text',
    author: 'DeepMind / DM Mono Project Authors',
    source: 'https://github.com/googlefonts/dm-mono',
  },
  {
    name: 'Instrument Serif',
    use: 'Italic emphasis in headings',
    author: 'Instrument Serif Project Authors',
    source: 'https://github.com/Instrument/instrument-serif',
  },
  {
    name: 'Space Grotesk',
    use: 'Display headings and wordmarks',
    author: 'Florian Karsten / Colophon Foundry',
    source: 'https://github.com/floriankarsten/space-grotesk',
  },
];

const mitLicense = `MIT License

Copyright (c) 2026 Chamindu Nevandith

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

const License = () => {
  useEffect(() => {
    document.title = 'License — Chamindu Nevandith';
  }, []);

  return (
    <LegalPage
      active="license"
      number="02"
      title="License."
      intro="What you may do with this portfolio’s source code, and which third-party assets are not covered."
      updated="28 November 2026"
    >
      <section className="legal-block">
        <span className="legal-block-number mono">01 / Code</span>
        <div>
          <h2>Portfolio source code.</h2>
          <p>
            The code for this portfolio is released under the <strong>MIT License</strong>. You may use, copy, modify, merge, publish, distribute, sublicense, and sell copies of the code, as long as the copyright notice and license text are included.
          </p>
          <pre className="legal-license-text">{mitLicense}</pre>
        </div>
      </section>

      <section className="legal-block">
        <span className="legal-block-number mono">02 / Additions</span>
        <div>
          <h2>What needs to be added.</h2>
          <p>If you reuse this site, please keep or add the following:</p>
          <ul>
            <li>The MIT copyright notice and license text above.</li>
            <li>Credit for any project images, screenshots, logos, or mockups you keep.</li>
            <li>Your own contact details and updated legal wording for your site.</li>
            <li>The relevant font license notice if you bundle font files locally.</li>
          </ul>
          <p>
            Project images, screenshots, logos, and other third-party assets are <strong>not</strong> covered by this MIT license and remain the property of their respective owners. Ask before reusing them.
          </p>
        </div>
      </section>

      <section className="legal-block">
        <span className="legal-block-number mono">03 / Fonts</span>
        <div>
          <h2>Font licenses.</h2>
          <p>
            The typefaces used here are loaded from Google Fonts and are licensed under the <strong>SIL Open Font License, Version 1.1</strong>. The font files are not modified or sold by this project.
          </p>
          <div className="font-list">
            {fonts.map((font) => (
              <div className="font-item" key={font.name}>
                <strong>{font.name}</strong>
                <div>
                  <p>{font.use} · {font.author}</p>
                  <p>
                    <a href={font.source} target="_blank" rel="noreferrer">Source and OFL.txt</a>
                  </p>
                </div>
              </div>
            ))}
          </div>
          <p>
            The full font license is available at <a href="https://openfontlicense.org/" target="_blank" rel="noreferrer">openfontlicense.org</a> and in each linked font repository. If you download and bundle a font, include its OFL.txt with it and do not sell the font files on their own.
          </p>
        </div>
      </section>

      <section className="legal-block">
        <span className="legal-block-number mono">04 / Contact</span>
        <div>
          <h2>Questions.</h2>
          <p>
            If you are unsure whether an asset is covered, ask first. For privacy-related questions, see the <RouteLink to="/privacy">Privacy Policy</RouteLink>.
          </p>
        </div>
      </section>
    </LegalPage>
  );
};

export default License;
