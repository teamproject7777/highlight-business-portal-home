'use client';

import { useState } from 'react';
import Icon, { Bubble } from './Icons';
import Avatars from './Avatars';
import { applicants, interactions, communities, tints, initials } from './data';

export function ApplicantsSlider() {
  const [index, setIndex] = useState(0);
  const total = applicants.length;
  const go = (step) => setIndex((i) => (i + step + total) % total);

  return (
    <section className="card sc">
      <div className="sc-head">
        <h3>Latest Applicants</h3>
        <div className="r">
          <span className="counter">{index + 1} / {total}</span>
          <button className="arrow" aria-label="Previous applicant" onClick={() => go(-1)}><Icon name="chevronLeft" size={16} width={2.2} /></button>
          <button className="arrow p" aria-label="Next applicant" onClick={() => go(1)}><Icon name="chevronRight" size={16} width={2.2} /></button>
        </div>
      </div>
      <div className="viewport">
        <div className="track" style={{ transform: `translateX(-${index * 100}%)` }}>
          {applicants.map((a, i) => (
            <div key={a.name} className="slide" aria-hidden={i !== index}>
              <div className="person">
                <span className="av l" style={{ background: tints[i % tints.length] }}>{initials(a.name)}</span>
                <div><b>{a.name}</b><small>Applied for <strong>{a.job}</strong></small></div>
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <span className="tag">{a.type.toUpperCase()}</span>
                <span style={{ fontSize: 12, color: '#7a7a6e' }}>{a.when}</span>
              </div>
              <div className="two">
                <a href="#" className="dark" tabIndex={i === index ? 0 : -1}>View profile</a>
                <a href="#" className="line" tabIndex={i === index ? 0 : -1}>Message</a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="dots" aria-hidden="true">
        {applicants.map((a, i) => <span key={a.name} className={i === index ? 'on' : ''} />)}
      </div>
    </section>
  );
}

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'comment', label: 'Comments' },
  { id: 'like', label: 'Likes' },
];

export function Interactions() {
  const [filter, setFilter] = useState('all');
  const items = interactions.filter((x) => filter === 'all' || x.kind === filter);
  return (
    <section className="card sc">
      <div className="sc-head">
        <h3>Interactions</h3>
        <div className="r filters">
          {FILTERS.map((f) => (
            <button key={f.id} className={`f${filter === f.id ? ' on' : ''}`} aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>{f.label}</button>
          ))}
        </div>
      </div>
      <div>
        {items.map((x, i) => (
          <div key={x.name} className="act">
            <span className="av m" style={{ background: tints[(i + 2) % tints.length] }}>
              {initials(x.name)}
              <span className={`badge ${x.kind}`}>
                {x.kind === 'like' ? (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="#b4441f" aria-hidden="true"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" /></svg>
                ) : <Bubble />}
              </span>
            </span>
            <div className="t"><b>{x.name}</b> {x.verb}<span className="q">{x.quote}</span></div>
            <time>{x.when}</time>
          </div>
        ))}
      </div>
    </section>
  );
}

export function MyCommunities() {
  return (
    <section className="card sc">
      <div className="sc-head">
        <h3>My Communities</h3>
        <span style={{ color: '#7a7a6e', fontSize: 13, marginLeft: 6 }}>Search Emirati specialists by community</span>
        <div className="r"><a href="#" className="more">View all</a></div>
      </div>
      <div className="comms">
        {communities.map((c, i) => (
          <div key={c.name} className="comm">
            <div className="comm-row">
              <span className="comm-ico"><Icon name="people" size={20} width={1.8} /></span>
              <div><b>{c.name}</b><small>{c.members} Members</small></div>
            </div>
            <Avatars count={c.members} offset={i} />
            <a href="#" className="find">Find candidates <span>→</span></a>
          </div>
        ))}
        <a href="#" className="comm explore"><Icon name="plus" size={26} width={2} />Explore more communities</a>
      </div>
    </section>
  );
}
