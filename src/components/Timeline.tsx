import { MapPin } from 'lucide-react';
import { timeline } from '../data/profile';
import SectionHeading from './SectionHeading';

export default function Timeline() {
  return (
    <section className="section section-muted" id="timeline">
      <SectionHeading
        label="Timeline"
        title="A career path spanning backend engineering, industrial systems, and AI evaluation."
        description="The timeline emphasizes roles where software reliability, operational quality, and cross-functional execution mattered."
      />
      <div className="timeline">
        {timeline.map((item) => (
          <article className="timeline-item" key={`${item.organization}-${item.date}`}>
            <div className="timeline-marker" aria-hidden="true" />
            <div className="timeline-card">
              <div className="timeline-card-header">
                <div>
                  <p className="timeline-date">{item.date}</p>
                  <h3>{item.organization}</h3>
                  <p className="timeline-title">{item.title}</p>
                </div>
                {item.location ? (
                  <p className="timeline-location">
                    <MapPin size={15} aria-hidden="true" />
                    {item.location}
                  </p>
                ) : null}
              </div>
              <p>{item.summary}</p>
              <ul>
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
