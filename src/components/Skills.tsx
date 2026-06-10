import { skills } from '../data/profile';
import SectionHeading from './SectionHeading';

export default function Skills() {
  return (
    <section className="section section-muted" id="skills">
      <SectionHeading
        label="Skills"
        title="Practical technical range, grouped by the work it supports."
        description="The skill map keeps language specific and scannable for engineering, QA, AI evaluation, data, and operations roles."
      />
      <div className="skills-grid">
        {skills.map((group) => (
          <article className="skill-card" key={group.title}>
            <h3>{group.title}</h3>
            <div className="tag-row">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
