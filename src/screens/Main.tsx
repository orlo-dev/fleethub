// Fleet Hub · Operations Center
// Built from the Fleet Hub design canvas (artboard Main.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './Main.css';

export default class MainScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = { filter: 'all', kind: 'trucks' };
  }
  renderVals() {
    const C = { ready: ['#DDEFE9', '#0E5A47'], attn: ['#FCEFC7', '#7A4B00'], out: ['#F9DAD6', '#9B1C12'] };
    const all = [
      {
        name: 'Truck 01',
        type: '16 ft box truck',
        crew: 'Crew A',
        trip: 'Passed 6:58',
        kit: 'Complete',
        issues: 'None',
        s: 'ready',
        service: 'In 1,200 mi',
      },
      {
        name: 'Truck 02',
        type: '16 ft box truck',
        crew: 'Crew C',
        trip: 'Passed 7:05',
        kit: 'Complete',
        issues: 'None',
        s: 'ready',
        service: 'In 340 mi',
      },
      {
        name: 'Truck 03',
        type: 'Dump trailer + pickup',
        crew: 'Crew E',
        trip: 'Passed 7:02',
        kit: 'Complete',
        issues: 'None',
        s: 'ready',
        service: 'In 2,900 mi',
      },
      {
        name: 'Truck 04',
        type: '20 ft box truck',
        crew: 'Unassigned',
        trip: 'Failed 7:12',
        kit: 'Complete',
        issues: '1 · Liftgate',
        s: 'out',
        service: 'In shop',
      },
      {
        name: 'Truck 05',
        type: '16 ft box truck',
        crew: 'Crew F',
        trip: 'Passed 7:15',
        kit: 'Complete',
        issues: 'None',
        s: 'ready',
        service: 'In 800 mi',
      },
      {
        name: 'Truck 06',
        type: '16 ft box truck',
        crew: 'Crew D',
        trip: 'Passed 7:20',
        kit: '2 straps missing',
        issues: '1 · Kit',
        s: 'attn',
        service: 'In 1,500 mi',
      },
      {
        name: 'Truck 07',
        type: '20 ft box truck',
        crew: 'Crew B',
        trip: 'Not started',
        kit: 'Not checked',
        issues: 'None',
        s: 'ready',
        service: 'In 600 mi',
      },
      {
        name: 'Truck 08',
        type: 'Cargo van',
        crew: 'Crew G',
        trip: 'Not started',
        kit: 'Not checked',
        issues: 'None',
        s: 'ready',
        service: 'In 4,100 mi',
      },
    ];
    const equip = [
      {
        name: 'Appliance dolly 1',
        type: 'Hand truck, 800 lb',
        crew: 'Crew A · Truck 01',
        trip: 'Passed 6:58',
        kit: 'On Truck 01',
        issues: 'None',
        s: 'ready',
        service: 'Check monthly',
      },
      {
        name: 'Appliance dolly 2',
        type: 'Hand truck, 800 lb',
        crew: 'Crew B · Truck 07',
        trip: 'Not started',
        kit: 'On Truck 07',
        issues: 'None',
        s: 'ready',
        service: 'Check monthly',
      },
      {
        name: 'Appliance dolly 3',
        type: 'Hand truck, 800 lb',
        crew: 'Unassigned',
        trip: 'Failed Tue',
        kit: 'Shop shelf',
        issues: '1 · Strap ratchet',
        s: 'out',
        service: 'In shop',
      },
      {
        name: 'Furniture dolly set A',
        type: '4 dollies',
        crew: 'Crew C · Truck 02',
        trip: 'Passed 7:05',
        kit: 'On Truck 02',
        issues: 'None',
        s: 'ready',
        service: 'Check monthly',
      },
      {
        name: 'Strap kit B',
        type: '12 ratchet straps',
        crew: 'Crew D · Truck 06',
        trip: 'Passed 7:20',
        kit: 'On Truck 06',
        issues: '1 · 2 missing',
        s: 'attn',
        service: 'Restock',
      },
      {
        name: 'Dump trailer 1',
        type: '7x14 ft, 14k GVWR',
        crew: 'Crew E · Truck 03',
        trip: 'Passed 7:02',
        kit: 'Hitched to Truck 03',
        issues: 'None',
        s: 'ready',
        service: 'In 3 weeks',
      },
      {
        name: 'Demo tool kit 1',
        type: 'Saw, bars, sledge',
        crew: 'Crew F · Truck 05',
        trip: 'Passed 7:15',
        kit: 'On Truck 05',
        issues: 'None',
        s: 'ready',
        service: 'Blades in 2 weeks',
      },
      {
        name: 'PPE kits (8)',
        type: 'Gloves, glasses, vests',
        crew: 'All crews',
        trip: 'Passed 7:00',
        kit: 'Main yard',
        issues: 'None',
        s: 'ready',
        service: 'Restock Friday',
      },
    ];
    const label = { ready: 'Ready', attn: 'Needs attention', out: 'Out of service' };
    const f = this.state.filter;
    const src = this.state.kind === 'trucks' ? all : equip;
    const trucks = src
      .filter((t) => f === 'all' || t.s === f)
      .map((t) => ({
        ...t,
        status: label[t.s],
        bg: C[t.s][0],
        fg: C[t.s][1],
        tc: t.trip.startsWith('Failed') ? '#9B1C12' : t.trip === 'Not started' ? '#5A6A6E' : '#263238',
        tw: t.trip.startsWith('Failed') ? 600 : 400,
      }));
    const kinds = [
      ['trucks', 'Trucks'],
      ['equip', 'Equipment'],
    ].map(([id, label]) => ({
      label,
      on: this.state.kind === id ? 'true' : 'false',
      bg: this.state.kind === id ? '#fff' : 'transparent',
      fg: this.state.kind === id ? '#123C43' : '#4A5356',
      pick: () => this.setState({ kind: id, filter: 'all' }),
    }));
    const defs = [
      ['all', 'All'],
      ['ready', 'Ready'],
      ['attn', 'Needs attention'],
      ['out', 'Out of service'],
    ];
    const filters = defs.map(([id, l]) => ({
      label: l,
      pressed: f === id ? 'true' : 'false',
      bg: f === id ? '#123C43' : '#fff',
      fg: f === id ? '#FAF7EC' : '#123C43',
      bd: f === id ? '#123C43' : '#CFC9B4',
      pick: () => this.setState({ filter: id }),
    }));
    return { trucks, filters, kinds };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-main"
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
          <Link
            to="/explore/operations"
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
              SR
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.35, color: '#B5D3CE', minWidth: '0' }}>
              <div style={{ color: '#FAF7EC', fontWeight: 600 }}>Sam Rivera</div>
              Dispatcher ·{' '}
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
                Operations Center · Thursday, 7:30 AM{' '}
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
                Good morning. 6 of 8 trucks and 6 of 8 equipment items are ready.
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
                Log incident
              </button>
              <button
                type="button"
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
                Assign trucks to crews
              </button>
            </div>
          </header>
          <section
            aria-label="Today at a glance"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 16 }}
          >
            <div style={{ background: '#fff', borderRadius: 16, padding: '18px 20px', border: '1px solid #ECE7D6' }}>
              <div style={{ fontSize: 13, color: '#5A6A6E', fontWeight: 500 }}>Ready</div>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 36, fontWeight: 600, color: '#0E5A47' }}
              >
                6
              </div>
            </div>
            <div style={{ background: '#fff', borderRadius: 16, padding: '18px 20px', border: '1px solid #ECE7D6' }}>
              <div style={{ fontSize: 13, color: '#5A6A6E', fontWeight: 500 }}>Needs attention</div>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 36, fontWeight: 600, color: '#8A5300' }}
              >
                1
              </div>
            </div>
            <div style={{ background: '#fff', borderRadius: 16, padding: '18px 20px', border: '1px solid #ECE7D6' }}>
              <div style={{ fontSize: 13, color: '#5A6A6E', fontWeight: 500 }}>Out of service</div>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 36, fontWeight: 600, color: '#A3241A' }}
              >
                1
              </div>
            </div>
            <div style={{ background: '#fff', borderRadius: 16, padding: '18px 20px', border: '1px solid #ECE7D6' }}>
              <div style={{ fontSize: 13, color: '#5A6A6E', fontWeight: 500 }}>Pre-trip inspections</div>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 36, fontWeight: 600, color: '#123C43' }}
              >
                5<span style={{ fontSize: 20, color: '#5A6A6E' }}> of 8 done</span>
              </div>
            </div>
            <div style={{ background: '#123C43', borderRadius: 16, padding: '18px 20px' }}>
              <div style={{ fontSize: 13, color: '#B5D3CE', fontWeight: 500 }}>Open issues</div>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 36, fontWeight: 600, color: '#D7E862' }}
              >
                3
              </div>
            </div>
          </section>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
            <section
              aria-labelledby="board-h"
              style={{
                flex: '999 1 620px',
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
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <h2
                    id="board-h"
                    style={{
                      margin: '0',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: 20,
                      fontWeight: 600,
                      color: '#123C43',
                    }}
                  >
                    Readiness board
                  </h2>
                  <div
                    role="tablist"
                    aria-label="Asset type"
                    style={{ display: 'flex', background: '#F2EED9', borderRadius: 10, padding: 3 }}
                  >
                    {v.kinds.map((k: any, $index: number) => (
                      <button
                        key={$index}
                        type="button"
                        role="tab"
                        aria-selected={k.on}
                        onClick={k.pick}
                        style={{
                          font: 'inherit',
                          fontSize: 13,
                          fontWeight: 600,
                          padding: '7px 14px',
                          borderRadius: 8,
                          border: 'none',
                          cursor: 'pointer',
                          background: k.bg,
                          color: k.fg,
                        }}
                      >
                        {k.label}
                      </button>
                    ))}
                  </div>
                </div>
                <div role="group" aria-label="Filter trucks" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {v.filters.map((f: any, $index: number) => (
                    <button
                      key={$index}
                      type="button"
                      className="chip"
                      aria-pressed={f.pressed}
                      onClick={f.pick}
                      style={{ background: f.bg, color: f.fg, border: `1.5px solid ${f.bd}` }}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 720 }}>
                  <thead>
                    <tr>
                      <th>Asset</th>
                      <th>Assigned to</th>
                      <th>Last check</th>
                      <th>Kit / location</th>
                      <th>Open issues</th>
                      <th>Status</th>
                      <th>Next service</th>
                    </tr>
                  </thead>
                  <tbody>
                    {v.trucks.map((t: any, $index: number) => (
                      <tr key={$index}>
                        <td style={{ minWidth: 150 }}>
                          <div style={{ fontWeight: 600, color: '#123C43', whiteSpace: 'nowrap' }}>{t.name}</div>
                          <div style={{ fontSize: 12, color: '#5A6A6E' }}>{t.type}</div>
                        </td>
                        <td>{t.crew}</td>
                        <td style={{ color: t.tc, fontWeight: t.tw, whiteSpace: 'nowrap' }}>{t.trip}</td>
                        <td>{t.kit}</td>
                        <td>{t.issues}</td>
                        <td>
                          <span
                            style={{
                              background: t.bg,
                              color: t.fg,
                              padding: '4px 10px',
                              borderRadius: 999,
                              fontSize: 13,
                              fontWeight: 600,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {t.status}
                          </span>
                        </td>
                        <td style={{ color: '#5A6A6E' }}>{t.service}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <aside style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <section
                aria-labelledby="iss-h"
                style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: 20 }}
              >
                <h2
                  id="iss-h"
                  style={{
                    margin: '0 0 12px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 18,
                    fontWeight: 600,
                    color: '#123C43',
                  }}
                >
                  Reported this morning
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: 52,
                        height: 52,
                        borderRadius: 10,
                        background: '#DCE9E6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#123C43" strokeWidth="2">
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                        <circle cx="12" cy="13" r="4"></circle>
                      </svg>
                    </div>
                    <div style={{ fontSize: 14, lineHeight: 1.4 }}>
                      <div style={{ fontWeight: 600 }}>Truck 04 · Liftgate slow to raise</div>
                      <div style={{ color: '#5A6A6E', fontSize: 13 }}>Crew B at pre-trip · 7:12 AM · 2 photos</div>
                      <Link to="/later/work-order" style={{ fontSize: 13, fontWeight: 600 }}>
                        Open work order
                      </Link>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div
                      aria-hidden="true"
                      style={{
                        flex: 'none',
                        width: 52,
                        height: 52,
                        borderRadius: 10,
                        background: '#DCE9E6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#123C43" strokeWidth="2">
                        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                        <circle cx="12" cy="13" r="4"></circle>
                      </svg>
                    </div>
                    <div style={{ fontSize: 14, lineHeight: 1.4 }}>
                      <div style={{ fontWeight: 600 }}>Truck 06 · Missing 2 ratchet straps</div>
                      <div style={{ color: '#5A6A6E', fontSize: 13 }}>Crew D at kit check · 7:20 AM · 1 photo</div>
                    </div>
                  </div>
                </div>
              </section>
              <section aria-labelledby="due-h" style={{ background: '#F2EED9', borderRadius: 16, padding: 20 }}>
                <h2
                  id="due-h"
                  style={{
                    margin: '0 0 10px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 18,
                    fontWeight: 600,
                    color: '#123C43',
                  }}
                >
                  Coming up
                </h2>
                <ul style={{ margin: '0', paddingLeft: 18, fontSize: 14, lineHeight: 1.7 }}>
                  <li>Truck 02 oil change in 340 miles</li>
                  <li>Truck 05 registration renews in 14 days</li>
                  <li>Truck 07 annual inspection next week</li>
                </ul>
                <Link
                  to="/explore/admin"
                  style={{ display: 'inline-block', marginTop: 8, fontSize: 13, fontWeight: 600 }}
                >
                  See all due dates
                </Link>
              </section>
            </aside>
          </div>
        </main>
      </div>
    );
  }
}
