// Fleet Hub · Jobs and calculators
// Built from the Fleet Hub design canvas (artboard Jobs.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './Jobs.css';

export default class JobsScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = { type: 'Hot tub removal', size: 1, stairs: false, fee: 15 };
  }
  renderVals() {
    const S = this.state;
    const R = {
      'Full cleanout': {
        crew: 3,
        truck: '20 ft box',
        yd: [8, 14, 20, 28],
        hrs: [2, 3.5, 5, 7],
        gear: ['Furniture dolly set', 'Strap kit', 'PPE kit'],
      },
      Furniture: {
        crew: 2,
        truck: '16 ft box',
        yd: [3, 6, 10, 15],
        hrs: [1, 1.5, 2.5, 3.5],
        gear: ['Furniture dolly set', 'Moving blankets'],
      },
      Appliances: {
        crew: 2,
        truck: '16 ft box',
        yd: [2, 4, 6, 9],
        hrs: [0.75, 1, 1.5, 2.5],
        gear: ['Appliance dolly', 'Strap kit'],
      },
      'Hot tub removal': {
        crew: 3,
        truck: 'Pickup + dump trailer',
        yd: [6, 8, 10, 12],
        hrs: [2, 3, 4, 5],
        gear: ['Hot tub dolly', 'Demo tool kit', 'PPE kit'],
        special: ['Hot tub dolly'],
      },
      'Shed demolition': {
        crew: 3,
        truck: 'Pickup + dump trailer',
        yd: [6, 10, 14, 20],
        hrs: [3, 4, 6, 8],
        gear: ['Demo tool kit', 'Dump trailer', 'PPE kit'],
        special: ['Demo tool kit'],
      },
      'Construction debris': {
        crew: 2,
        truck: 'Pickup + dump trailer',
        yd: [4, 8, 12, 16],
        hrs: [1.5, 2.5, 3.5, 5],
        gear: ['Dump trailer', 'Shovels and rakes', 'PPE kit'],
      },
      Piano: {
        crew: 3,
        truck: '20 ft box',
        yd: [2, 2, 3, 3],
        hrs: [1, 1.5, 2, 2.5],
        gear: ['Piano board', 'Strap kit', 'Moving blankets'],
        special: ['Piano board'],
      },
      'Yard waste': {
        crew: 2,
        truck: 'Pickup + dump trailer',
        yd: [3, 6, 10, 14],
        hrs: [1, 2, 3, 4],
        gear: ['Tarps', 'Rakes', 'Dump trailer'],
      },
    };
    const r = R[S.type];
    const hrs = r.hrs[S.size] * (S.stairs ? 1.35 : 1);
    const crew = r.crew + (S.stairs && S.size >= 2 ? 1 : 0);
    const gearList = [...r.gear, ...(S.stairs ? ['Stair-climbing hand truck'] : [])];
    const special = new Set([...(r.special || []), ...(S.stairs ? ['Stair-climbing hand truck'] : [])]);
    const pick = (key, list) =>
      list.map((label) => ({
        label,
        on: S[key] === label ? 'true' : 'false',
        bg: S[key] === label ? '#123C43' : '#fff',
        fg: S[key] === label ? '#FAF7EC' : '#123C43',
        bd: S[key] === label ? '#123C43' : '#CFC9B4',
        pick: () => this.setState({ [key]: label }),
      }));
    const sizes = ['Small', 'Medium', 'Large', 'Whole house'].map((label, i) => ({
      label,
      on: S.size === i ? 'true' : 'false',
      bg: S.size === i ? '#fff' : 'transparent',
      fg: S.size === i ? '#123C43' : '#4A5356',
      pick: () => this.setState({ size: i }),
    }));
    const fmtH = (h) => {
      const q = Math.round(h * 4) / 4;
      return q + (q === 1 ? ' hr' : ' hrs');
    };
    return {
      types: pick('type', Object.keys(R)),
      sizes,
      stairs: S.stairs,
      fee: S.fee,
      out: [
        { k: 'Crew size', v: crew + ' people' },
        { k: 'Truck', v: r.truck },
        { k: 'Time on site', v: fmtH(hrs) },
      ],
      gear: gearList.map((label) => ({
        label: special.has(label) ? label + ' · specialized' : label,
        bg: special.has(label) ? '#123C43' : '#fff',
        fg: special.has(label) ? '#D7E862' : '#123C43',
      })),
      toggleStairs: () => this.setState({ stairs: !S.stairs }),
      setFee: (e) => this.setState({ fee: Number(e.target.value) || 0 }),
      bookings: [
        {
          when: 'Today 10:30',
          type: 'Hot tub removal',
          where: 'Oak Ave · Crew A',
          gear: 'Hot tub dolly, Demo tool kit',
          warn: 'Hot tub dolly is at the main yard. Crew A picks it up first.',
          bd: '#E0A526',
        },
        {
          when: 'Today 2:00',
          type: 'Full cleanout',
          where: 'Hill Ct · Crew B · 2nd floor',
          gear: 'Furniture dollies, Stair-climbing hand truck',
          warn: '',
          bd: '#ECE7D6',
        },
        {
          when: 'Fri 9:00',
          type: 'Piano',
          where: 'Lake Dr · not assigned',
          gear: 'Piano board, Strap kit',
          warn: '',
          bd: '#ECE7D6',
        },
        {
          when: 'Fri 1:00',
          type: 'Shed demolition',
          where: 'Cedar Way · Crew E',
          gear: 'Demo tool kit, Dump trailer 1',
          warn: 'Dump trailer 1 is also booked Fri 11:00. Pick another trailer or move a job.',
          bd: '#9B1C12',
        },
        {
          when: 'Sat 8:00',
          type: 'Appliances',
          where: 'Birch Ln · Crew C',
          gear: 'Appliance dolly 1',
          warn: '',
          bd: '#ECE7D6',
        },
      ].map((b) => ({ ...b, hasWarn: !!b.warn })),
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-jobs"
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
          <Link
            to="/later/jobs"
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
                Tools · Jobs and calculators{' '}
                <span
                  style={{ background: '#E6E1CF', color: '#4A5356', padding: '2px 8px', borderRadius: 6, fontSize: 12 }}
                >
                  Sample data
                </span>
                <span
                  style={{
                    background: '#DCE9E6',
                    color: '#123C43',
                    padding: '2px 8px',
                    borderRadius: 6,
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  Synced from [CRM]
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
                The right crew and gear for every job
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
              Edit job type rules
            </button>
          </header>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
            <section
              aria-labelledby="est-h"
              style={{
                flex: '999 1 560px',
                minWidth: '0',
                background: '#fff',
                borderRadius: 16,
                border: '1.5px solid #123C43',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <h2
                id="est-h"
                style={{
                  margin: '0',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 22,
                  fontWeight: 600,
                  color: '#123C43',
                }}
              >
                Job estimator
              </h2>
              <fieldset style={{ border: 'none', margin: '0', padding: '0' }}>
                <legend style={{ fontSize: 13, fontWeight: 700, color: '#4A5356', marginBottom: 8 }}>Job type</legend>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {v.types.map((o: any, $index: number) => (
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
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-end' }}>
                <fieldset style={{ border: 'none', margin: '0', padding: '0' }}>
                  <legend style={{ fontSize: 13, fontWeight: 700, color: '#4A5356', marginBottom: 8 }}>How much</legend>
                  <div style={{ display: 'flex', background: '#F2EED9', borderRadius: 10, padding: 3 }}>
                    {v.sizes.map((z: any, $index: number) => (
                      <button
                        key={$index}
                        type="button"
                        aria-pressed={z.on}
                        onClick={z.pick}
                        style={{
                          font: 'inherit',
                          fontSize: 13,
                          fontWeight: 600,
                          minHeight: 36,
                          padding: '0 12px',
                          borderRadius: 8,
                          border: 'none',
                          cursor: 'pointer',
                          background: z.bg,
                          color: z.fg,
                        }}
                      >
                        {z.label}
                      </button>
                    ))}
                  </div>
                </fieldset>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 14,
                    fontWeight: 600,
                    minHeight: 42,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={v.stairs}
                    onChange={v.toggleStairs}
                    style={{ width: 20, height: 20, accentColor: '#123C43' }}
                  />
                  Stairs or tight access
                </label>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
                {v.out.map((r: any, $index: number) => (
                  <div key={$index} style={{ background: '#FAF7EC', borderRadius: 12, padding: 12 }}>
                    <div style={{ fontSize: 12, color: '#5A6A6E' }}>{r.k}</div>
                    <div
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontWeight: 600,
                        fontSize: 20,
                        color: '#123C43',
                      }}
                    >
                      {r.v}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ background: '#E9F1EF', borderRadius: 12, padding: 14 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#123C43', marginBottom: 8 }}>
                  Equipment this job gets automatically
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {v.gear.map((g: any, $index: number) => (
                    <span
                      key={$index}
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        background: g.bg,
                        color: g.fg,
                        padding: '5px 10px',
                        borderRadius: 8,
                      }}
                    >
                      {g.label}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ fontSize: 12, color: '#5A6A6E' }}>
                Estimates use sample rules for each job type. You set the real rules, and the CRM sends the job type
                when a booking comes in.
              </div>
            </section>
            <section
              aria-labelledby="crm-h"
              style={{
                flex: '1 1 340px',
                maxWidth: 440,
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <h2
                id="crm-h"
                style={{
                  margin: '0',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 18,
                  fontWeight: 600,
                  color: '#123C43',
                }}
              >
                New bookings from the CRM
              </h2>
              {v.bookings.map((b: any, $index: number) => (
                <article
                  key={$index}
                  style={{
                    border: `1.5px solid ${b.bd}`,
                    borderRadius: 12,
                    padding: 12,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: 14 }}>{b.when}</span>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        background: '#F2EED9',
                        padding: '2px 8px',
                        borderRadius: 6,
                      }}
                    >
                      {b.type}
                    </span>
                  </div>
                  <div style={{ fontSize: 13, color: '#4A5356' }}>{b.where}</div>
                  <div style={{ fontSize: 13 }}>
                    <span style={{ fontWeight: 600 }}>Gear:</span>
                    {` ${b.gear}`}
                  </div>
                  {b.hasWarn ? <div style={{ fontSize: 13, fontWeight: 600, color: '#9B1C12' }}>{b.warn}</div> : null}
                </article>
              ))}
            </section>
          </div>
        </main>
      </div>
    );
  }
}
