// Fleet Hub · Administration
// Built from the Fleet Hub design canvas (artboard Admin.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './Admin.css';

export default class AdminScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = { f: 'soon' };
  }
  renderVals() {
    const S = {
      overdue: ['#F9DAD6', '#9B1C12', 'Overdue'],
      soon: ['#FCEFC7', '#7A4B00', 'Due in 30 days'],
      ok: ['#DDEFE9', '#0E5A47', 'Current'],
    };
    const all = [
      ['Annual DOT inspection', 'Truck 04', 'This week', 'overdue', 'Missing'],
      ['Registration renewal', 'Truck 05', 'In 14 days', 'soon', 'On file'],
      ['Annual DOT inspection', 'Truck 07', 'Next week', 'soon', 'On file'],
      ['Insurance card', 'All trucks', 'In 26 days', 'soon', 'On file'],
      ['Registration renewal', 'Truck 01', 'In 4 months', 'ok', 'On file'],
      ['Emissions test', 'Truck 08', 'In 5 months', 'ok', 'On file'],
      ['Annual DOT inspection', 'Truck 02', 'In 7 months', 'ok', 'On file'],
      ['Registration renewal', 'Truck 06', 'In 9 months', 'ok', 'On file'],
    ];
    const f = this.state.f;
    const rows = all
      .filter((r) => f === 'all' || r[3] === 'overdue' || (f === 'soon' && r[3] === 'soon'))
      .map(([item, truck, due, k, doc]) => ({
        item,
        truck,
        due,
        doc,
        bg: S[k][0],
        fg: S[k][1],
        status: S[k][2],
        docFg: doc === 'Missing' ? '#9B1C12' : '#5A6A6E',
      }));
    const filters = [
      ['soon', 'Needs action'],
      ['all', 'All'],
    ].map(([id, label]) => ({
      label,
      on: f === id ? 'true' : 'false',
      bg: f === id ? '#123C43' : '#fff',
      fg: f === id ? '#FAF7EC' : '#123C43',
      bd: f === id ? '#123C43' : '#CFC9B4',
      pick: () => this.setState({ f: id }),
    }));
    const vals: [string, number][] = [
      ['Truck 04', 92],
      ['Truck 02', 64],
      ['Truck 06', 48],
      ['Truck 01', 41],
      ['Truck 07', 38],
      ['Truck 05', 35],
      ['Truck 03', 30],
      ['Truck 08', 22],
    ];
    const costs = vals.map(([truck, v]) => ({ truck, pct: v, label: '$[—]', bar: v > 80 ? '#9B1C12' : '#123C43' }));
    return { rows, filters, costs };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-admin"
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
          <Link
            to="/explore/admin"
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
          <Link to="/later/reports">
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
                Administration{' '}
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
                Compliance and costs
              </h1>
            </div>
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
              Export monthly report
            </button>
          </header>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
            <section
              aria-labelledby="comp-h"
              style={{
                flex: '999 1 560px',
                minWidth: '0',
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: '20px 20px 8px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 12,
                }}
              >
                <h2
                  id="comp-h"
                  style={{
                    margin: '0',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 20,
                    fontWeight: 600,
                    color: '#123C43',
                  }}
                >
                  Due dates
                </h2>
                <div role="group" aria-label="Filter due dates" style={{ display: 'flex', gap: 8 }}>
                  {v.filters.map((f: any, $index: number) => (
                    <button
                      key={$index}
                      type="button"
                      className="chip"
                      aria-pressed={f.on}
                      onClick={f.pick}
                      style={{ background: f.bg, color: f.fg, border: `1.5px solid ${f.bd}` }}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 620 }}>
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>Truck</th>
                      <th>Due</th>
                      <th>Status</th>
                      <th>Document</th>
                    </tr>
                  </thead>
                  <tbody>
                    {v.rows.map((r: any, $index: number) => (
                      <tr key={$index}>
                        <td style={{ fontWeight: 600 }}>{r.item}</td>
                        <td>{r.truck}</td>
                        <td>{r.due}</td>
                        <td>
                          <span
                            style={{
                              background: r.bg,
                              color: r.fg,
                              padding: '4px 10px',
                              borderRadius: 999,
                              fontSize: 13,
                              fontWeight: 600,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {r.status}
                          </span>
                        </td>
                        <td style={{ color: r.docFg, fontWeight: 500 }}>{r.doc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <section
              aria-labelledby="cost-h"
              style={{
                flex: '1 1 340px',
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: 20,
              }}
            >
              <h2
                id="cost-h"
                style={{
                  margin: '0',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#123C43',
                }}
              >
                Cost per vehicle
              </h2>
              <div style={{ fontSize: 13, color: '#5A6A6E', margin: '4px 0 16px' }}>
                This month · fuel, repairs and maintenance
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {v.costs.map((c: any, $index: number) => (
                  <div
                    key={$index}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '72px 1fr 64px',
                      gap: 10,
                      alignItems: 'center',
                      fontSize: 14,
                    }}
                  >
                    <span style={{ fontWeight: 600, color: '#123C43' }}>{c.truck}</span>
                    <div style={{ height: 14, background: '#F2EED9', borderRadius: 99 }}>
                      <div style={{ height: 14, width: `${c.pct}%`, background: c.bar, borderRadius: 99 }}></div>
                    </div>
                    <span style={{ textAlign: 'right', color: '#263238', fontVariantNumeric: 'tabular-nums' }}>
                      {c.label}
                    </span>
                  </div>
                ))}
              </div>
              <div style={{ fontSize: 12, color: '#5A6A6E', marginTop: 16 }}>
                Dollar figures are placeholders until real costs come in.
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  }
}
