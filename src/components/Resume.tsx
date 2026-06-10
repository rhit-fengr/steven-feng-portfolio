import { Download, FileText, Lock } from 'lucide-react';
import { resumeLinks } from '../data/profile';
import SectionHeading from './SectionHeading';

export default function Resume() {
  return (
    <section className="section" id="resume">
      <div className="resume-band">
        <SectionHeading
          label="Resume"
          title="Download the public resume."
          description="The main resume is public-safe. Specialized versions can be added later as separate PDFs."
        />
        <div className="resume-links">
          {resumeLinks.map((resume) =>
            resume.href ? (
              <a className={resume.primary ? 'resume-link resume-link--primary' : 'resume-link'} key={resume.label} href={resume.href} download>
                <FileText size={20} aria-hidden="true" />
                <span>{resume.label}</span>
                <Download size={18} aria-hidden="true" />
              </a>
            ) : (
              <button className="resume-link resume-link--disabled" type="button" key={resume.label} disabled>
                <Lock size={18} aria-hidden="true" />
                <span>{resume.label}</span>
                <small>Coming Soon</small>
              </button>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
