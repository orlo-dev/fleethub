// Fleet Hub · People and access
// Built from the Fleet Hub design canvas (artboard People.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './People.css';

export default class PeopleScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.AREAS = [
      ['ops', 'Operations Center'],
      ['field', 'Field Operations app'],
      ['svc', 'Technical Service Center'],
      ['admin', 'Administration'],
      ['sched', 'Schedule'],
      ['checks', 'Check builder'],
      ['reports', 'Reports'],
      ['people', 'People and access'],
    ];
    this.PRESETS = {
      Owner: {
        lv: { ops: 3, field: 3, svc: 3, admin: 3, sched: 3, checks: 3, reports: 3, people: 3 },
        fl: { costs: true, close: true, oos: true, approve: true, export: true, perms: true },
      },
      Dispatcher: {
        lv: { ops: 2, field: 1, svc: 1, admin: 0, sched: 2, checks: 1, reports: 2, people: 0 },
        fl: { costs: false, close: false, oos: true, approve: true, export: true, perms: false },
      },
      'Crew lead': {
        lv: { ops: 0, field: 2, svc: 0, admin: 0, sched: 1, checks: 0, reports: 0, people: 0 },
        fl: { costs: false, close: false, oos: true, approve: false, export: false, perms: false },
      },
      'Shop tech': {
        lv: { ops: 1, field: 1, svc: 2, admin: 0, sched: 1, checks: 1, reports: 1, people: 0 },
        fl: { costs: false, close: true, oos: true, approve: false, export: false, perms: false },
      },
      Crew: {
        lv: { ops: 0, field: 2, svc: 0, admin: 0, sched: 1, checks: 0, reports: 0, people: 0 },
        fl: { costs: false, close: false, oos: false, approve: false, export: false, perms: false },
      },
    };
    const mk = (n) => JSON.parse(JSON.stringify(this.PRESETS[n]));
    this.state = {
      sel: 1,
      people: [
        { name: 'Danny', role: 'Owner', ini: 'DK', p: mk('Owner') },
        { name: 'Sam Rivera', role: 'Dispatcher', ini: 'SR', p: mk('Dispatcher') },
        { name: 'Chris Bell', role: 'Crew lead · Crew B', ini: 'CB', p: mk('Crew lead') },
        { name: 'Jordan Okafor', role: 'Shop tech', ini: 'JO', p: mk('Shop tech') },
        { name: 'Alex Moreno', role: 'Crew · Crew B', ini: 'AM', p: mk('Crew') },
        { name: 'Taylor Nguyen', role: 'Crew · Crew D', ini: 'TN', p: mk('Crew') },
      ],
    };
  }
  update(fn) {
    const people = this.state.people.map((x, i) =>
      i === this.state.sel ? { ...x, p: fn(JSON.parse(JSON.stringify(x.p))) } : x,
    );
    this.setState({ people });
  }
  renderVals() {
    const sel = this.state.people[this.state.sel];
    const people = this.state.people.map((x, i) => ({
      ...x,
      on: i === this.state.sel ? 'true' : 'false',
      bg: i === this.state.sel ? '#E9F1EF' : 'transparent',
      pick: () => this.setState({ sel: i }),
    }));
    const L = ['No access', 'View', 'Edit', 'Manage'];
    const areas = this.AREAS.map(([id, label]) => ({
      label,
      levels: L.map((l, n) => ({
        label: l,
        on: sel.p.lv[id] === n ? 'true' : 'false',
        bg: sel.p.lv[id] === n ? (n === 0 ? '#4A5356' : '#123C43') : 'transparent',
        fg: sel.p.lv[id] === n ? '#FAF7EC' : '#4A5356',
        pick: () =>
          this.update((p) => {
            p.lv[id] = n;
            return p;
          }),
      })),
    }));
    const F = [
      ['costs', 'See costs and spending', 'Cost per vehicle, repair bills, fuel'],
      ['oos', 'Take an asset out of service', 'Pulls it off the board right away'],
      ['close', 'Close work orders', 'Mark repairs done and return to service'],
      ['approve', 'Approve failed checks', 'Decide if a truck can still go out'],
      ['export', 'Export and email reports', 'CSV, PDF and scheduled emails'],
      ['perms', 'Edit permissions', 'Change what other people can do'],
    ];
    const flags = F.map(([id, label, hint]) => ({
      label,
      hint,
      on: !!sel.p.fl[id],
      toggle: () =>
        this.update((p) => {
          p.fl[id] = !p.fl[id];
          return p;
        }),
    }));
    const presets = ['Owner', 'Dispatcher', 'Shop tech', 'Crew lead', 'Crew'].map((n) => ({
      label: n,
      apply: () => this.update(() => JSON.parse(JSON.stringify(this.PRESETS[n]))),
    }));
    return { people, areas, flags, presets, selName: sel.name, selRole: sel.role };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-people"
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
          <Link
            to="/explore/people"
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
                Tools · People and access{' '}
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
                Who can see and do what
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
              Invite employee
            </button>
          </header>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
            <section
              aria-label="Employees"
              style={{
                flex: '1 1 280px',
                maxWidth: 340,
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: 10,
              }}
            >
              {v.people.map((p: any, $index: number) => (
                <button
                  key={$index}
                  type="button"
                  aria-pressed={p.on}
                  onClick={p.pick}
                  style={{
                    width: '100%',
                    display: 'flex',
                    gap: 12,
                    alignItems: 'center',
                    textAlign: 'left',
                    font: 'inherit',
                    padding: 12,
                    borderRadius: 12,
                    border: 'none',
                    cursor: 'pointer',
                    background: p.bg,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      flex: 'none',
                      width: 38,
                      height: 38,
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
                    {p.ini}
                  </span>
                  <span style={{ minWidth: '0' }}>
                    <span style={{ display: 'block', fontWeight: 600, fontSize: 15, color: '#263238' }}>{p.name}</span>
                    <span style={{ display: 'block', fontSize: 13, color: '#5A6A6E' }}>{p.role}</span>
                  </span>
                </button>
              ))}
            </section>
            <section
              aria-labelledby="perm-h"
              style={{
                flex: '999 1 560px',
                minWidth: '0',
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 20,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: 16,
                  alignItems: 'flex-end',
                }}
              >
                <div>
                  <h2
                    id="perm-h"
                    style={{
                      margin: '0',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: 22,
                      fontWeight: 600,
                      color: '#123C43',
                    }}
                  >
                    {v.selName}
                  </h2>
                  <div style={{ fontSize: 14, color: '#5A6A6E', marginTop: 2 }}>{v.selRole}</div>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#4A5356' }}>Start from a preset:</span>
                  {v.presets.map((r: any, $index: number) => (
                    <button
                      key={$index}
                      type="button"
                      className="chip"
                      onClick={r.apply}
                      style={{ background: '#fff', color: '#123C43', border: '1.5px solid #CFC9B4' }}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <h3
                  style={{
                    margin: '0 0 10px',
                    fontSize: 13,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '.05em',
                    color: '#5A6A6E',
                  }}
                >
                  Workspaces and tools
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  {v.areas.map((a: any, $index: number) => (
                    <div
                      key={$index}
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                        padding: '10px 0',
                        borderTop: '1px solid #ECE7D6',
                      }}
                    >
                      <span style={{ fontWeight: 600, fontSize: 15 }}>{a.label}</span>
                      <div
                        role="radiogroup"
                        aria-label={`${a.label} access`}
                        style={{ display: 'flex', background: '#F2EED9', borderRadius: 10, padding: 3 }}
                      >
                        {a.levels.map((l: any, $index: number) => (
                          <button
                            key={$index}
                            type="button"
                            role="radio"
                            aria-checked={l.on}
                            onClick={l.pick}
                            style={{
                              font: 'inherit',
                              fontSize: 13,
                              fontWeight: 600,
                              minWidth: 72,
                              minHeight: 36,
                              borderRadius: 8,
                              border: 'none',
                              cursor: 'pointer',
                              background: l.bg,
                              color: l.fg,
                            }}
                          >
                            {l.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3
                  style={{
                    margin: '0 0 10px',
                    fontSize: 13,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '.05em',
                    color: '#5A6A6E',
                  }}
                >
                  Special permissions
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
                  {v.flags.map((f: any, $index: number) => (
                    <label
                      key={$index}
                      style={{
                        display: 'flex',
                        gap: 12,
                        alignItems: 'center',
                        padding: '12px 14px',
                        borderRadius: 12,
                        border: '1.5px solid #ECE7D6',
                        cursor: 'pointer',
                        fontSize: 14,
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={f.on}
                        onChange={f.toggle}
                        style={{ width: 20, height: 20, accentColor: '#123C43' }}
                      />
                      <span>
                        <span style={{ display: 'block', fontWeight: 600 }}>{f.label}</span>
                        <span style={{ display: 'block', fontSize: 12, color: '#5A6A6E' }}>{f.hint}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>
              <div style={{ fontSize: 13, color: '#5A6A6E' }}>
                Changes take effect on their next sign-in and are kept in the change log.
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  }
}
