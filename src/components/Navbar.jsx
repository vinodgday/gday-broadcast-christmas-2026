import { companyInfo } from '../data/teamContent';

const NAV_ITEMS = [
  { label: 'Letter', href: '#team-message' },
  { label: 'Squads', href: '#squad-shoutouts' },
  { label: 'Gifts', href: '#team-gifts' },
  { label: '2027', href: '#celebration-2027' },
  { label: 'Wishes', href: '#final-wishes' },
];

export function Navbar() {
  return (
    <header className="site-nav" id="top">
      <div className="container site-nav-inner">
        <a href="#top" className="nav-brand">
          <img
            src={companyInfo.logoPath}
            alt={`${companyInfo.name} logo`}
            className="gday-logo"
            decoding="async"
          />
          <span className="nav-brand-text">
            <span className="nav-brand-name">{companyInfo.name}</span>
            <span className="nav-brand-tag">{companyInfo.subtitle}</span>
          </span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="nav-link">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
