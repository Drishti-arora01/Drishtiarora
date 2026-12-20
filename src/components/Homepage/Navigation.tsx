import { NAV_ITEMS } from '../../data/homepage';
import { soundEngine } from '../../utils/soundEngine';
import { SoundControl } from './SoundControl';

export function Navigation() {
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
          {NAV_ITEMS.slice(0, 3).map((item, idx) => (
            <a
              key={item.id}
              id={item.id}
              href={item.href}
              className={`nav-link ${idx === 0 ? 'nav-brand' : ''}`}
              onClick={(e) => handleNavClick(e, item.href)}
              data-cursor={item.cursor}
            >
              {item.label === 'drishti*' ? (
                <>
                  drishti<span className="nav-asterisk">*</span>
                </>
              ) : (
                item.label
              )}
            </a>
          ))}
        </div>

        <div className="nav-right-cluster">
          <a
            id={NAV_ITEMS[3].id}
            href={NAV_ITEMS[3].href}
            className="nav-link nav-more"
            onClick={(e) => handleNavClick(e, NAV_ITEMS[3].href)}
            data-cursor={NAV_ITEMS[3].cursor}
          >
            {NAV_ITEMS[3].label}
          </a>
          <SoundControl />
        </div>
      </nav>
    </header>
  );
}
