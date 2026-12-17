// Fleet Hub · Dashboard
// Built from the Fleet Hub design canvas (artboard Dashboard.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './Dashboard.css';

export default class DashboardScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = {
      editing: false,
      show: {
        today: true,
        ready: true,
        fuel: true,
        condition: true,
        finance: true,
        alerts: true,
        jobs: true,
        calc: true,
        service: false,
        safety: false,
      },
    };
  }
  renderVals() {
    const S = this.state;
    const names = {
      today: "Today's work",
      ready: 'Readiness',
      fuel: 'Fuel',
      condition: 'Condition ratings',
      finance: 'Finance',
      alerts: 'Needs you',
      jobs: 'Jobs by type',
      calc: 'Quick calculators',
      service: 'Shop',
      safety: 'Safety',
    };
    const catalog = Object.keys(names).map((k) => ({
      label: names[k],
      on: !!S.show[k],
      toggle: () => this.setState({ show: { ...S.show, [k]: !S.show[k] } }),
    }));
    const fuel = [
      ['Truck 06', 18],
      ['Truck 02', 31],
      ['Truck 07', 46],
      ['Truck 01', 72],
    ].map(([t, pct]: any[]) => ({ t, pct, c: pct < 25 ? '#9B1C12' : '#123C43' }));
    const W = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Like new'];
    const cond = [
      ['Truck 04', 2],
      ['Truck 02', 3],
      ['Truck 06', 3],
      ['Truck 07', 4],
      ['Truck 08', 5],
    ].map(([t, r]: any[]) => ({
      t,
      r,
      word: W[r],
      bg: r <= 2 ? '#F9DAD6' : r === 3 ? '#FCEFC7' : '#DDEFE9',
      fg: r <= 2 ? '#9B1C12' : r === 3 ? '#7A4B00' : '#0E5A47',
    }));
    const jt: [string, number][] = [
      ['Full cleanouts', 14],
      ['Furniture', 11],
      ['Appliances', 8],
      ['Construction debris', 5],
      ['Hot tubs and sheds', 3],
    ];
    const jobTypes = jt.map(([t, n]) => ({ t, n, pct: Math.round((n / 14) * 100) }));
    return {
      catalog,
      fuel,
      cond,
      jobTypes,
      show: S.show,
      editing: S.editing,
      editLabel: S.editing ? 'Done' : 'Edit widgets',
      editBg: S.editing ? '#123C43' : 'transparent',
      editFg: S.editing ? '#FAF7EC' : '#123C43',
      toggleEdit: () => this.setState({ editing: !S.editing }),
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-dashboard"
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
          <Link
            to="/later/dashboard"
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
                Dashboard · Thursday, 7:30 AM{' '}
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
                Good morning, Danny. Here's today.
              </h1>
            </div>
            <button
              type="button"
              onClick={v.toggleEdit}
              style={{
                font: 'inherit',
                fontSize: 14,
                fontWeight: 600,
                padding: '12px 18px',
                borderRadius: 10,
                border: '1.5px solid #123C43',
                background: v.editBg,
                color: v.editFg,
                cursor: 'pointer',
              }}
            >
              {v.editLabel}
            </button>
          </header>
          {v.editing ? (
            <section
              aria-label="Choose widgets"
              style={{ background: '#fff', border: '1.5px dashed #8FBDB5', borderRadius: 16, padding: '16px 18px' }}
            >
              <div style={{ fontSize: 14, fontWeight: 700, color: '#123C43', marginBottom: 10 }}>
                Show these widgets
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {v.catalog.map((w: any, $index: number) => (
                  <label
                    key={$index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 12px',
                      borderRadius: 10,
                      background: '#FAF7EC',
                      fontSize: 14,
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={w.on}
                      onChange={w.toggle}
                      style={{ width: 18, height: 18, accentColor: '#123C43' }}
                    />
                    {w.label}
                  </label>
                ))}
              </div>
            </section>
          ) : null}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
              gap: 16,
              alignItems: 'start',
            }}
          >
            {v.show.today ? (
              <section style={{ background: '#123C43', color: '#FAF7EC', borderRadius: 16, padding: 20 }}>
                <h2 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: '#B5D3CE' }}>Today's work</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: 34,
                        fontWeight: 600,
                        color: '#D7E862',
                      }}
                    >
                      12
                    </div>
                    <div style={{ fontSize: 13, color: '#B5D3CE' }}>Jobs</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 34, fontWeight: 600 }}>5</div>
                    <div style={{ fontSize: 13, color: '#B5D3CE' }}>Crews out</div>
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 34, fontWeight: 600 }}>2</div>
                    <div style={{ fontSize: 13, color: '#B5D3CE' }}>Need special gear</div>
                  </div>
                </div>
                <Link
                  to="/explore/schedule"
                  style={{ display: 'inline-block', marginTop: 14, color: '#D7E862', fontSize: 13, fontWeight: 600 }}
                >
                  Open schedule
                </Link>
              </section>
            ) : null}
            {v.show.ready ? (
              <section style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 16, padding: 20 }}>
                <h2 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: '#5A6A6E' }}>Readiness</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>
                      <span>Trucks</span>
                      <span>6 of 8 ready</span>
                    </div>
                    <div
                      style={{
                        height: 12,
                        background: '#F2EED9',
                        borderRadius: 99,
                        marginTop: 6,
                        display: 'flex',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '75%', background: '#0E5A47' }}></div>
                      <div style={{ width: '12.5%', background: '#E0A526' }}></div>
                      <div style={{ width: '12.5%', background: '#9B1C12' }}></div>
                    </div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>
                      <span>Equipment</span>
                      <span>6 of 8 ready</span>
                    </div>
                    <div
                      style={{
                        height: 12,
                        background: '#F2EED9',
                        borderRadius: 99,
                        marginTop: 6,
                        display: 'flex',
                        overflow: 'hidden',
                      }}
                    >
                      <div style={{ width: '75%', background: '#0E5A47' }}></div>
                      <div style={{ width: '12.5%', background: '#E0A526' }}></div>
                      <div style={{ width: '12.5%', background: '#9B1C12' }}></div>
                    </div>
                  </div>
                  <div style={{ fontSize: 12, color: '#5A6A6E' }}>
                    Green ready · amber needs attention · red out of service
                  </div>
                </div>
                <Link
                  to="/explore/operations"
                  style={{ display: 'inline-block', marginTop: 12, fontSize: 13, fontWeight: 600 }}
                >
                  Readiness board
                </Link>
              </section>
            ) : null}
            {v.show.fuel ? (
              <section style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 16, padding: 20 }}>
                <h2 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: '#5A6A6E' }}>Fuel</h2>
                <div style={{ display: 'flex', gap: 20, marginBottom: 14 }}>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: 28,
                        fontWeight: 600,
                        color: '#123C43',
                      }}
                    >
                      11.4
                    </div>
                    <div style={{ fontSize: 12, color: '#5A6A6E' }}>Avg MPG, 30 days</div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: 28,
                        fontWeight: 600,
                        color: '#123C43',
                      }}
                    >
                      $1,860
                    </div>
                    <div style={{ fontSize: 12, color: '#5A6A6E' }}>Fuel spend this month</div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {v.fuel.map((f: any, $index: number) => (
                    <div
                      key={$index}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '70px 1fr 40px',
                        gap: 8,
                        alignItems: 'center',
                        fontSize: 13,
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>{f.t}</span>
                      <div style={{ height: 10, background: '#F2EED9', borderRadius: 99 }}>
                        <div style={{ height: 10, width: `${f.pct}%`, background: f.c, borderRadius: 99 }}></div>
                      </div>
                      <span style={{ textAlign: 'right' }}>{`${f.pct}%`}</span>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: '#5A6A6E', marginTop: 8 }}>
                  Lowest tanks first · from crew fuel logs
                </div>
              </section>
            ) : null}
            {v.show.condition ? (
              <section style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 16, padding: 20 }}>
                <h2 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: '#5A6A6E' }}>
                  Condition ratings
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {v.cond.map((c: any, $index: number) => (
                    <div
                      key={$index}
                      style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 14 }}
                    >
                      <span style={{ fontWeight: 600 }}>{c.t}</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ fontSize: 12, color: '#5A6A6E' }}>{c.word}</span>
                        <span
                          style={{
                            background: c.bg,
                            color: c.fg,
                            fontWeight: 700,
                            padding: '2px 10px',
                            borderRadius: 999,
                            fontSize: 13,
                          }}
                        >
                          {`${c.r} / 5`}
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/explore/assets"
                  style={{ display: 'inline-block', marginTop: 12, fontSize: 13, fontWeight: 600 }}
                >
                  All assets
                </Link>
              </section>
            ) : null}
            {v.show.finance ? (
              <section style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 16, padding: 20 }}>
                <h2 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: '#5A6A6E' }}>
                  Finance this month
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                      <span style={{ fontWeight: 600 }}>Repairs vs budget</span>
                      <span>$2,140 of $3,000</span>
                    </div>
                    <div style={{ height: 10, background: '#F2EED9', borderRadius: 99, marginTop: 6 }}>
                      <div style={{ height: 10, width: '71%', background: '#123C43', borderRadius: 99 }}></div>
                    </div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                      <span style={{ fontWeight: 600 }}>Fleet cost per job</span>
                      <span>$48</span>
                    </div>
                  </div>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                      <span style={{ fontWeight: 600 }}>Truck 04 repairs this year</span>
                      <span style={{ color: '#9B1C12', fontWeight: 600 }}>Over budget</span>
                    </div>
                  </div>
                </div>
                <Link
                  to="/later/finance"
                  style={{ display: 'inline-block', marginTop: 12, fontSize: 13, fontWeight: 600 }}
                >
                  Finance and replace vs repair
                </Link>
              </section>
            ) : null}
            {v.show.alerts ? (
              <section style={{ background: '#F2EED9', borderRadius: 16, padding: 20 }}>
                <h2 style={{ margin: '0 0 10px', fontSize: 14, fontWeight: 600, color: '#4A5356' }}>Needs you</h2>
                <ul style={{ margin: '0', paddingLeft: 18, fontSize: 14, lineHeight: 1.7 }}>
                  <li>
                    <Link to="/later/work-order">Truck 04 liftgate repair</Link> is ready for QA soon
                  </li>
                  <li>Crew D short 2 straps for a debris job</li>
                  <li>Hot tub job at 10:30 needs the hot tub dolly</li>
                  <li>Truck 05 registration in 14 days</li>
                </ul>
              </section>
            ) : null}
            {v.show.jobs ? (
              <section style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 16, padding: 20 }}>
                <h2 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: '#5A6A6E' }}>
                  Jobs by type, this week
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {v.jobTypes.map((j: any, $index: number) => (
                    <div
                      key={$index}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '130px 1fr 28px',
                        gap: 8,
                        alignItems: 'center',
                        fontSize: 13,
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>{j.t}</span>
                      <div style={{ height: 10, background: '#F2EED9', borderRadius: 99 }}>
                        <div style={{ height: 10, width: `${j.pct}%`, background: '#8FBDB5', borderRadius: 99 }}></div>
                      </div>
                      <span style={{ textAlign: 'right' }}>{j.n}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/later/jobs"
                  style={{ display: 'inline-block', marginTop: 12, fontSize: 13, fontWeight: 600 }}
                >
                  Jobs and calculators
                </Link>
              </section>
            ) : null}
            {v.show.calc ? (
              <section style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 16, padding: 20 }}>
                <h2 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: '#5A6A6E' }}>
                  Quick calculators
                </h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <Link
                    to="/later/jobs"
                    style={{
                      padding: '12px 14px',
                      borderRadius: 10,
                      background: '#FAF7EC',
                      textDecoration: 'none',
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    Job estimator: crew, truck, gear, time
                  </Link>
                  <Link
                    to="/later/jobs"
                    style={{
                      padding: '12px 14px',
                      borderRadius: 10,
                      background: '#FAF7EC',
                      textDecoration: 'none',
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    Load volume and disposal fees
                  </Link>
                  <Link
                    to="/later/finance"
                    style={{
                      padding: '12px 14px',
                      borderRadius: 10,
                      background: '#FAF7EC',
                      textDecoration: 'none',
                      fontWeight: 600,
                      fontSize: 14,
                    }}
                  >
                    Replace vs repair
                  </Link>
                </div>
              </section>
            ) : null}
            {v.show.service ? (
              <section style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 16, padding: 20 }}>
                <h2 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: '#5A6A6E' }}>Shop</h2>
                <div style={{ fontSize: 14, lineHeight: 1.7 }}>
                  4 open work orders · 2 parts on order · 1 truck down
                </div>
                <Link
                  to="/later/service"
                  style={{ display: 'inline-block', marginTop: 8, fontSize: 13, fontWeight: 600 }}
                >
                  Technical Service Center
                </Link>
              </section>
            ) : null}
            {v.show.safety ? (
              <section style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 16, padding: 20 }}>
                <h2 style={{ margin: '0 0 12px', fontSize: 14, fontWeight: 600, color: '#5A6A6E' }}>Safety</h2>
                <div
                  style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 34, fontWeight: 600, color: '#0E5A47' }}
                >
                  [DAYS]
                </div>
                <div style={{ fontSize: 13, color: '#5A6A6E' }}>Days without a recordable incident</div>
              </section>
            ) : null}
          </div>
        </main>
      </div>
    );
  }
}
