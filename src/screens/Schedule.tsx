// Fleet Hub · Schedule
// Built from the Fleet Hub design canvas (artboard Schedule.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './Schedule.css';

export default class ScheduleScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = { day: 'Thu', truck: { A: '01', B: '07', C: '02', D: '06', E: '03' } };
  }
  renderVals() {
    const TR = [
      ['01', '16 ft box'],
      ['02', '16 ft box'],
      ['03', 'Pickup + dump trailer'],
      ['04', '20 ft box · out of service'],
      ['05', '16 ft box'],
      ['06', '16 ft box'],
      ['07', '20 ft box'],
      ['08', 'Cargo van'],
    ];
    const base = [
      {
        id: 'A',
        name: 'Crew A',
        people: 'Riley P., Morgan S.',
        gear: ['Appliance dolly 1', 'Strap kit A'],
        jobs: [
          ['8:00 – 10:00', 'Garage cleanout', 'Elm St · 2 bay'],
          ['10:30 – 12:00', 'Hot tub removal', 'Oak Ave'],
          ['1:00 – 3:00', 'Office furniture', 'Main St suite 200'],
        ],
      },
      {
        id: 'B',
        name: 'Crew B',
        people: 'Chris Bell (lead), Alex Moreno',
        gear: ['Appliance dolly 2', 'Strap kit B'],
        jobs: [
          ['8:30 – 10:30', 'Basement cleanout', 'Pine Rd'],
          ['11:00 – 12:30', 'Mattress and box spring', 'Lake Dr'],
          ['2:00 – 5:00', 'Estate cleanout', 'Hill Ct'],
        ],
      },
      {
        id: 'C',
        name: 'Crew C',
        people: 'Jamie L., Casey T.',
        gear: ['Furniture dolly set A'],
        jobs: [
          ['9:00 – 11:00', 'Apartment move-out', 'River Apts #4B'],
          ['1:00 – 2:30', 'Appliance pickup', 'Birch Ln'],
        ],
      },
      {
        id: 'D',
        name: 'Crew D',
        people: 'Taylor Nguyen, Drew K.',
        gear: ['Strap kit B (2 missing)'],
        jobs: [['8:00 – 12:00', 'Construction debris', 'New build, Maple St']],
      },
      {
        id: 'E',
        name: 'Crew E',
        people: 'Quinn R., Avery J.',
        gear: ['Dump trailer 1', 'Demo tool kit 1'],
        jobs: [
          ['8:00 – 1:00', 'Shed demolition', 'Cedar Way'],
          ['2:00 – 4:00', 'Yard waste', 'Cedar Way'],
        ],
      },
    ];
    const t = this.state.truck;
    const counts: Record<string, number> = {};
    Object.values<string>(t).forEach((v) => {
      counts[v] = (counts[v] || 0) + 1;
    });
    const warns: string[] = [];
    const crews = base.map((c) => {
      const v = t[c.id];
      const bad = v === '04' || counts[v] > 1;
      if (v === '04') warns.push(c.name + ' is on Truck 04, which is out of service.');
      else if (counts[v] > 1) warns.push('Truck ' + v + ' is assigned to more than one crew.');
      return {
        name: c.name,
        people: c.people,
        truck: v,
        border: bad ? '#9B1C12' : '#ECE7D6',
        gear: c.gear.map((label) => ({ label })),
        jobs: c.jobs.map(([time, title, where]) => ({ time, title, where })),
        opts: TR.map(([n, d]) => ({ v: n, label: 'Truck ' + n + ' · ' + d })),
        setTruck: (e) => this.setState({ truck: { ...t, [c.id]: e.target.value } }),
      };
    });
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => ({
      label: d === 'Thu' ? 'Today' : d,
      on: this.state.day === d ? 'true' : 'false',
      bg: this.state.day === d ? '#123C43' : '#fff',
      fg: this.state.day === d ? '#FAF7EC' : '#123C43',
      bd: this.state.day === d ? '#123C43' : '#CFC9B4',
      pick: () => this.setState({ day: d }),
    }));
    const uniq = [...new Set(warns)];
    return { crews, days, hasWarn: uniq.length > 0, warn: uniq.join(' ') };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-schedule"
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
          <Link
            to="/explore/schedule"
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
                Tools · Schedule{' '}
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
                Crews, jobs and the gear they take
              </h1>
            </div>
            <div role="group" aria-label="Day" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {v.days.map((d: any, $index: number) => (
                <button
                  key={$index}
                  type="button"
                  className="chip"
                  aria-pressed={d.on}
                  onClick={d.pick}
                  style={{ background: d.bg, color: d.fg, border: `1.5px solid ${d.bd}` }}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </header>
          {v.hasWarn ? (
            <div
              role="alert"
              style={{
                background: '#F9DAD6',
                color: '#7A1A12',
                borderRadius: 12,
                padding: '12px 16px',
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              {v.warn}
            </div>
          ) : null}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {v.crews.map((c: any, $index: number) => (
              <section
                key={$index}
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  border: `1.5px solid ${c.border}`,
                  padding: '16px 18px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 18,
                  alignItems: 'flex-start',
                }}
              >
                <div style={{ flex: '0 0 210px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 600,
                      fontSize: 18,
                      color: '#123C43',
                    }}
                  >
                    {c.name}
                  </div>
                  <div style={{ fontSize: 13, color: '#5A6A6E' }}>{c.people}</div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: '#4A5356', marginTop: 4 }}>
                    Truck{' '}
                    <select
                      onChange={c.setTruck}
                      value={c.truck}
                      style={{
                        display: 'block',
                        width: '100%',
                        marginTop: 4,
                        font: 'inherit',
                        fontSize: 14,
                        fontWeight: 600,
                        padding: '9px 10px',
                        borderRadius: 10,
                        border: '1.5px solid #CFC9B4',
                        background: '#fff',
                        color: '#123C43',
                      }}
                    >
                      {c.opts.map((o: any, $index: number) => (
                        <option key={$index} value={o.v}>
                          {o.label}
                        </option>
                      ))}
                    </select>{' '}
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {c.gear.map((g: any, $index: number) => (
                      <span
                        key={$index}
                        style={{
                          fontSize: 12,
                          fontWeight: 600,
                          background: '#DCE9E6',
                          color: '#123C43',
                          padding: '4px 8px',
                          borderRadius: 6,
                        }}
                      >
                        {g.label}
                      </span>
                    ))}
                  </div>
                </div>
                <div
                  style={{
                    flex: '999 1 420px',
                    minWidth: '0',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
                    gap: 10,
                  }}
                >
                  {c.jobs.map((j: any, $index: number) => (
                    <article
                      key={$index}
                      style={{ background: '#FAF7EC', borderRadius: 12, padding: 12, border: '1px solid #ECE7D6' }}
                    >
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#123C43' }}>{j.time}</div>
                      <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{j.title}</div>
                      <div style={{ fontSize: 12, color: '#5A6A6E', marginTop: 2 }}>{j.where}</div>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <div style={{ fontSize: 13, color: '#5A6A6E' }}>
            Crews see their truck, gear and jobs on their phone as soon as you save. Trucks that fail a check are
            blocked from being assigned.
          </div>
        </main>
      </div>
    );
  }
}
