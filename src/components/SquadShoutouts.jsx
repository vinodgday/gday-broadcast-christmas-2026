import { squads } from '../data/teamContent';
import { useReveal } from '../hooks/useReveal';

function SquadCard({ squad, index }) {
  const [ref, isVisible] = useReveal();
  const delayClass = `reveal-delay-${(index % 6) + 1}`;

  return (
    <article
      ref={ref}
      className={`squad-card squad-card--${squad.accent} reveal ${delayClass} ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <span className="squad-tag">{squad.tag}</span>
      <h3 className="squad-title">{squad.title}</h3>
      <p className="squad-wish">{squad.wish}</p>
    </article>
  );
}

export function SquadShoutouts() {
  const [headerRef, headerVisible] = useReveal();

  return (
    <section
      id="squad-shoutouts"
      className="squads-section"
      aria-labelledby="squads-heading"
    >
      <div className="container">
        <header
          ref={headerRef}
          className={`section-header reveal ${headerVisible ? 'is-visible' : ''}`}
        >
          <span className="section-eyebrow">{squads.eyebrow}</span>
          <h2 id="squads-heading" className="section-title">
            {squads.heading}
          </h2>
          <p className="section-subtitle">{squads.subtitle}</p>
        </header>

        <div className="squads-grid">
          {squads.items.map((squad, index) => (
            <SquadCard key={squad.id} squad={squad} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
