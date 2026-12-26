import { ArrowUpRight } from 'lucide-react';
import { evolving } from '../content/site';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
export default function Evolving() {
  return <section className="section evolving-section" id="evolving"><div className="section-wrap"><SectionHeading number="04" label="DEPTH OVER TIME" note="CONTINUOUS IMPROVEMENT" eyebrow="ALWAYS IN MOTION" title="Always" accent="evolving." aside="Established interests are never finished. Each discipline keeps opening new paths to learn, refine, and build." />
    <Reveal className="evolving-panel"><div className="evolving-panel__head mono"><span>FOCUS AREAS / 04</span><span>CONTINUOUS IMPROVEMENT <i /></span></div>{evolving.map((item, index) => <article className="evolving-row" key={item.title}><span className="evolving-row__number mono">0{index + 1}</span><div><h3>{item.title}</h3><p>{item.description}</p><span className="evolving-row__tags mono">{item.tags}</span><span className="evolving-row__status mono">CONTINUOUS IMPROVEMENT</span></div><ArrowUpRight className="evolving-row__arrow" size={18} /></article>)}</Reveal>
  </div></section>;
}
