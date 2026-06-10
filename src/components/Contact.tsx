import { Code2, ExternalLink, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import SectionHeading from './SectionHeading';

export default function Contact() {
  return (
    <section className="section section-contact" id="contact">
      <SectionHeading
        label="Contact"
        title="Available for engineering, AI evaluation, QA automation, data, and technical operations roles."
        description={profile.availability}
      />
      <div className="contact-grid">
        <a className="contact-card" href={`mailto:${profile.email}`}>
          <Mail size={22} aria-hidden="true" />
          <span>Email</span>
          <strong>{profile.email}</strong>
        </a>
        <a className="contact-card" href={profile.linkedIn} target="_blank" rel="noreferrer">
          <ExternalLink size={22} aria-hidden="true" />
          <span>LinkedIn</span>
          <strong>linkedin.com/in/steven-feng-jfj</strong>
        </a>
        {profile.github ? (
          <a className="contact-card" href={profile.github} target="_blank" rel="noreferrer">
            <Code2 size={22} aria-hidden="true" />
            <span>GitHub</span>
            <strong>{profile.github.replace('https://', '')}</strong>
          </a>
        ) : (
          <div className="contact-card contact-card--disabled" aria-label="GitHub profile placeholder">
            <Code2 size={22} aria-hidden="true" />
            <span>GitHub</span>
            <strong>Placeholder until confirmed</strong>
          </div>
        )}
        <div className="contact-card">
          <MapPin size={22} aria-hidden="true" />
          <span>Location</span>
          <strong>{profile.location}</strong>
        </div>
      </div>
    </section>
  );
}
