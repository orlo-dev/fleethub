// Fleet Hub · Reports
// Built from the Fleet Hub design canvas (artboard Reports.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './Reports.css';

export default class ReportsScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = {
      src: 'Failed checks',
      by: 'Asset',
      range: 'This month',
      view: 'Bar chart',
      saved: [
        { name: 'Weekly readiness', sub: 'Every Monday, 7 AM · to Danny, Sam' },
        { name: 'Downtime by truck', sub: 'Monthly · to Danny' },
        { name: 'Missed pre-trips', sub: 'Daily · to dispatch' },
        { name: 'Equipment repairs', sub: 'Monthly · to the shop' },
      ],
    };
  }
  renderVals() {
    const S = this.state;
    const SRC = {
      'Failed checks': 'Failed checks',
      'Work orders': 'Work orders opened',
      Downtime: 'Days out of service',
      'Missed checks': 'Checks not done on time',
      Incidents: 'Incidents reported',
      'Equipment use': 'Days assigned',
    };
    const BY = {
      Asset: ['Truck 01', 'Truck 02', 'Truck 03', 'Truck 04', 'Truck 05', 'Truck 06', 'Truck 07', 'Truck 08'],
      Crew: ['Crew A', 'Crew B', 'Crew C', 'Crew D', 'Crew E'],
      'Asset type': ['Box trucks', 'Pickups', 'Vans', 'Trailers', 'Dollies', 'Power tools'],
      Week: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    };
    let seed = 0;
    for (const ch of S.src + S.by + S.range) seed = (seed * 31 + ch.charCodeAt(0)) % 9973;
    const rnd = () => {
      seed = (seed * 7919 + 13) % 9973;
      return seed / 9973;
    };
    const mult = { 'This week': 1, 'This month': 4, 'Last 90 days': 12, 'This year': 40 }[S.range];
    const labels = BY[S.by];
    const vals = labels.map(() => Math.max(0, Math.round(rnd() * 3 * mult)));
    const max = Math.max(1, ...vals),
      sum = vals.reduce((a, b) => a + b, 0) || 1;
    const top = labels[vals.indexOf(Math.max(...vals))];
    const rows = labels.map((label, i) => ({
      label,
      val: vals[i],
      pct: Math.round((vals[i] / max) * 100),
      share: Math.round((vals[i] / sum) * 100) + '%',
      color: vals[i] === max ? '#9B1C12' : '#123C43',
    }));
    const pick = (key, list) =>
      list.map((label) => ({
        label,
        on: S[key] === label ? 'true' : 'false',
        bg: S[key] === label ? '#123C43' : '#fff',
        fg: S[key] === label ? '#FAF7EC' : '#123C43',
        bd: S[key] === label ? '#123C43' : '#CFC9B4',
        pick: () => this.setState({ [key]: label }),
      }));
    const groups = [
      { title: 'Report on', opts: pick('src', Object.keys(SRC)) },
      { title: 'Group by', opts: pick('by', Object.keys(BY)) },
      { title: 'Date range', opts: pick('range', ['This week', 'This month', 'Last 90 days', 'This year']) },
      { title: 'Show as', opts: pick('view', ['Bar chart', 'Table']) },
    ];
    const title = SRC[S.src] + ' by ' + S.by.toLowerCase();
    const already = S.saved.some((x) => x.name === title);
    return {
      groups,
      rows,
      title,
      range: S.range,
      measure: SRC[S.src],
      groupLabel: S.by,
      insight: top + ' has the most, ' + max + ' of ' + sum + ' in total (sample numbers).',
      isBar: S.view === 'Bar chart',
      isTable: S.view === 'Table',
      saved: S.saved,
      saveLabel: already ? 'Saved' : 'Save report',
      save: () => {
        if (!already) this.setState({ saved: [{ name: title, sub: S.range + ' · just saved' }, ...S.saved] });
      },
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-reports"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexWrap: 'wrap',
          fontFamily: 'Inter, system-ui, sans-serif',
          color: '#263238',
          background: '#FAF7EC',
        }}
      >
        <nav
          className="nav"
          aria-label="Fleet Hub"
          style={{
            flex: '1 1 240px',
            maxWidth: 260,
            background: '#123C43',
            padding: '24px 16px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            gap: 2,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, padding: '4px 12px 20px' }}>
            <img
              src={orloLogo}
              alt="Orlo Junk Removal"
              style={{ width: 80, height: 42, display: 'block', flex: 'none' }}
            />
            <div style={{ borderLeft: '1px solid #2B5961', paddingLeft: 12, whiteSpace: 'nowrap' }}>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: 17,
                  color: '#FAF7EC',
                  lineHeight: 1.1,
                }}
              >
                Fleet Hub
              </div>
              <div style={{ fontSize: 12, color: '#B5D3CE' }}>Fleet and equipment</div>
            </div>
          </div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '.08em',
              textTransform: 'uppercase',
              color: '#8FBDB5',
              padding: '6px 12px',
            }}
          >
            Workspaces
          </div>
          <Link to="/later/dashboard">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M3 11l9-8 9 8"></path>
              <path d="M5 10v10h14V10"></path>
            </svg>
            Dashboard
          </Link>
          <Link to="/explore/operations">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="7" height="7" rx="1"></rect>
              <rect x="14" y="3" width="7" height="7" rx="1"></rect>
              <rect x="3" y="14" width="7" height="7" rx="1"></rect>
              <rect x="14" y="14" width="7" height="7" rx="1"></rect>
            </svg>
            Operations Center
          </Link>
          <Link to="/explore/field">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="6" y="2" width="12" height="20" rx="2"></rect>
              <path d="M11 18h2"></path>
            </svg>
            Field Operations
          </Link>
          <Link to="/later/service">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"></path>
            </svg>
            Technical Service Center
          </Link>
          <Link to="/explore/admin">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <path d="M14 2v6h6M8 13h8M8 17h5"></path>
            </svg>
            Administration
          </Link>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: '.08em',
              textTransform: 'uppercase',
              color: '#8FBDB5',
              padding: '18px 12px 6px',
            }}
          >
            Tools
          </div>
          <Link to="/explore/schedule">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2"></rect>
              <path d="M16 2v4M8 2v4M3 10h18"></path>
            </svg>
            Schedule
          </Link>
          <Link to="/later/jobs">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="2" y="7" width="20" height="14" rx="2"></rect>
              <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"></path>
            </svg>
            Jobs and calculators
          </Link>
          <Link to="/explore/assets">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M21 8l-9-5-9 5v8l9 5 9-5z"></path>
              <path d="M3 8l9 5 9-5M12 13v8"></path>
            </svg>
            Fleet and equipment
          </Link>
          <Link to="/later/finance">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
            Finance
          </Link>
          <Link to="/later/checks">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M9 11l3 3 8-8"></path>
              <path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
            </svg>
            Check builder
          </Link>
          <Link
            to="/later/reports"
            aria-current="page"
            style={{ background: '#D7E862', color: '#123C43', fontWeight: 600 }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M3 3v18h18"></path>
              <path d="M8 17V11M13 17V7M18 17v-4"></path>
            </svg>
            Reports
          </Link>
          <Link to="/explore/people">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="9" cy="8" r="4"></circle>
              <path d="M1 21a8 8 0 0 1 16 0M17 4a4 4 0 0 1 0 8M23 21a8 8 0 0 0-5-7.4"></path>
            </svg>
            People and access
          </Link>
          <div
            style={{
              marginTop: 'auto',
              padding: '16px 12px 0',
              borderTop: '1px solid #2B5961',
              display: 'flex',
              gap: 10,
              alignItems: 'center',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                flex: 'none',
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: '#8FBDB5',
                color: '#123C43',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: 13,
              }}
            >
              DK
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.35, color: '#B5D3CE', minWidth: '0' }}>
              <div style={{ color: '#FAF7EC', fontWeight: 600 }}>Danny</div>
              Owner ·{' '}
              <Link
                to="/explore/sign-in"
                style={{ color: '#D7E862', display: 'inline', padding: '0', minHeight: '0', fontSize: 13 }}
              >
                Switch
              </Link>
            </div>
          </div>
        </nav>
        <main
          style={{
            flex: '999 1 560px',
            minWidth: '0',
            padding: '32px 40px 48px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          <header
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  gap: 8,
                  alignItems: 'center',
                  fontSize: 13,
                  color: '#5A6A6E',
                  fontWeight: 500,
                }}
              >
                Tools · Reports{' '}
                <span
                  style={{ background: '#E6E1CF', color: '#4A5356', padding: '2px 8px', borderRadius: 6, fontSize: 12 }}
                >
                  Sample data
                </span>
              </div>
              <h1
                style={{
                  margin: '6px 0 0',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 34,
                  fontWeight: 600,
                  color: '#123C43',
                  letterSpacing: '-0.01em',
                }}
              >
                Build a report
              </h1>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                style={{
                  font: 'inherit',
                  fontSize: 14,
                  fontWeight: 600,
                  padding: '12px 18px',
                  borderRadius: 10,
                  border: '1.5px solid #123C43',
                  background: 'transparent',
                  color: '#123C43',
                  cursor: 'pointer',
                }}
              >
                Export CSV or PDF
              </button>
              <button
                type="button"
                onClick={v.save}
                style={{
                  font: 'inherit',
                  fontSize: 14,
                  fontWeight: 600,
                  padding: '12px 18px',
                  borderRadius: 10,
                  border: 'none',
                  background: '#123C43',
                  color: '#FAF7EC',
                  cursor: 'pointer',
                }}
              >
                {v.saveLabel}
              </button>
            </div>
          </header>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
            <section
              aria-label="Report settings"
              style={{
                flex: '1 1 300px',
                maxWidth: 360,
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 18,
              }}
            >
              {v.groups.map((g: any, $index: number) => (
                <fieldset key={$index} style={{ border: 'none', margin: '0', padding: '0' }}>
                  <legend style={{ fontSize: 13, fontWeight: 700, color: '#123C43', marginBottom: 8 }}>
                    {g.title}
                  </legend>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {g.opts.map((o: any, $index: number) => (
                      <button
                        key={$index}
                        type="button"
                        className="chip"
                        aria-pressed={o.on}
                        onClick={o.pick}
                        style={{ background: o.bg, color: o.fg, border: `1.5px solid ${o.bd}` }}
                      >
                        {o.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
              ))}
              <div style={{ borderTop: '1px solid #ECE7D6', paddingTop: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#123C43', marginBottom: 8 }}>
                  Send it automatically
                </div>
                <select
                  aria-label="Schedule"
                  style={{
                    width: '100%',
                    font: 'inherit',
                    fontSize: 14,
                    padding: 10,
                    borderRadius: 10,
                    border: '1.5px solid #CFC9B4',
                    background: '#fff',
                  }}
                >
                  <option>Don't send</option>
                  <option>Every Monday, 7 AM</option>
                  <option>First of the month</option>
                  <option>Every day after the last check</option>
                </select>
              </div>
            </section>
            <div style={{ flex: '999 1 560px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: 20 }}>
              <section
                aria-labelledby="prev-h"
                style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: 24 }}
              >
                <div style={{ fontSize: 13, color: '#5A6A6E', fontWeight: 600 }}>{`Preview · ${v.range}`}</div>
                <h2
                  id="prev-h"
                  style={{
                    margin: '4px 0 4px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 24,
                    fontWeight: 600,
                    color: '#123C43',
                  }}
                >
                  {v.title}
                </h2>
                <div style={{ fontSize: 14, color: '#4A5356', marginBottom: 20 }}>{v.insight}</div>
                {v.isBar ? (
                  <div role="img" aria-label={v.title} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {v.rows.map((r: any, $index: number) => (
                      <div
                        key={$index}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '130px 1fr 56px',
                          gap: 12,
                          alignItems: 'center',
                          fontSize: 14,
                        }}
                      >
                        <span style={{ fontWeight: 600, color: '#263238' }}>{r.label}</span>
                        <div style={{ height: 22, background: '#F2EED9', borderRadius: 6 }}>
                          <div style={{ height: 22, width: `${r.pct}%`, background: r.color, borderRadius: 6 }}></div>
                        </div>
                        <span style={{ textAlign: 'right', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                          {r.val}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : null}
                {v.isTable ? (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 420 }}>
                      <thead>
                        <tr>
                          <th>{v.groupLabel}</th>
                          <th style={{ textAlign: 'right' }}>{v.measure}</th>
                          <th style={{ textAlign: 'right' }}>Share</th>
                        </tr>
                      </thead>
                      <tbody>
                        {v.rows.map((r: any, $index: number) => (
                          <tr key={$index}>
                            <td style={{ fontWeight: 600 }}>{r.label}</td>
                            <td style={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{r.val}</td>
                            <td style={{ textAlign: 'right', color: '#5A6A6E' }}>{r.share}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </section>
              <section aria-labelledby="saved-h" style={{ background: '#F2EED9', borderRadius: 16, padding: 20 }}>
                <h2
                  id="saved-h"
                  style={{
                    margin: '0 0 10px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 18,
                    fontWeight: 600,
                    color: '#123C43',
                  }}
                >
                  Saved reports
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
                  {v.saved.map((s: any, $index: number) => (
                    <div key={$index} style={{ background: '#fff', borderRadius: 12, padding: 14 }}>
                      <div style={{ fontWeight: 600, fontSize: 14 }}>{s.name}</div>
                      <div style={{ fontSize: 12, color: '#5A6A6E', marginTop: 2 }}>{s.sub}</div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>
    );
  }
}
