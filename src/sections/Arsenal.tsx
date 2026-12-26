import { useState } from 'react';
import { practicalDirections, arsenal } from '../content/site';
import ArsenalCard from '../components/ArsenalCard';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

function PracticalCard() {
  const [open, setOpen] = useState(false);
  return (
    <article className={`arsenal-card practical-card ${open ? 'is-open' : ''}`}>
      <button
        className="arsenal-card__trigger"
        type="button"
        aria-expanded={open}
        aria-controls="practical-details"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="card-meta mono">
          <span>08 / PRACTICAL DIRECTIONS</span>
          <span>{practicalDirections.length} AREAS</span>
        </span>
        <span className="arsenal-card__title">
          <span className="card-icon">
            <ArrowUpRight size={19} />
          </span>
          <strong>Practical Work</strong>
          <ChevronDown className="card-chevron" size={17} />
        </span>
        <span className="arsenal-card__description">
          Areas where technical knowledge can be applied to real-world tasks.
        </span>
      </button>
      <div className="arsenal-card__details" id="practical-details" aria-hidden={!open}>
        <div className="arsenal-card__details-inner">
          <div className="skill-group">
            <h4 className="mono">SELECTED AREAS</h4>
            <div className="skill-tags direction-tags">
              {practicalDirections.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function Arsenal() {
  return (
    <section className="section arsenal-section" id="arsenal">
      <div className="section-wrap">
        <SectionHeading
          number="02"
          label="TOOLS, CONCEPTS & PRACTICE"
          note="A FIELD GUIDE — NOT A SCOREBOARD"
          eyebrow="THE TECHNICAL LANDSCAPE"
          title="Tech"
          accent="Arsenal."
          aside="A growing collection of technologies, disciplines, and practical competencies explored along the way."
        />
        <div className="arsenal-grid">
          {arsenal.map((category, index) => (
            <Reveal key={category.number} delay={(index % 3) * 0.06}>
              <ArsenalCard category={category} large={index === 0 || index === 1} />
            </Reveal>
          ))}
          <Reveal delay={0.1}>
            <PracticalCard />
          </Reveal>
        </div>
        <p className="arsenal-foot mono">
          NO PUBLIC PROJECT GALLERY <b>·</b> PRIVATE WORK STAYS PRIVATE
        </p>
      </div>
    </section>
  );
}
