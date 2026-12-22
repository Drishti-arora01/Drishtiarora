import { NAV_ITEMS } from '../../data/homepage';
import { soundEngine } from '../../utils/soundEngine';
import { SoundControl } from './SoundControl';

interface NavigationProps {
  onOpenTerms: () => void;
}

export function Navigation({ onOpenTerms }: NavigationProps) {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    soundEngine.unlock();
    soundEngine.play('mechanical');

    if (href === '#top') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="site-nav" role="banner">
      <nav className="site-nav-inner" aria-label="Primary navigation">
        <div className="nav-left-cluster">
          <span className="nav-brand-group">
            <a
              id={NAV_ITEMS[0].id}
              href={NAV_ITEMS[0].href}
              className="nav-link nav-brand"
              onClick={(e) => handleNavClick(e, NAV_ITEMS[0].href)}
            >
              drishti
            </a>
            <button
              id="nav-asterisk-btn"
              type="button"
              className="asterisk-trigger nav-asterisk"
              onClick={() => {
                soundEngine.unlock();
                soundEngine.play('pop');
                onOpenTerms();
              }}
              aria-label="Open Terms and Conditions of Knowing Drishti"
              data-cursor="PRESS"
            >
              *
            </button>
          </span>

          {NAV_ITEMS.slice(1, 3).map((item) => (
            <a
              key={item.id}
              id={item.id}
              href={item.href}
              className="nav-link"
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="nav-right-cluster">
          <a
            id={NAV_ITEMS[3].id}
            href={NAV_ITEMS[3].href}
            className="nav-link nav-more"
            onClick={(e) => handleNavClick(e, NAV_ITEMS[3].href)}
          >
            {NAV_ITEMS[3].label}
          </a>
          <SoundControl />
        </div>
      </nav>
    </header>
  );
}
