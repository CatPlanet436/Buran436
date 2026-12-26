interface Props { number: string; label: string; note: string; eyebrow: string; title: string; accent: string; aside?: string }
export default function SectionHeading({ number, label, note, eyebrow, title, accent, aside }: Props) {
  return <>
    <div className="section-meta mono"><span>{number} / {label}</span><span>{note}</span></div>
    <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2 className="display-heading">{title} <em>{accent}</em></h2></div>{aside && <p className="section-aside">{aside}</p>}</div>
  </>;
}
