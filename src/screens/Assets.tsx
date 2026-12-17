// Fleet Hub · Fleet and equipment
// Built from the Fleet Hub design canvas (artboard Assets.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './Assets.css';

export default class AssetsScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    const T = (name, type, odo, mpg, fuel, cond, where) => ({ name, type, odo, mpg, fuel, cond, where });
    const E = (name, type, cat, last, cond, where, uses) => ({ name, type, cat, last, cond, where, uses });
    this.state = {
      tab: 'trucks',
      sel: 0,
      trucks: [
        T('Truck 01', '16 ft box truck · 2022', '31,950 mi', 12.1, 72, 4, 'Crew A'),
        T('Truck 02', '16 ft box truck · 2020', '49,300 mi', 11.2, 31, 3, 'Crew C'),
        T('Truck 03', 'Pickup + dump trailer · 2021', '38,400 mi', 14.6, 64, 4, 'Crew E'),
        T('Truck 04', '20 ft box truck · 2017', '112,800 mi', 9.1, 55, 2, 'In shop'),
        T('Truck 05', '16 ft box truck · 2023', '22,150 mi', 12.4, 80, 5, 'Crew F'),
        T('Truck 06', '16 ft box truck · 2019', '67,900 mi', 10.8, 18, 3, 'Crew D'),
        T('Truck 07', '20 ft box truck · 2021', '48,210 mi', 10.2, 46, 4, 'Crew B'),
        T('Truck 08', 'Cargo van · 2024', '9,800 mi', 17.9, 88, 5, 'Crew G'),
      ],
      equip: [
        E('Hot tub dolly', 'Heavy-duty, 2,000 lb', 'Specialized', '3 weeks ago', 4, 'Main yard', 'Hot tub removal'),
        E('Piano board', 'Skid board with straps', 'Specialized', '1 month ago', 4, 'Main yard', 'Piano removal'),
        E(
          'Stair-climbing hand truck',
          'Powered, 375 lb',
          'Specialized',
          '2 weeks ago',
          3,
          'Truck 07',
          'Appliances on stairs, Upstairs cleanouts',
        ),
        E(
          'Dump trailer 1',
          '7x14 ft, 14k GVWR',
          'Trailer',
          'Today',
          4,
          'Truck 03',
          'Construction debris, Shed demolition, Yard waste',
        ),
        E('Demo tool kit 1', 'Saw, bars, sledge', 'Tools', 'Today', 4, 'Truck 05', 'Shed demolition, Hot tub removal'),
        E('Appliance dolly 3', 'Hand truck, 800 lb', 'Dolly', 'Failed Tue', 2, 'Shop shelf', 'Appliances'),
        E('Furniture dolly set A', '4 dollies', 'Dolly', 'Today', 4, 'Truck 02', 'Furniture, Full cleanouts'),
        E('Strap kit B', '12 ratchet straps', 'Kit', 'Today', 3, 'Truck 06', 'All jobs'),
      ],
    };
  }
  renderVals() {
    const S = this.state;
    const isT = S.tab === 'trucks';
    const list = isT ? S.trucks : S.equip;
    const sel = list[Math.min(S.sel, list.length - 1)];
    const RC = (r) => (r <= 2 ? ['#F9DAD6', '#9B1C12'] : r === 3 ? ['#FCEFC7', '#7A4B00'] : ['#DDEFE9', '#0E5A47']);
    const rows = list.map((a, i) => ({
      name: a.name,
      type: a.type,
      cond: a.cond,
      rbg: RC(a.cond)[0],
      rfg: RC(a.cond)[1],
      bg: i === S.sel ? '#E9F1EF' : 'transparent',
      c2: isT ? a.odo : a.cat,
      c3: isT ? a.fuel : a.last,
      c3c: isT && a.fuel < 25 ? '#9B1C12' : '#123C43',
      hasBar: isT,
      noBar: !isT,
      c4: isT ? a.mpg + ' mpg' : a.where,
      pick: () => this.setState({ sel: i }),
    }));
    const W = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Like new'];
    const setCond = (n) => {
      const key = isT ? 'trucks' : 'equip';
      const arr = S[key].map((x, i) => (i === S.sel ? { ...x, cond: n } : x));
      this.setState({ [key]: arr });
    };
    const rate = [1, 2, 3, 4, 5].map((n) => {
      const on = sel.cond === n;
      const c = RC(n);
      return {
        n,
        on: on ? 'true' : 'false',
        bg: on ? c[1] : '#fff',
        fg: on ? '#fff' : c[1],
        bd: c[1],
        pick: () => setCond(n),
      };
    });
    const stats = isT
      ? [
          { k: 'Odometer', v: sel.odo },
          { k: 'Fuel level', v: sel.fuel + '%' },
          { k: 'Avg MPG, 30 days', v: sel.mpg },
          { k: 'Assigned', v: sel.where },
        ]
      : [
          { k: 'Category', v: sel.cat },
          { k: 'Last check', v: sel.last },
          { k: 'Location', v: sel.where },
          { k: 'Condition', v: W[sel.cond] },
        ];
    const log = isT
      ? [
          { a: 'Fuel · 24.1 gal', b: 'Tue · Crew' },
          { a: 'Fuel · 22.8 gal', b: 'Fri · Crew' },
          { a: 'Condition 4 → ' + sel.cond, b: 'Last service' },
        ]
      : [
          { a: 'Check passed', b: sel.last },
          { a: 'Moved to ' + sel.where, b: 'This week' },
          { a: 'Rated ' + sel.cond + ' / 5', b: 'Last check' },
        ];
    return {
      rows,
      rate,
      stats,
      log,
      sel,
      condWord: W[sel.cond],
      logTitle: isT ? 'Fuel and condition log' : 'History',
      hasUses: !isT,
      uses: isT ? '' : sel.uses,
      col2: isT ? 'Odometer' : 'Category',
      col3: isT ? 'Fuel level' : 'Last check',
      col4: isT ? 'MPG' : 'Location',
      tabs: [
        ['trucks', 'Trucks (8)'],
        ['equip', 'Equipment (8)'],
      ].map(([id, label]) => ({
        label,
        on: S.tab === id ? 'true' : 'false',
        bar: S.tab === id ? '#123C43' : 'transparent',
        fg: S.tab === id ? '#123C43' : '#5A6A6E',
        pick: () => this.setState({ tab: id, sel: 0 }),
      })),
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-assets"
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
          <Link
            to="/explore/assets"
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
            gap: 22,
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
                Tools · Fleet and equipment{' '}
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
                Every truck and tool, in one place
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
                Log fuel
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
                Add truck or equipment
              </button>
            </div>
          </header>
          <div
            role="tablist"
            aria-label="Asset type"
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
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
            <section
              aria-label="Asset list"
              style={{
                flex: '999 1 560px',
                minWidth: '0',
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: '8px 12px',
              }}
            >
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>{v.col2}</th>
                      <th>{v.col3}</th>
                      <th>{v.col4}</th>
                      <th>Condition</th>
                    </tr>
                  </thead>
                  <tbody>
                    {v.rows.map((r: any, $index: number) => (
                      <tr key={$index} style={{ background: r.bg }}>
                        <td>
                          <button
                            type="button"
                            onClick={r.pick}
                            style={{
                              font: 'inherit',
                              fontWeight: 600,
                              color: '#123C43',
                              background: 'none',
                              border: 'none',
                              padding: '0',
                              cursor: 'pointer',
                              textAlign: 'left',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {r.name}
                          </button>
                          <div style={{ fontSize: 12, color: '#5A6A6E' }}>{r.type}</div>
                        </td>
                        <td>{r.c2}</td>
                        <td>
                          {' '}
                          {r.hasBar ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <div style={{ width: 70, height: 8, background: '#F2EED9', borderRadius: 99 }}>
                                <div
                                  style={{ height: 8, width: `${r.c3}%`, background: r.c3c, borderRadius: 99 }}
                                ></div>
                              </div>
                              <span style={{ fontSize: 13 }}>{`${r.c3}%`}</span>
                            </div>
                          ) : null}
                          {r.noBar ? <>{r.c3}</> : null}{' '}
                        </td>
                        <td style={{ color: '#4A5356' }}>{r.c4}</td>
                        <td>
                          <span
                            style={{
                              background: r.rbg,
                              color: r.rfg,
                              fontWeight: 700,
                              padding: '3px 10px',
                              borderRadius: 999,
                              fontSize: 13,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {`${r.cond} / 5`}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <aside
              aria-labelledby="det-h"
              style={{
                flex: '1 1 340px',
                maxWidth: 420,
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div>
                <h2
                  id="det-h"
                  style={{
                    margin: '0',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 24,
                    fontWeight: 600,
                    color: '#123C43',
                  }}
                >
                  {v.sel.name}
                </h2>
                <div style={{ fontSize: 14, color: '#5A6A6E' }}>{`${v.sel.type} · ${v.sel.where}`}</div>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#123C43', marginBottom: 8 }}>Condition rating</div>
                <div role="radiogroup" aria-label="Condition rating" style={{ display: 'flex', gap: 6 }}>
                  {v.rate.map((x: any, $index: number) => (
                    <button
                      key={$index}
                      type="button"
                      role="radio"
                      aria-checked={x.on}
                      onClick={x.pick}
                      style={{
                        flex: 1,
                        minHeight: 44,
                        font: 'inherit',
                        fontWeight: 700,
                        fontSize: 16,
                        borderRadius: 10,
                        border: `1.5px solid ${x.bd}`,
                        background: x.bg,
                        color: x.fg,
                        cursor: 'pointer',
                      }}
                    >
                      {x.n}
                    </button>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: '#5A6A6E', marginTop: 6 }}>
                  {`${v.condWord} · rated by the shop after each service, and by crews on checks`}
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                {v.stats.map((s: any, $index: number) => (
                  <div key={$index} style={{ background: '#FAF7EC', borderRadius: 12, padding: 12 }}>
                    <div style={{ fontSize: 12, color: '#5A6A6E' }}>{s.k}</div>
                    <div style={{ fontWeight: 700, fontSize: 16, color: '#123C43' }}>{s.v}</div>
                  </div>
                ))}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#123C43', marginBottom: 6 }}>{v.logTitle}</div>
                {v.log.map((l: any, $index: number) => (
                  <div
                    key={$index}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: 13,
                      padding: '7px 0',
                      borderTop: '1px solid #ECE7D6',
                    }}
                  >
                    <span>{l.a}</span>
                    <span style={{ color: '#5A6A6E' }}>{l.b}</span>
                  </div>
                ))}
              </div>
              {v.hasUses ? (
                <div style={{ background: '#E9F1EF', borderRadius: 12, padding: 12, fontSize: 13 }}>
                  <span style={{ fontWeight: 700, color: '#123C43' }}>Auto-assigned to jobs:</span>
                  {` ${v.uses}`}
                </div>
              ) : null}
            </aside>
          </div>
        </main>
      </div>
    );
  }
}
