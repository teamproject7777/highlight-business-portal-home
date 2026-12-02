'use client';

import { useEffect, useState } from 'react';
import Icon, { LogoMark } from './Icons';
import { nav, company } from './data';

function Sidebar({ open, onClose }) {
  return (
    <aside className={`side${open ? ' open' : ''}`} aria-label="Sidebar">
      <button className="side-close" aria-label="Close menu" onClick={onClose}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>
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
            onClick={onClose}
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

function Topbar({ onMenu, menuOpen }) {
  return (
    <header className="top">
      <button className="menu" aria-label="Open menu" aria-expanded={menuOpen} onClick={onMenu}>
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
        <span className="user-text"><b>{company.user}</b><small>{company.name}</small></span>
      </div>
    </header>
  );
}

/**
 * Desktop: sidebar sits beside the content; ☰ collapses / expands it.
 * Mobile (≤ 900px): sidebar is an off-canvas drawer; ☰ opens it, ✕ / backdrop / Esc closes it.
 */
export default function AppShell({ children }) {
  const [open, setOpen] = useState(false);       // mobile drawer
  const [collapsed, setCollapsed] = useState(false); // desktop

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const toggle = () => {
    if (window.matchMedia('(max-width: 900px)').matches) setOpen((v) => !v);
    else setCollapsed((v) => !v);
  };

  return (
    <div className={`app${collapsed ? ' collapsed' : ''}`}>
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className={`backdrop${open ? ' show' : ''}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <div className="main">
        <Topbar onMenu={toggle} menuOpen={open} />
        {children}
      </div>
    </div>
  );
}
