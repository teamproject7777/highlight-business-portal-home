import Icon from '../components/Icons';
import { Sidebar, Topbar } from '../components/Shell';
import HomeTabs from '../components/HomeTabs';
import { ApplicantsSlider, Interactions, MyCommunities } from '../components/SidePanels';
import { stats, company } from '../components/data';

function StatIcon({ s }) {
  if (s.icon === 'heart') {
    return (
      <svg width="28" height="28" viewBox="0 0 24 24" fill={s.color} aria-hidden="true">
        <path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" />
      </svg>
    );
  }
  return <Icon name={s.icon} size={28} width={2} color={s.color} />;
}

export default function HomePage() {
  return (
    <div className="app">
      <Sidebar />
      <div className="main">
        <Topbar />

        <div className="head">
          <div>
            <h1>Home</h1>
            <p>Welcome back, {company.name} — here&apos;s what&apos;s happening with your jobs, events and posts.</p>
          </div>
          <div className="actions">
            <a href="#" className="btn ghost" style={{ height: 48, fontSize: 14, padding: '0 18px' }}>Create Event</a>
            <a href="#" className="btn">Post New Job</a>
          </div>
        </div>

        <section className="card stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <span className="ico" style={{ background: s.bg }}><StatIcon s={s} /></span>
              <div><span>{s.label}</span><b>{s.value}</b><em>{s.note}</em></div>
            </div>
          ))}
        </section>

        <div className="cols">
          <div className="col-main">
            <HomeTabs />
          </div>
          <div className="col-side">
            <ApplicantsSlider />
            <Interactions />
          </div>
        </div>

        <MyCommunities />
      </div>
    </div>
  );
}
