import { ArrowDown, Download, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero() {
  const heroImage = `${import.meta.env.BASE_URL}images/hero-systems.png`;

  return (
    <section className="hero-section" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="location-line">{profile.location}</p>
          <h1>{profile.name}</h1>
          <p className="hero-headline">{profile.headline}</p>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button button-primary" href="#projects">
              View Projects
              <ArrowDown size={18} aria-hidden="true" />
            </a>
            <a className="button button-secondary" href={profile.resumePath} download>
              Download Resume
              <Download size={18} aria-hidden="true" />
            </a>
            <a className="button button-ghost" href={`mailto:${profile.email}`}>
              Contact Me
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-visual" aria-label="Abstract systems reliability visual">
          <img src={heroImage} alt="" />
        </div>
      </div>
    </section>
  );
}
