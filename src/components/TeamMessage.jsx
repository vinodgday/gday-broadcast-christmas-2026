import { leadershipLetter } from '../data/teamContent';
import { useReveal } from '../hooks/useReveal';

export function TeamMessage() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="team-message"
      className="message-section"
      aria-labelledby="message-heading"
    >
      <div className="container">
        <article
          ref={ref}
          className={`message-card reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <header className="section-header" style={{ marginBottom: '1.75rem' }}>
            <span className="section-eyebrow">{leadershipLetter.eyebrow}</span>
            <h2 id="message-heading" className="section-title">
              {leadershipLetter.heading}
            </h2>
          </header>

          <p className="message-salutation">{leadershipLetter.salutation}</p>

          <div className="message-body">
            {leadershipLetter.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <footer className="message-signoff">
            <span className="message-signoff-note">{leadershipLetter.signOff}</span>
            <span className="message-signature">{leadershipLetter.signature}</span>
          </footer>
        </article>
      </div>
    </section>
  );
}
