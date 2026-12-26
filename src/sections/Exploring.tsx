import { exploring } from '../content/site';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
export default function Exploring() {
  return <section className="section exploring-section" id="exploring"><div className="section-wrap"><SectionHeading number="03" label="WHAT'S NEXT" note="ACTIVE LEARNING" eyebrow="OPEN QUESTIONS" title="Currently" accent="exploring." aside="Some fields deserve a deeper look. These are the directions receiving focused attention right now." />
    <div className="explore-grid">{exploring.map((item, index) => <Reveal key={item.number} delay={index * .12}><article className={`explore-card explore-card--${item.type}`}><div className="explore-art" aria-hidden="true">{item.type === 'security' ? <div className="security-orbit"><i /><i /><b>01</b><span>+</span></div> : <div className="ai-orbit"><i /><i /><b>AI</b><span /></div>}<span className="art-label mono">{item.type === 'security' ? 'SURFACE / ANALYSIS' : 'LOCAL / INFERENCE'}</span></div><div className="explore-content"><div className="explore-status mono"><i /> ACTIVELY LEARNING</div><h3>{item.title}</h3><p>{item.description}</p><div className="explore-tags mono">{item.tags.join(' · ')}</div></div></article></Reveal>)}</div>
  </div></section>;
}
