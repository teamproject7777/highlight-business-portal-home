# Highlight Business Portal — Home

New home page for the Highlight business portal (Next.js 15, App Router).

- Same sidebar and top bar as the live portal, with **Home** added at the top.
- No tabs and no repeated page titles: the home is a set of short snapshots, each row links to the full page.
- KPI cards: active jobs, job applicants, event registrations, post interactions.
- Snapshots: new applicants, upcoming events (with registrations), your open roles (applicants meter), recent interactions (likes / comments), from your network (latest news), talent communities (6 members + “+N”).
- "Across Highlight" feed: news, events and jobs from different companies, interleaved, in the post-card design.
- Mobile: sidebar is an off-canvas drawer opened from the ☰ button.

All content is sample data in `components/data.js` — replace with the portal API.

```bash
npm install
npm run dev
```
