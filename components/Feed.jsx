import Icon, { Heart, WinWinLogo } from './Icons';
import Avatars from './Avatars';
import { feed } from './data';

const KIND = {
  news: { tag: 'NEWS', link: 'Open post' },
  event: { tag: 'EVENT', link: 'View event' },
  job: { tag: 'JOB', link: 'View job' },
};

const n = (v, word) => `${v} ${word}${v === 1 ? '' : 's'}`;

function Logo({ item }) {
  if (item.logo === 'winwin') return <WinWinLogo />;
  if (item.logo === 'highlight') return <span className="logo h">H</span>;
  if (item.logo === 'scale') return <img className="logo" src="/sprout.jpg" alt="" />;
  const letters = item.org.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return <span className="logo txt" style={{ background: item.color }}>{letters}</span>;
}

/* Event: LinkedIn-style card — cover photo on top, details strip below */
function EventCard({ e, image }) {
  return (
    <a href="#" className="event-card">
      {image && <img className="event-cover" src={image.src} alt={image.alt} loading="lazy" />}
      <div className="event-strip">
        <span className="date"><small>{e.mon}</small><b>{e.day}</b></span>
        <div className="attach-info">
          <span className="attach-title">{e.title}</span>
          <span className="sub">{e.place} · {e.time}</span>
        </div>
        <div className="attach-side">
          <b>{e.registered} registered</b>
          <Avatars count={e.registered} offset={2} max={4} size="xs" />
        </div>
      </div>
    </a>
  );
}

/* Job: no image */
function JobCard({ j, org }) {
  return (
    <div className="attach">
      <span className="attach-ico"><Icon name="briefcase" size={22} width={1.8} /></span>
      <div className="attach-info">
        <span className="attach-title">{j.title}</span>
        <span className="sub">{org} · {j.place}</span>
        <span className="chips">{j.chips.map((c) => <span key={c} className="tag">{c}</span>)}</span>
      </div>
      <div className="attach-side">
        <b>{j.applicants} applicants</b>
        <Avatars count={j.applicants} offset={5} max={4} size="xs" />
      </div>
    </div>
  );
}

export default function Feed() {
  return (
    <section className="feed" aria-label="Across Highlight">
      <h2 className="feed-label">Across Highlight</h2>
      {feed.map((item) => (
        <article key={item.id} className={`post kind-${item.kind}`}>
          <header className="post-head">
            <Logo item={item} />
            <div className="who">
              <div className="pmeta">
                <b>{item.org}</b>
                <span className={`tag k-${item.kind}`}>{item.own ? 'YOUR POST' : KIND[item.kind].tag}</span>
              </div>
              <small>{item.orgType} · {item.date}</small>
            </div>
          </header>

          <p className="post-text">{item.text}</p>

          {/* News: full-width photo, edge to edge */}
          {item.kind === 'news' && item.image && (
            <figure className="post-media">
              <img src={item.image.src} alt={item.image.alt} loading="lazy" />
            </figure>
          )}

          {item.event && <div className="post-inset"><EventCard e={item.event} image={item.image} /></div>}
          {item.job && <div className="post-inset"><JobCard j={item.job} org={item.org} /></div>}

          {item.comment && (
            <div className="post-inset">
              <div className="quote">
                <span className="av s" style={{ background: '#dce6f6' }}>{item.comment.initials}</span>
                <span><b>{item.comment.name}</b> · {item.comment.text} <span className="muted">· {item.comment.when}</span></span>
              </div>
            </div>
          )}

          <footer className="engage">
            <span><Heart />{n(item.likes, 'like')}</span>
            <span><Icon name="comment" size={16} width={2} color="#2f5d9e" />{n(item.comments, 'comment')}</span>
            <span><Icon name="share" size={16} width={2} color="#555" />{n(item.shares, 'share')}</span>
            <a href="#" className="more push">{item.own ? 'View interactions' : KIND[item.kind].link} →</a>
          </footer>
        </article>
      ))}
    </section>
  );
}
