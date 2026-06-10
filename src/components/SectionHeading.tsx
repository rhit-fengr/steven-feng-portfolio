type SectionHeadingProps = {
  id?: string;
  label: string;
  title: string;
  description?: string;
};

export default function SectionHeading({ id, label, title, description }: SectionHeadingProps) {
  return (
    <div className="section-heading" id={id}>
      <p className="section-label">{label}</p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}
