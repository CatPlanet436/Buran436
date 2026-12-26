import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Copy, Github, Mail, Send } from 'lucide-react';
import { links } from '../content/site';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';

function SteamMark() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="8.2" cy="14.6" r="2.1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10.1 13.6 16.2 8.4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="16.6" cy="8.1" r="1.35" fill="currentColor" />
      <path d="M9.7 13.2 14.2 15.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export default function Contact() {
  const [copyState, setCopyState] = useState<'idle' | 'copying' | 'success' | 'error'>('idle');
  const feedbackTimer = useRef<number | undefined>(undefined);
  useEffect(
    () => () => {
      if (feedbackTimer.current !== undefined) window.clearTimeout(feedbackTimer.current);
    },
    [],
  );
  const copyEmail = async () => {
    if (copyState === 'copying') return;
    setCopyState('copying');
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(links.email);
      setCopyState('success');
    } catch {
      setCopyState('error');
    }
    if (feedbackTimer.current !== undefined) window.clearTimeout(feedbackTimer.current);
    feedbackTimer.current = window.setTimeout(() => setCopyState('idle'), 2600);
  };
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-aura" />
      <div className="section-wrap">
        <SectionHeading
          number="05"
          label="START A CONVERSATION"
          note="OPEN TO GOOD IDEAS"
          eyebrow="HAVE SOMETHING IN MIND?"
          title="Let's build"
          accent="something together."
        />
        <div className="contact-layout">
          <Reveal className="contact-copy">
            <p>Have an idea, a question, or an interesting challenge? Reach out — let's see where the conversation goes.</p>
            <span className="contact-sign mono">
              BURAN436 <b>·</b> BEYOND THE SURFACE
            </span>
          </Reveal>
          <Reveal className="contact-panel" delay={0.1}>
            <p className="panel-label mono">CONNECT</p>
            <a className="contact-method" href={links.telegram} target="_blank" rel="noreferrer">
              <span className="method-icon">
                <Send size={17} />
              </span>
              <span>
                <small className="mono">TELEGRAM</small>
                <b>@buran436</b>
              </span>
              <ArrowUpRight className="method-arrow" size={17} />
            </a>
            <div className="contact-method">
              <span className="method-icon">
                <Mail size={17} />
              </span>
              <span>
                <small className="mono">EMAIL</small>
                <a className="email-address" href={`mailto:${links.email}`}>
                  {links.email}
                </a>
              </span>
              <button
                className="copy-button"
                onClick={copyEmail}
                type="button"
                disabled={copyState === 'copying'}
                aria-label={copyState === 'copying' ? 'Copying email address' : 'Copy email address'}
              >
                <Copy size={12} />{' '}
                {copyState === 'copying' ? 'COPYING…' : copyState === 'success' ? 'COPIED!' : copyState === 'error' ? 'RETRY' : 'COPY'}
              </button>
            </div>
            <div className={`copy-feedback mono ${copyState === 'error' ? 'copy-feedback--error' : ''}`} role="status" aria-live="polite">
              {copyState === 'copying'
                ? 'COPYING EMAIL ADDRESS…'
                : copyState === 'success'
                  ? 'EMAIL ADDRESS COPIED'
                  : copyState === 'error'
                    ? 'COPY FAILED — USE THE EMAIL LINK INSTEAD'
                    : ''}
            </div>
            <a className="contact-method" href={links.github} target="_blank" rel="noreferrer">
              <span className="method-icon">
                <Github size={17} />
              </span>
              <span>
                <small className="mono">GITHUB</small>
                <b>catplanet436</b>
              </span>
              <ArrowUpRight className="method-arrow" size={17} />
            </a>
            <a className="contact-method" href={links.steam} target="_blank" rel="noreferrer">
              <span className="method-icon">
                <SteamMark />
              </span>
              <span>
                <small className="mono">STEAM</small>
                <b>FreePurryForn</b>
              </span>
              <ArrowUpRight className="method-arrow" size={17} />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
