import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
const principles = [
  { number:'01', title:<>Understand,<br />don't just use.</>, text:'Look for the principles and mechanisms behind the tools.' },
  { number:'02', title:<>Experiment<br />and build.</>, text:'Learn through practical exploration and problem-solving.' },
  { number:'03', title:<>Keep<br />exploring.</>, text:'Stay curious, follow new questions, and keep improving.' },
];
export default function About() {
  return <section className="section about-section" id="about"><div className="section-wrap"><SectionHeading number="01" label="THE PERSON BEHIND THE SYSTEM" note="A CONTINUOUS PROCESS" eyebrow="A LITTLE CONTEXT" title="Curiosity is the" accent="starting point." />
    <div className="about-layout"><Reveal className="about-left"><div className="timeline"><div className="timeline__line" /><div className="timeline-item"><i /><span className="mono">01 / THE BEGINNING</span><p>First steps into the world of IT — curiosity turns into experimentation.</p></div><div className="timeline-item"><i /><span className="mono">02 / WIDENING THE SCOPE</span><p>Exploring software, operating systems, networks, and infrastructure.</p></div><div className="timeline-item"><i /><span className="mono">03 / BUILDING & LEARNING</span><p>Turning independent research into practical technical solutions.</p></div></div></Reveal>
      <Reveal className="about-story" delay={.1}><span className="story-index mono">001—003</span><p className="story-lead">My interest in technology started early. What began with a desire to understand how things work gradually grew into a broad exploration of software and the systems behind it.</p><p>I enjoy looking beneath the interface: understanding how applications communicate, how infrastructure is configured, how networks move data, and how separate components become a working whole.</p><p>I learn by exploring, experimenting, solving problems, and building. I don't see technology as a fixed set of tools — there's always another layer to understand.</p>
        <div className="principle-grid">{principles.map(item => <article className="principle-card" key={item.number}><span className="mono">{item.number}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
      </Reveal></div>
  </div></section>;
}
