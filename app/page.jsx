import Icon from '../components/Icons';
import AppShell from '../components/Shell';
import {
  NewApplicants, UpcomingEvents, OpenRoles, RecentInteractions, FromNetwork, CommunitiesSnapshot,
} from '../components/Snapshots';
import Feed from '../components/Feed';
import { stats, company } from '../components/data';

function StatIcon({ s }) {
  if (s.icon === 'heart') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill={s.color} aria-hidden="true">
        <path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z" />
      </svg>
    );
  }
  return <Icon name={s.icon} size={22} width={2} color={s.color} />;
}

export default function HomePage() {
  return (
    <AppShell>
      <div className="greet">
        <h1>Good afternoon, {company.name}</h1>
        <p>Here&apos;s what needs your attention today.</p>
      </div>

      <section className="kpis" aria-label="Summary">
        {stats.map((s) => (
          <a key={s.label} href="#" className="kpi">
            <span className="kpi-ico" style={{ background: s.bg }}><StatIcon s={s} /></span>
            <span className="kpi-txt">
              <span className="kpi-label">{s.label}</span>
              <b>{s.value}</b>
              <em>{s.note}</em>
            </span>
          </a>
        ))}
      </section>

      <div className="snaps">
        <NewApplicants />
        <UpcomingEvents />
        <OpenRoles />
        <RecentInteractions />
        <FromNetwork />
        <CommunitiesSnapshot />
      </div>

      <Feed />
    </AppShell>
  );
}
