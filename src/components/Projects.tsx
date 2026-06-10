import { ExternalLink, Layers, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Project, projects } from '../data/profile';
import SectionHeading from './SectionHeading';

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('body-lock');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('body-lock');
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <article
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="modal-close" type="button" aria-label="Close project details" onClick={onClose}>
          <X size={20} aria-hidden="true" />
        </button>
        <p className="project-category">{project.category}</p>
        <h3 id="project-modal-title">{project.title}</h3>
        <p>{project.summary}</p>
        <div className="tag-row">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div>
          <h4>Impact</h4>
          <ul className="impact-list">
            {project.impact.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section className="section" id="projects">
      <SectionHeading
        label="Projects"
        title="Selected work with measurable engineering and operational impact."
        description="Cards summarize the problem space, technology stack, and outcomes. Open a project for more detail."
      />

      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-card-top">
              <Layers size={22} aria-hidden="true" />
              <p className="project-category">{project.category}</p>
            </div>
            <h3>{project.title}</h3>
            <p>{project.summary}</p>
            <div className="tag-row" aria-label={`${project.title} technologies`}>
              {project.tech.slice(0, 5).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <button className="text-button" type="button" onClick={() => setSelectedProject(project)}>
              View details
              <ExternalLink size={16} aria-hidden="true" />
            </button>
          </article>
        ))}
      </div>

      {selectedProject ? <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} /> : null}
    </section>
  );
}
