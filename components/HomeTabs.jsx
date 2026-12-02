'use client';

import { useState } from 'react';
import Icon, { Heart, WinWinLogo } from './Icons';
import Avatars from './Avatars';
import { news, jobs, events } from './data';

function Segmented({ options }) {
  const [active, setActive] = useState(options[0]);
  return (
    <div className="seg">
      {options.map((o) => (
        <span key={o} className={o === active ? 'on' : ''} onClick={() => setActive(o)} role="button" tabIndex={0}>
          {o}
        </span>
      ))}
    </div>
  );
}

function Logo({ post }) {
  if (post.own) return <WinWinLogo />;
  if (post.logo === 'highlight') return <span className="logo h">H</span>;
  return <img className="logo" src="/sprout.jpg" alt="" />;
}

function NewsPanel() {
  return (
    <div className="panel">
      <div className="panel-head"><h2>Latest News &amp; Updates</h2><Segmented options={['All', 'My Posts', 'Communities']} /></div>
      {news.map((p) => (
        <article key={p.id} className="post">
          <Logo post={p} />
          <div className="pbody">
            <div className="pmeta">
              <b>{p.org}</b>
              {p.tag && <span className={`tag${p.own ? ' own' : ''}`}>{p.tag}</span>}
              <small>{p.sub || `· ${p.date}`}</small>
            </div>
            <p>{p.text}</p>
            {p.comment && (
              <div className="quote">
                <span className="av s" style={{ background: '#dce6f6' }}>KN</span>
                <span><b>{p.comment.name}</b> · {p.comment.text} <span style={{ color: '#7a7a6e' }}>· {p.comment.when}</span></span>
              </div>
            )}
            <div className="engage">
              {p.own ? (
                <>
                  <span><Heart />{p.likes} likes</span>
                  {p.comments != null && <span><Icon name="comment" size={16} width={2} color="#2f5d9e" />{p.comments} comments</span>}
                  {p.shares != null && <span><Icon name="share" size={16} width={2} color="#555" />{p.shares} shares</span>}
                  <a href="#" className="more push">View interactions →</a>
                </>
              ) : (
                <>
                  <span>{p.likes === 0 ? '0 Like' : `${p.likes} likes`}</span>
                  <span>{p.shares} share{p.shares === 1 ? '' : 's'}</span>
                  <a href="#" className="more push">Open post →</a>
                </>
              )}
            </div>
          </div>
          {p.image && (
            <div className="thumb"><Icon name="image" size={28} />Post image</div>
          )}
        </article>
      ))}
    </div>
  );
}

function JobsPanel() {
  return (
    <div className="panel">
      <div className="panel-head"><h2>Jobs You Posted</h2><Segmented options={['All', 'Approved', 'Pending']} /></div>
      {jobs.map((j, k) => (
        <article key={j.title} className="job">
          <div>
            <h3>{j.title}</h3>
            <div className="sub">{j.category} · {j.location} · Apply by {j.due}</div>
            <div className="chips">
              <span className="tag">{j.type.toUpperCase()}</span>
              <span className="tag">{j.level.toUpperCase()}</span>
              <span className="tag">{j.openings} OPENING{j.openings > 1 ? 'S' : ''}</span>
            </div>
          </div>
          <div className="apl">
            <b>{j.applicants} applicant{j.applicants === 1 ? '' : 's'}</b>
            {j.applicants ? <Avatars count={j.applicants} offset={k} max={5} /> : <span style={{ color: '#7a7a6e', fontSize: 13 }}>No applicants yet</span>}
          </div>
          <div className="right">
            <span className={`tag ${j.status === 'Approved' ? 'green' : 'amber'}`}>{j.status.toUpperCase()}</span>
            <a href="#" className={`btn ${j.applicants ? 'sm' : 'ghost'}`}>{j.applicants ? 'View applicants' : 'Edit job'}</a>
          </div>
        </article>
      ))}
    </div>
  );
}

function EventsPanel() {
  return (
    <div className="panel">
      <div className="panel-head"><h2>Your Events &amp; Registrations</h2><Segmented options={['Upcoming', 'Past']} /></div>
      <div className="events">
        {events.map((e, k) => (
          <article key={e.title} className="ev">
            <div className="ev-top">
              <div className="date"><small>{e.mon}</small><b>{e.day}</b></div>
              <div>
                <span className="tag own" style={{ fontSize: 10 }}>POSTED BY YOU</span>
                <h3 style={{ marginTop: 6 }}>{e.title}</h3>
                <div className="sub">{e.place} · {e.time}</div>
              </div>
            </div>
            <div className="ev-reg">
              <div>
                <b>{e.registered} registered</b>
                {e.registered ? (
                  <div style={{ marginTop: 8 }}><Avatars count={e.registered} offset={k + 2} max={4} /></div>
                ) : (
                  <div className="sub" style={{ marginTop: 4 }}>Registrations open soon</div>
                )}
              </div>
              <a href="#" className="btn ghost">View list</a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

const TABS = [
  { id: 'news', label: 'Latest News', icon: 'news', count: 12 },
  { id: 'jobs', label: 'My Jobs', icon: 'briefcase', count: jobs.length },
  { id: 'events', label: 'My Events', icon: 'ticket', count: events.length },
];

export default function HomeTabs() {
  const [tab, setTab] = useState('news');
  return (
    <section className="card">
      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button key={t.id} className="tab" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}>
            <Icon name={t.icon} size={20} width={1.8} />
            {t.label}
            <span className="n">{t.count}</span>
          </button>
        ))}
      </div>
      {tab === 'news' && <NewsPanel />}
      {tab === 'jobs' && <JobsPanel />}
      {tab === 'events' && <EventsPanel />}
    </section>
  );
}
