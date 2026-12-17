import { useState } from 'react';
import { giftWishes } from '../data/teamContent';
import { useReveal } from '../hooks/useReveal';

export function GiftUnwrap() {
  const [headerRef, headerVisible] = useReveal();
  const [openedIds, setOpenedIds] = useState([]);

  const allOpened = openedIds.length === giftWishes.boxes.length;

  const toggleGift = (id) => {
    setOpenedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const unwrapAll = () => {
    setOpenedIds(giftWishes.boxes.map((box) => box.id));
  };

  return (
    <section
      id="team-gifts"
      className="gifts-section"
      aria-labelledby="gifts-heading"
    >
      <div className="container">
        <header
          ref={headerRef}
          className={`section-header reveal ${headerVisible ? 'is-visible' : ''}`}
        >
          <span className="section-eyebrow">{giftWishes.eyebrow}</span>
          <h2 id="gifts-heading" className="section-title">
            {giftWishes.heading}
          </h2>
          <p className="section-subtitle">{giftWishes.subtitle}</p>
        </header>

        <div className="gifts-controls">
          <button
            type="button"
            className="gifts-unwrap-all"
            onClick={unwrapAll}
            disabled={allOpened}
          >
            {allOpened ? giftWishes.allUnwrappedLabel : giftWishes.unwrapAllLabel}
          </button>
        </div>

        <div className="gifts-grid">
          {giftWishes.boxes.map((box) => {
            const isOpen = openedIds.includes(box.id);

            return (
              <button
                key={box.id}
                type="button"
                className={`gift-box ${isOpen ? 'gift-box--open' : ''}`}
                onClick={() => toggleGift(box.id)}
                aria-expanded={isOpen}
              >
                {isOpen ? (
                  <div>
                    <span className="gift-tag">{box.tag}</span>
                    <h3 className="gift-title">{box.title}</h3>
                    <p className="gift-message">{box.message}</p>
                  </div>
                ) : (
                  <div className="gift-closed-state">
                    <div>
                      <span className="gift-label">{box.label}</span>
                      <p className="gift-prompt">{box.tag}</p>
                      <span className="gift-tap-hint">Tap to unwrap wish →</span>
                    </div>
                    <span className="gift-icon-badge" aria-hidden="true">
                      <svg
                        width="26"
                        height="26"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <rect x="3" y="8" width="18" height="4" rx="1" />
                        <path d="M12 8v13" />
                        <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
                        <path d="M12 8H8.5a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8Z" />
                        <path d="M12 8h3.5a2.5 2.5 0 0 0 0-5C13 3 12 8 12 8Z" />
                      </svg>
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
