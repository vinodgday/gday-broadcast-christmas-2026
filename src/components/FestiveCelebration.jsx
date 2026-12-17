import { celebrationPillars } from '../data/teamContent';
import { useReveal } from '../hooks/useReveal';

const ORNAMENTS = [
  { id: 1, stringHeight: 68, fill: '#9952E0', stroke: '#FFFFFF' },
  { id: 2, stringHeight: 96, fill: '#54CEB5', stroke: '#FFFFFF' },
  { id: 3, stringHeight: 54, fill: '#FD8EB3', stroke: '#FFFFFF' },
  { id: 4, stringHeight: 84, fill: '#F0733E', stroke: '#FFFFFF' },
];

export function FestiveCelebration() {
  const [headerRef, headerVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal();

  return (
    <section
      id="celebration-2027"
      className="celebration-section"
      aria-labelledby="celebration-heading"
    >
      <div className="celebration-ornaments" aria-hidden="true">
        {ORNAMENTS.map((ornament) => (
          <div
            key={ornament.id}
            className={`ornament-hanger ornament-hanger--${ornament.id}`}
          >
            <svg
              width="44"
              height={ornament.stringHeight + 44}
              viewBox={`0 0 44 ${ornament.stringHeight + 44}`}
              fill="none"
            >
              <line
                x1="22"
                y1="0"
                x2="22"
                y2={ornament.stringHeight}
                stroke="#B598FE"
                strokeOpacity="0.45"
                strokeWidth="1.5"
              />
              <rect
                x="17"
                y={ornament.stringHeight - 2}
                width="10"
                height="6"
                rx="1.5"
                fill="#F0ECF8"
              />
              <circle
                cx="22"
                cy={ornament.stringHeight + 22}
                r="18"
                fill={ornament.fill}
                stroke={ornament.stroke}
                strokeOpacity="0.65"
                strokeWidth="1.8"
              />
            </svg>
          </div>
        ))}
      </div>

      <div className="container celebration-inner">
        <header
          ref={headerRef}
          className={`section-header reveal ${headerVisible ? 'is-visible' : ''}`}
        >
          <span className="section-eyebrow">{celebrationPillars.eyebrow}</span>
          <h2 id="celebration-heading" className="section-title">
            {celebrationPillars.heading}
          </h2>
          <p className="section-subtitle">{celebrationPillars.intro}</p>
        </header>

        <div
          ref={gridRef}
          className={`pillars-grid reveal ${gridVisible ? 'is-visible' : ''}`}
        >
          {celebrationPillars.pillars.map((pillar) => (
            <article
              key={pillar.id}
              className={`pillar-card pillar-card--${pillar.accent}`}
            >
              <span className="pillar-num">{pillar.number}</span>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
