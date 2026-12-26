import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { ArsenalCategory } from '../content/site';
export default function ArsenalCard({ category, large = false }: { category: ArsenalCategory; large?: boolean }) {
  const [open, setOpen] = useState(false);
  const Icon = category.icon;
  const count = category.groups.reduce((total, group) => total + group.items.length, 0);
  const detailsId = `arsenal-details-${category.number}`;
  return <article className={`arsenal-card ${large ? 'arsenal-card--large' : ''} ${open ? 'is-open' : ''}`}>
    <button className="arsenal-card__trigger" type="button" aria-expanded={open} aria-controls={detailsId} onClick={() => setOpen(value => !value)}>
      <span className="card-meta mono"><span>{category.number} / {category.title.toUpperCase()}</span><span>{count} ITEMS</span></span>
      <span className="arsenal-card__title"><span className="card-icon"><Icon size={19} strokeWidth={1.5} /></span><strong>{category.title}</strong><ChevronDown className="card-chevron" size={17} /></span>
      <span className="arsenal-card__description">{category.description}</span>
    </button>
    <div className="arsenal-card__details" id={detailsId} aria-hidden={!open}>
      <div className="arsenal-card__details-inner">{category.groups.map(group => <div className="skill-group" key={group.label}><h4 className="mono">{group.label}</h4><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}
      {category.number === '04' && <p className="security-note">Security testing is limited to owned or explicitly permitted environments.</p>}</div>
    </div>
  </article>;
}
