import { useState } from 'react';
import { companyInfo, finalWishes } from '../data/teamContent';
import { useReveal } from '../hooks/useReveal';

export function FinalWishes() {
  const [ref, isVisible] = useReveal();
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: `${companyInfo.name} — ${companyInfo.subtitle}`,
      text: finalWishes.wishHeading,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Cancelled or unsupported; fallback to clipboard
      }
    }

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2600);
      } catch {
        // Clipboard unavailable
      }
    }
  };

  return (
    <footer
      id="final-wishes"
      className="final-section"
      aria-labelledby="final-heading"
    >
      <div className="container">
        <div
          ref={ref}
          className={`final-card reveal ${isVisible ? 'is-visible' : ''}`}
        >
          <span className="final-eyebrow">{finalWishes.eyebrow}</span>
          <p className="final-thankyou">{finalWishes.thankYou}</p>

          <h2 id="final-heading" className="final-wish-heading">
            {finalWishes.wishHeading}
          </h2>

          <div className="final-brand-lockup">
            <img
              src={companyInfo.logoPath}
              alt={`${companyInfo.name} logo`}
              className="gday-logo gday-logo--large"
              decoding="async"
            />
            <span className="final-brand-tag">{companyInfo.tagline}</span>
          </div>

          <div className="final-actions">
            <button type="button" className="btn-primary" onClick={handleShare}>
              <span>{copied ? finalWishes.copiedLabel : finalWishes.shareLabel}</span>
            </button>
            <a
              href={companyInfo.website}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <span>{finalWishes.visitSiteLabel}</span>
            </a>
            <a href="#top" className="btn-secondary">
              <span>{finalWishes.backToTopLabel}</span>
              <span aria-hidden="true">↑</span>
            </a>
          </div>

          <p className="final-note">{finalWishes.note}</p>
        </div>
      </div>
    </footer>
  );
}
