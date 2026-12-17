// Fleet Hub · Technical Service Center
// Built from the Fleet Hub design canvas (artboard Service.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './Service.css';

export default class ServiceScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = { tab: 'orders' };
  }
  renderVals() {
    const P = { High: ['#F9DAD6', '#9B1C12'], Medium: ['#FCEFC7', '#7A4B00'], Low: ['#DCE9E6', '#123C43'] };
    const card = (id, title, truck, meta, priority) => ({
      id,
      title,
      truck,
      meta,
      priority,
      pBg: P[priority][0],
      pFg: P[priority][1],
    });
    const raw = [
      ['Open', [card('WO-0143', 'Replace 2 ratchet straps', 'Truck 06', 'From kit check', 'Low')]],
      [
        'In progress',
        [card('WO-0142', 'Liftgate slow to raise: new pump', 'Truck 04', 'Tech: Jordan · pump arrived', 'High')],
      ],
      [
        'Waiting on parts',
        [card('WO-0144', 'Stair-climber battery', 'Stair-climbing hand truck', 'Part due Monday', 'Medium')],
      ],
      ['QA test', [card('WO-0139', 'Front brake pads replaced', 'Truck 02', 'Road test and sign-off', 'Medium')]],
      [
        'Done this week',
        [
          card('WO-0135', 'Oil and filter change', 'Truck 05', 'Closed Tuesday', 'Low'),
          card('WO-0134', 'Right mirror replaced', 'Truck 01', 'Closed Monday', 'Medium'),
        ],
      ],
    ];
    const cols = raw.map(([title, cards]) => ({ title, cards, count: cards.length }));
    const W = {
      overdue: ['#F9DAD6', '#9B1C12', 'Overdue'],
      soon: ['#FCEFC7', '#7A4B00', 'Due soon'],
      ok: ['#DDEFE9', '#0E5A47', 'On track'],
    };
    const pmRaw = [
      ['Truck 04', 'Annual DOT inspection', '12 months', 'Last January', 'This week', 'overdue'],
      ['Truck 02', 'Oil and filter', '5,000 mi', '44,660 mi', '49,660 mi', 'soon'],
      ['Truck 07', 'Annual DOT inspection', '12 months', 'Last December', 'Next week', 'soon'],
      ['Truck 01', 'Tire rotation', '7,500 mi', '31,400 mi', '38,900 mi', 'ok'],
      ['Truck 05', 'Oil and filter', '5,000 mi', '52,100 mi', '57,100 mi', 'ok'],
      ['Truck 08', 'Brake inspection', '6 months', 'September', 'March', 'ok'],
      ['All box trucks', 'Liftgate service', '6 months', 'August', 'February', 'ok'],
    ];
    const pm = pmRaw.map(([truck, svc, every, last, due, k]) => ({
      truck,
      svc,
      every,
      last,
      due,
      bg: W[k][0],
      fg: W[k][1],
      when: W[k][2],
    }));
    const tab = this.state.tab;
    const tabs = [
      ['orders', 'Work orders'],
      ['pm', 'Maintenance schedule'],
      ['parts', 'Parts inventory'],
      ['vendors', 'Vendors and warranties'],
    ].map(([id, label]) => ({
      label,
      on: tab === id ? 'true' : 'false',
      bar: tab === id ? '#123C43' : 'transparent',
      fg: tab === id ? '#123C43' : '#5A6A6E',
      pick: () => this.setState({ tab: id }),
    }));
    const L = (part, fits, have, min, loc) => ({
      part,
      fits,
      have,
      min,
      loc,
      low: have <= min,
      bg: have <= min ? '#FCEFC7' : '#DDEFE9',
      fg: have <= min ? '#7A4B00' : '#0E5A47',
      st: have <= min ? 'Reorder' : 'OK',
    });
    const parts = [
      L('Hydraulic fluid, 1 gal', 'All liftgates', 3, 4, 'Shelf A2'),
      L('Oil filter', 'Box trucks', 6, 3, 'Shelf B1'),
      L('Brake pads, front set', 'Box trucks', 1, 2, 'Shelf B4'),
      L('Ratchet straps', 'Strap kits', 9, 12, 'Cage'),
      L('Wiper blades', 'All trucks', 8, 4, 'Shelf C1'),
      L('Dolly wheels, 8 in', 'Appliance dollies', 4, 4, 'Shelf D2'),
      L('DEF fluid', 'Trucks 04, 07', 5, 2, 'Shelf A3'),
    ];
    const vendors = [
      { v: 'Hydraulics vendor', what: 'Liftgate pumps and hoses', w: 'Truck 04 pump · 1 year, to Dec 2027' },
      { v: 'Tire shop', what: 'Tires, rotation, alignment', w: 'Truck 01 tires · 40,000 mi' },
      { v: 'Truck dealer service', what: 'Engine, warranty work', w: 'Truck 05, 08 · factory warranty' },
      { v: 'Equipment supplier', what: 'Dollies, stair-climber, straps', w: 'Stair-climber battery · 2 years' },
    ];
    return {
      tabs,
      cols,
      pm,
      parts,
      vendors,
      showOrders: tab === 'orders',
      showPM: tab === 'pm',
      showParts: tab === 'parts',
      showVendors: tab === 'vendors',
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-service"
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
          <Link
            to="/later/service"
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
              JO
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.35, color: '#B5D3CE', minWidth: '0' }}>
              <div style={{ color: '#FAF7EC', fontWeight: 600 }}>Jordan Okafor</div>
              Shop tech ·{' '}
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
                Technical Service Center{' '}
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
                1 truck down, 4 open work orders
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
                border: 'none',
                background: '#123C43',
                color: '#FAF7EC',
                cursor: 'pointer',
              }}
            >
              New work order
            </button>
          </header>
          <div
            role="tablist"
            aria-label="Service views"
            style={{ display: 'flex', gap: 4, borderBottom: '1.5px solid #E6E1CF' }}
          >
            {v.tabs.map((t: any, $index: number) => (
              <button
                key={$index}
                type="button"
                role="tab"
                aria-selected={t.on}
                onClick={t.pick}
                style={{
                  font: 'inherit',
                  fontSize: 15,
                  fontWeight: 600,
                  padding: '12px 16px',
                  background: 'none',
                  border: 'none',
                  borderBottom: `3px solid ${t.bar}`,
                  marginBottom: -1.5,
                  color: t.fg,
                  cursor: 'pointer',
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
          {v.showOrders ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: 14,
                alignItems: 'start',
              }}
            >
              {v.cols.map((c: any, $index: number) => (
                <section
                  key={$index}
                  style={{
                    background: '#F2EED9',
                    borderRadius: 16,
                    padding: 14,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                  }}
                >
                  <h2
                    style={{
                      margin: '0',
                      padding: '2px 4px',
                      fontSize: 14,
                      fontWeight: 700,
                      color: '#123C43',
                      display: 'flex',
                      justifyContent: 'space-between',
                    }}
                  >
                    {c.title}
                    <span style={{ color: '#5A6A6E', fontWeight: 600 }}>{c.count}</span>
                  </h2>
                  {c.cards.map((w: any, $index: number) => (
                    <article
                      key={$index}
                      style={{
                        background: '#fff',
                        borderRadius: 12,
                        padding: 14,
                        border: '1px solid #ECE7D6',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                        <span style={{ fontSize: 12, color: '#5A6A6E', fontWeight: 600 }}>{w.id}</span>
                        <span
                          style={{
                            background: w.pBg,
                            color: w.pFg,
                            fontSize: 12,
                            fontWeight: 700,
                            padding: '2px 8px',
                            borderRadius: 999,
                          }}
                        >
                          {w.priority}
                        </span>
                      </div>
                      <Link
                        to="/later/work-order"
                        style={{
                          fontWeight: 600,
                          fontSize: 15,
                          lineHeight: 1.35,
                          color: '#263238',
                          textDecoration: 'none',
                        }}
                      >
                        {w.title}
                      </Link>
                      <div style={{ fontSize: 13, color: '#5A6A6E' }}>{`${w.truck} · ${w.meta}`}</div>
                    </article>
                  ))}
                </section>
              ))}
            </div>
          ) : null}
          {v.showPM ? (
            <section
              style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: '20px 20px 8px' }}
            >
              <h2
                style={{
                  margin: '0 0 12px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#123C43',
                }}
              >
                Preventive maintenance schedule
              </h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 680 }}>
                  <thead>
                    <tr>
                      <th>Truck</th>
                      <th>Service</th>
                      <th>Every</th>
                      <th>Last done</th>
                      <th>Due</th>
                      <th>When</th>
                    </tr>
                  </thead>
                  <tbody>
                    {v.pm.map((p: any, $index: number) => (
                      <tr key={$index}>
                        <td style={{ fontWeight: 600, color: '#123C43' }}>{p.truck}</td>
                        <td>{p.svc}</td>
                        <td style={{ color: '#5A6A6E' }}>{p.every}</td>
                        <td style={{ color: '#5A6A6E' }}>{p.last}</td>
                        <td>{p.due}</td>
                        <td>
                          <span
                            style={{
                              background: p.bg,
                              color: p.fg,
                              padding: '4px 10px',
                              borderRadius: 999,
                              fontSize: 13,
                              fontWeight: 600,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {p.when}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}
          {v.showParts ? (
            <section
              style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: '20px 20px 8px' }}
            >
              <h2
                style={{
                  margin: '0 0 12px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#123C43',
                }}
              >
                Parts inventory
              </h2>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 620 }}>
                  <thead>
                    <tr>
                      <th>Part</th>
                      <th>Fits</th>
                      <th>On hand</th>
                      <th>Reorder at</th>
                      <th>Location</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {v.parts.map((p: any, $index: number) => (
                      <tr key={$index}>
                        <td style={{ fontWeight: 600 }}>{p.part}</td>
                        <td style={{ color: '#5A6A6E' }}>{p.fits}</td>
                        <td>{p.have}</td>
                        <td style={{ color: '#5A6A6E' }}>{p.min}</td>
                        <td style={{ color: '#5A6A6E' }}>{p.loc}</td>
                        <td>
                          <span
                            style={{
                              background: p.bg,
                              color: p.fg,
                              padding: '4px 10px',
                              borderRadius: 999,
                              fontSize: 13,
                              fontWeight: 600,
                            }}
                          >
                            {p.st}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}
          {v.showVendors ? (
            <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
              {v.vendors.map((v: any, $index: number) => (
                <article
                  key={$index}
                  style={{
                    background: '#fff',
                    borderRadius: 16,
                    border: '1px solid #ECE7D6',
                    padding: 18,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 16, color: '#123C43' }}>{v.v}</div>
                  <div style={{ fontSize: 14, color: '#4A5356' }}>{v.what}</div>
                  <div style={{ fontSize: 13, background: '#E9F1EF', borderRadius: 8, padding: '8px 10px' }}>
                    <span style={{ fontWeight: 700 }}>Warranty:</span>
                    {` ${v.w}`}
                  </div>
                </article>
              ))}
            </section>
          ) : null}
          <section aria-labelledby="down-h" style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <div style={{ flex: '1 1 260px', background: '#123C43', color: '#FAF7EC', borderRadius: 16, padding: 20 }}>
              <h2 id="down-h" style={{ margin: '0', fontSize: 13, fontWeight: 600, color: '#B5D3CE' }}>
                Downtime this month
              </h2>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 36, fontWeight: 600, color: '#D7E862' }}
              >
                3.5 days
              </div>
              <div style={{ fontSize: 13, color: '#B5D3CE' }}>Across 2 trucks</div>
            </div>
            <div
              style={{
                flex: '1 1 260px',
                background: '#fff',
                border: '1px solid #ECE7D6',
                borderRadius: 16,
                padding: 20,
              }}
            >
              <h2 style={{ margin: '0', fontSize: 13, fontWeight: 600, color: '#5A6A6E' }}>Parts on order</h2>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 36, fontWeight: 600, color: '#123C43' }}
              >
                1
              </div>
              <div style={{ fontSize: 13, color: '#5A6A6E' }}>Stair-climber battery, due Monday</div>
            </div>
            <div
              style={{
                flex: '1 1 260px',
                background: '#fff',
                border: '1px solid #ECE7D6',
                borderRadius: 16,
                padding: 20,
              }}
            >
              <h2 style={{ margin: '0', fontSize: 13, fontWeight: 600, color: '#5A6A6E' }}>PM on time, last 90 days</h2>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 36, fontWeight: 600, color: '#123C43' }}
              >
                [RATE]
              </div>
              <div style={{ fontSize: 13, color: '#5A6A6E' }}>Fills in once real data exists</div>
            </div>
          </section>
        </main>
      </div>
    );
  }
}
