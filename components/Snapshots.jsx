import Icon, { Heart, Bubble } from './Icons';
import Avatars from './Avatars';
import { applicants, events, jobs, interactions, news, communities, tints, initials } from './data';

/* One compact card: small label, optional count, and an arrow that opens the full page. */
function Snapshot({ label, count, href = '#', className = '', children }) {
  return (
    <section className={`snap ${className}`}>
      <header className="snap-head">
        <h2>{label}</h2>
        {count != null && <span className="snap-count">{count}</span>}
        <a href={href} className="snap-go" aria-label={`Open all: ${label}`}>
          <Icon name="arrowRight" size={16} width={2} />
        </a>
      </header>
      <div className="snap-body">{children}</div>
    </section>
  );
}

const Chevron = () => (
  <span className="row-chev" aria-hidden="true"><Icon name="chevronRight" size={16} width={2} /></span>
);

export function NewApplicants() {
  return (
    <Snapshot label="New applicants" count={`+${applicants.length} today`} className="span-7">
      {applicants.map((a, i) => (
        <a key={a.name} href="#" className="row">
          <span className="av m" style={{ background: tints[i % tints.length] }}>{initials(a.name)}</span>
          <span className="row-main">
            <b>{a.name}</b>
            <small>{a.job} · {a.type}</small>
          </span>
          <time>{a.when}</time>
          <Chevron />
        </a>
      ))}
    </Snapshot>
  );
}

export function UpcomingEvents() {
  const upcoming = events.filter((e) => e.registered > 0).slice(0, 3);
  return (
    <Snapshot label="Upcoming events" className="span-5">
      {upcoming.map((e, k) => (
        <a key={e.title} href="#" className="row">
          <span className="date sm"><small>{e.mon}</small><b>{e.day}</b></span>
          <span className="row-main">
            <b>{e.title}</b>
            <small>{e.place} · {e.time}</small>
          </span>
          <span className="row-side">
            <strong>{e.registered}</strong>
            <small>registered</small>
          </span>
        </a>
      ))}
    </Snapshot>
  );
}

export function OpenRoles() {
  const max = Math.max(...jobs.map((j) => j.applicants), 1);
  return (
    <Snapshot label="Your open roles" count={jobs.length} className="span-7">
      {jobs.map((j) => (
        <a key={j.title} href="#" className="row">
          <span className={`dot ${j.status === 'Approved' ? 'ok' : 'wait'}`} title={j.status} />
          <span className="row-main">
            <b>{j.title}</b>
            <small>{j.type} · {j.location} · closes {j.due}</small>
          </span>
          <span className="meter" aria-label={`${j.applicants} applicants`}>
            <span className="meter-bar"><i style={{ width: `${(j.applicants / max) * 100}%` }} /></span>
            <span className="meter-n">{j.applicants ? `${j.applicants} applicants` : j.status === 'Pending' ? 'Pending review' : 'No applicants'}</span>
          </span>
          <Chevron />
        </a>
      ))}
    </Snapshot>
  );
}

export function RecentInteractions() {
  return (
    <Snapshot label="Recent interactions" className="span-5">
      {interactions.map((x, i) => (
        <a key={x.name} href="#" className="row at">
          <span className="av m" style={{ background: tints[(i + 2) % tints.length] }}>
            {initials(x.name)}
            <span className={`badge ${x.kind}`}>{x.kind === 'like' ? <Heart size={10} /> : <Bubble />}</span>
          </span>
          <span className="row-main">
            <span className="line"><b>{x.name}</b> {x.verb}</span>
            <small className="clip">{x.quote}</small>
          </span>
          <time>{x.when}</time>
        </a>
      ))}
    </Snapshot>
  );
}

export function FromNetwork() {
  return (
    <Snapshot label="From your network" className="span-7">
      {news.filter((n) => !n.own).concat(news.filter((n) => n.own)).slice(0, 3).map((n) => (
        <a key={n.id} href="#" className="row at">
          {n.own ? (
            <span className="logo-sq ww" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 30 30" stroke="#1f1f1f" strokeWidth="1.8"><path d="M15 3v24M3 15h24M6.5 6.5l17 17M23.5 6.5l-17 17" /></svg>
            </span>
          ) : n.logo === 'highlight' ? (
            <span className="logo-sq h" aria-hidden="true">H</span>
          ) : (
            <img className="logo-sq" src="/sprout.jpg" alt="" />
          )}
          <span className="row-main">
            <span className="line clip2">{n.text}</span>
            <small>{n.org} · {n.date || n.sub?.split(' · ').pop()} · {n.likes} likes</small>
          </span>
          <Chevron />
        </a>
      ))}
    </Snapshot>
  );
}

export function CommunitiesSnapshot() {
  return (
    <Snapshot label="Talent communities" count={communities.length} className="span-5">
      {communities.map((c, i) => (
        <a key={c.name} href="#" className="row">
          <span className="row-main">
            <b>{c.name}</b>
            <small>{c.members} members</small>
          </span>
          <Avatars count={c.members} offset={i} max={6} size="xs" />
        </a>
      ))}
    </Snapshot>
  );
}
