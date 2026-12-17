import { heroContent } from '../data/teamContent';

export function HeroSection() {
  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-orb hero-orb--purple" aria-hidden="true" />
      <div className="hero-orb hero-orb--mint" aria-hidden="true" />

      <div className="container hero-inner">
        <span className="hero-badge">
          <span className="hero-badge-dot" aria-hidden="true" />
          {heroContent.badge}
        </span>

        <h1 id="hero-heading" className="hero-heading">
          {heroContent.headingLine1}{' '}
          <span className="hero-heading-gradient">{heroContent.headingAccent}</span>
        </h1>

        <p className="hero-message">{heroContent.message}</p>

        <a href={heroContent.ctaHref} className="hero-cta">
          <span>{heroContent.ctaLabel}</span>
          <span aria-hidden="true">↓</span>
        </a>

        <div className="hero-highlights">
          {heroContent.highlights.map((item) => (
            <div key={item.label} className="hero-stat">
              <span className="hero-stat-label">{item.label}</span>
              <span className="hero-stat-value">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
