import Icon, { LogoMark } from './Icons';
import { nav, company } from './data';

export function Sidebar() {
  return (
    <aside className="side">
      <div className="brand">
        <LogoMark />
        <div className="brand-word">HIGHLIGHT</div>
      </div>
      <nav className="nav" aria-label="Main">
        {nav.map((item) => (
          <a
            key={item.label}
            href="#"
            className={[item.active && 'active', item.logout && 'logout'].filter(Boolean).join(' ')}
            aria-current={item.active ? 'page' : undefined}
          >
            <Icon name={item.icon} width={item.active || item.logout ? 1.7 : 1.5} />
            {item.label}
          </a>
        ))}
      </nav>
      <div className="plan">
        <b>Highlight Business Starter</b>
        <span>Enjoy all premium features.</span>
        <a href="#">View <Icon name="arrowRight" size={16} width={2} /></a>
      </div>
    </aside>
  );
}

export function Topbar() {
  return (
    <header className="top">
      <button className="menu" aria-label="Toggle menu">
        <svg width="32" height="26" viewBox="0 0 32 26" fill="none" stroke="#1f1f1f" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
          <path d="M2 3h28M2 10h20M2 17h28M2 24h14" />
        </svg>
      </button>
      <div className="lang">EN <i /> AR</div>
      <button className="bell" aria-label="Notifications">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#bcbc4d" aria-hidden="true">
          <path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z" />
          <path d="M10 20a2 2 0 0 0 4 0" fill="#8c8c25" />
        </svg>
      </button>
      <div className="user">
        <span className="ph">
          <svg width="44" height="46" viewBox="0 0 44 46" fill="#c9c9c9" aria-hidden="true">
            <circle cx="22" cy="15" r="10" /><path d="M2 46c0-12 9-19 20-19s20 7 20 19z" />
          </svg>
        </span>
        <span><b>{company.user}</b><small>{company.name}</small></span>
      </div>
    </header>
  );
}
