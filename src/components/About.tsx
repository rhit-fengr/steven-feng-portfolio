import { GraduationCap, ShieldCheck, Workflow } from 'lucide-react';
import { aboutHighlights } from '../data/profile';
import SectionHeading from './SectionHeading';

const focusAreas = [
  {
    icon: GraduationCap,
    title: 'Computer science foundation',
    text: 'Mathematics and computer science training with graduate work in information technology.',
  },
  {
    icon: ShieldCheck,
    title: 'Reliability and QA mindset',
    text: 'Backend delivery, automation testing, monitoring workflows, and defect documentation.',
  },
  {
    icon: Workflow,
    title: 'AI workflow evaluation',
    text: 'Rubric-based review of LLM outputs, prompt quality, reasoning, and AI-agent behavior.',
  },
];

export default function About() {
  return (
    <section className="section" id="about">
      <div className="content-grid content-grid--about">
        <SectionHeading
          label="About"
          title="Engineering across software, AI workflows, and real-world operations."
          description="Steven's work connects backend systems, automation quality, operational monitoring, and applied AI evaluation."
        />
        <div className="about-panel">
          <ul className="check-list">
            {aboutHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="focus-grid">
        {focusAreas.map(({ icon: Icon, title, text }) => (
          <article className="focus-card" key={title}>
            <Icon size={22} aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
