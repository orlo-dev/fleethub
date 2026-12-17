// Fleet Hub V1 · Operations Center
// Built from the Fleet Hub design canvas (artboard V1Ops.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './V1Ops.css';

export default class V1OpsScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = {
      swap: 'pending',
      sel: 'T1002',
      filter: 'all',
      extra: [],
      nDate: 'Fri, Dec 18',
      nCrew: 'Crew A (Chris, Taylor)',
      nTruck: 'T1001',
      nTime: '7:30 AM',
    };
  }
  renderVals() {
    const S = this.state;
    const C = {
      Ready: ['#DDEFE9', '#0E5A47', '✓'],
      Limited: ['#FCEFC7', '#7A4B00', '!'],
      Down: ['#F9DAD6', '#9B1C12', '✕'],
    };
    const swapped = S.swap === 'approved';
    const units = [
      {
        id: 'T1001',
        type: '14 ft dump · 61,204 mi',
        status: 'Ready',
        reason: 'No open issues',
        owner: '—',
        back: '—',
        pretrip: swapped ? 'In progress' : 'Not started',
        crew: swapped ? 'Crew A · 7:30' : 'Spare',
      },
      {
        id: 'T1002',
        type: '14 ft dump · 48,930 mi',
        status: 'Down',
        reason: 'Brakes: soft pedal (pre-trip fail)',
        owner: 'Jordan Okafor',
        back: 'Fri 12 PM',
        pretrip: 'Done · failed',
        crew: swapped ? 'None' : 'Crew A · 7:30',
      },
    ];
    const pf = { 'Not started': '#5A6A6E', 'In progress': '#7A4B00', 'Done · failed': '#9B1C12', Done: '#0E5A47' };
    const trucks = units
      .filter((u) => S.filter === 'all' || u.status === S.filter)
      .map((u) => ({
        ...u,
        bg: C[u.status][0],
        fg: C[u.status][1],
        icon: C[u.status][2],
        pfg: pf[u.pretrip],
        rowBg: S.sel === u.id ? '#F6F3E4' : 'transparent',
        pick: () => this.setState({ sel: u.id }),
      }));
    const H = {
      T1002: [
        {
          when: 'Today 6:38',
          what: 'Ready → Down',
          who: 'System',
          why: 'Chris Bell failed "Brakes" on pre-trip. Safety item makes the truck Down.',
        },
        {
          when: 'Today 6:41',
          what: 'Owner set',
          who: 'Jordan Okafor',
          why: 'Took the brake issue. Expected back Fri 12 PM.',
        },
        {
          when: 'Wed 6:02 PM',
          what: 'Post-trip done',
          who: 'Chris Bell',
          why: 'Truck clear. Noted pedal "a little soft".',
        },
        { when: 'Mon 7:05', what: 'Limited → Ready', who: 'Jordan Okafor', why: 'AC fixed. Verified by next driver.' },
      ],
      T1001: [
        { when: 'Wed 5:48 PM', what: 'Post-trip done', who: 'Taylor Reed', why: 'Truck clear. No new damage.' },
        {
          when: 'Tue 9:10',
          what: 'Down → Ready',
          who: 'Jordan Okafor',
          why: 'Tail light replaced. Verified by Chris Bell.',
        },
        { when: 'Tue 6:44', what: 'Ready → Down', who: 'System', why: 'Lights failed on pre-trip.' },
      ],
    };
    let history = H[S.sel];
    if (swapped && S.sel === 'T1001')
      history = [
        { when: 'Today 6:53', what: 'Assigned to Crew A', who: 'Danny Hill', why: 'Swap approved. T1002 is Down.' },
        ...history,
      ];
    const ready = units.filter((u) => u.status === 'Ready').length,
      down = units.filter((u) => u.status === 'Down').length;
    const tile = (id, label, value, hint, fg) => ({
      label,
      value,
      hint,
      fg,
      on: S.filter === id ? 'true' : 'false',
      bd: S.filter === id ? '#123C43' : '#ECE7D6',
      pick: () => this.setState({ filter: S.filter === id ? 'all' : id }),
    });
    const tiles = [
      tile('Ready', 'Ready', String(ready), 'Tap to show', '#0E5A47'),
      tile('Limited', 'Limited', '0', 'Tap to show', '#7A4B00'),
      tile('Down', 'Down', String(down), 'Tap to show', '#9B1C12'),
      tile('all', 'Pre-trips done', swapped ? '1 of 2' : '1 of 2', 'T1001 not done yet', '#123C43'),
      {
        label: 'Kits incomplete',
        value: '1',
        hint: 'K1002 · blocks load out',
        fg: '#7A4B00',
        on: 'false',
        bd: '#ECE7D6',
        pick: () => {},
      },
    ];
    const assign = [
      {
        date: 'Thu, Dec 17',
        crew: 'Crew A (Chris, Taylor)',
        truck: swapped ? 'T1001' : 'T1002',
        time: '7:30 AM',
        src: swapped ? 'Manual · swapped 6:53' : 'Manual',
        warn: swapped ? '✓ Ready' : '✕ Truck is Down',
        wfg: swapped ? '#0E5A47' : '#9B1C12',
      },
      ...S.extra.map((e) => ({
        ...e,
        src: 'Manual',
        warn: e.truck === 'T1002' ? '! Down until Fri 12 PM' : '✓ Ready',
        wfg: e.truck === 'T1002' ? '#7A4B00' : '#0E5A47',
      })),
    ];
    const headline = swapped
      ? 'Crew A moved to T1001. 1 truck Ready, 1 Down.'
      : '1 truck Ready, 1 Down. 1 decision needs you.';
    return {
      headline,
      tiles,
      trucks,
      history,
      assign,
      histTitle: 'History · ' + S.sel,
      filterNote: S.filter === 'all' ? 'Showing all trucks' : 'Showing ' + S.filter,
      showSwap: S.swap === 'pending',
      approveSwap: () => this.setState({ swap: 'approved', sel: 'T1001' }),
      declineSwap: () => this.setState({ swap: 'declined' }),
      nDate: S.nDate,
      nCrew: S.nCrew,
      nTruck: S.nTruck,
      nTime: S.nTime,
      setDate: (e) => this.setState({ nDate: e.target.value }),
      setCrew: (e) => this.setState({ nCrew: e.target.value }),
      setTruck: (e) => this.setState({ nTruck: e.target.value }),
      setTime: (e) => this.setState({ nTime: e.target.value }),
      addRow: () =>
        this.setState({ extra: [...S.extra, { date: S.nDate, crew: S.nCrew, truck: S.nTruck, time: S.nTime }] }),
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-v1-ops"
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
              <div style={{ fontSize: 12, color: '#B5D3CE' }}>Version 1</div>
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
            to="/v1/operations"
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
          <Link to="/v1/field">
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
          <Link to="/v1/service">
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
          <Link to="/v1/admin">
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
          <Link to="/v1/equipment">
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
            Equipment and kits
          </Link>
          <Link to="/v1/wallboard">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="13" rx="2"></rect>
              <path d="M8 21h8M12 17v4"></path>
            </svg>
            Wallboard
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
              DH
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.35, color: '#B5D3CE', minWidth: '0' }}>
              <div style={{ color: '#FAF7EC', fontWeight: 600 }}>Danny Hill</div>
              Manager, Admin ·{' '}
              <Link
                to="/v1/admin"
                style={{ color: '#D7E862', display: 'inline', padding: '0', minHeight: '0', fontSize: 13 }}
              >
                Roles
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
                Operations Center · Thursday, Dec 17 · 6:52 AM{' '}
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
                  fontSize: 32,
                  fontWeight: 600,
                  color: '#123C43',
                  letterSpacing: '-0.01em',
                }}
              >
                {v.headline}
              </h1>
            </div>
            <Link
              to="/v1/wallboard"
              style={{
                fontSize: 14,
                fontWeight: 600,
                padding: '12px 18px',
                borderRadius: 10,
                border: '1.5px solid #123C43',
                textDecoration: 'none',
              }}
            >
              Open wallboard
            </Link>
          </header>
          <section
            aria-label="Today at a glance"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 14 }}
          >
            {v.tiles.map((t: any, $index: number) => (
              <button
                key={$index}
                type="button"
                onClick={t.pick}
                aria-pressed={t.on}
                style={{
                  font: 'inherit',
                  textAlign: 'left',
                  cursor: 'pointer',
                  background: '#fff',
                  borderRadius: 16,
                  padding: '16px 18px',
                  border: `2px solid ${t.bd}`,
                }}
              >
                {' '}
                <span style={{ display: 'block', fontSize: 13, color: '#5A6A6E', fontWeight: 500 }}>
                  {t.label}
                </span>{' '}
                <span
                  style={{
                    display: 'block',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 34,
                    fontWeight: 600,
                    color: t.fg,
                  }}
                >
                  {t.value}
                </span>{' '}
                <span style={{ display: 'block', fontSize: 12, color: '#5A6A6E' }}>{t.hint}</span>{' '}
              </button>
            ))}
          </section>
          {v.showSwap ? (
            <section
              aria-labelledby="dec-h"
              style={{
                background: '#123C43',
                color: '#FAF7EC',
                borderRadius: 16,
                padding: '18px 22px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: 16,
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ minWidth: '0', flex: '1 1 420px' }}>
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: '.06em',
                    textTransform: 'uppercase',
                    color: '#D7E862',
                  }}
                >
                  Needs your decision
                </div>
                <h2
                  id="dec-h"
                  style={{
                    margin: '4px 0 2px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 20,
                    fontWeight: 600,
                  }}
                >
                  T1002 went Down at 6:38. Swap Crew A to T1001?
                </h2>
                <div style={{ fontSize: 14, color: '#B5D3CE' }}>
                  T1001 is Ready and free today. Gear set G1002 and kits K1001, K1101 are Ready to load. Crew A starts
                  at 7:30.
                </div>
              </div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  type="button"
                  onClick={v.approveSwap}
                  style={{
                    font: 'inherit',
                    fontSize: 15,
                    fontWeight: 700,
                    padding: '13px 20px',
                    borderRadius: 10,
                    border: 'none',
                    background: '#D7E862',
                    color: '#123C43',
                    cursor: 'pointer',
                  }}
                >
                  Approve swap
                </button>
                <button
                  type="button"
                  onClick={v.declineSwap}
                  style={{
                    font: 'inherit',
                    fontSize: 15,
                    fontWeight: 600,
                    padding: '13px 18px',
                    borderRadius: 10,
                    border: '1.5px solid #8FBDB5',
                    background: 'transparent',
                    color: '#FAF7EC',
                    cursor: 'pointer',
                  }}
                >
                  Not now
                </button>
              </div>
            </section>
          ) : null}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22, alignItems: 'flex-start' }}>
            <div style={{ flex: '999 1 640px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: 22 }}>
              <section
                aria-labelledby="board-h"
                style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: '20px 20px 10px' }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: 12,
                    flexWrap: 'wrap',
                  }}
                >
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
                    Truck status
                  </h2>
                  <span style={{ fontSize: 13, color: '#5A6A6E' }}>
                    {`${v.filterNote} · Select a truck to see its history`}
                  </span>
                </div>
                <div style={{ overflowX: 'auto', marginTop: 8 }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
                    <thead>
                      <tr>
                        <th>Truck</th>
                        <th>Status</th>
                        <th>Reason</th>
                        <th>Owner of fix</th>
                        <th>Back by</th>
                        <th>Pre-trip</th>
                        <th>Crew</th>
                      </tr>
                    </thead>
                    <tbody>
                      {v.trucks.map((t: any, $index: number) => (
                        <tr key={$index} onClick={t.pick} style={{ cursor: 'pointer', background: t.rowBg }}>
                          <td>
                            <span style={{ fontWeight: 700, color: '#123C43' }}>{t.id}</span>
                            <span style={{ display: 'block', fontSize: 12, color: '#5A6A6E' }}>{t.type}</span>
                          </td>
                          <td>
                            <span
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 6,
                                background: t.bg,
                                color: t.fg,
                                fontWeight: 700,
                                fontSize: 13,
                                padding: '5px 10px',
                                borderRadius: 999,
                              }}
                            >
                              {`${t.icon} ${t.status}`}
                            </span>
                          </td>
                          <td>{t.reason}</td>
                          <td>{t.owner}</td>
                          <td>{t.back}</td>
                          <td>
                            <span style={{ fontSize: 13, fontWeight: 600, color: t.pfg }}>{t.pretrip}</span>
                          </td>
                          <td>{t.crew}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div style={{ borderTop: '1px solid #ECE7D6', marginTop: 6, padding: '14px 4px 8px' }}>
                  <h3 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 700, color: '#123C43' }}>{v.histTitle}</h3>
                  <ol
                    style={{
                      margin: '0',
                      padding: '0',
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                    }}
                  >
                    {v.history.map((h: any, $index: number) => (
                      <li
                        key={$index}
                        style={{ display: 'grid', gridTemplateColumns: '96px 1fr', gap: 12, fontSize: 14 }}
                      >
                        <span style={{ color: '#5A6A6E', fontSize: 13 }}>{h.when}</span>
                        <span>
                          <strong style={{ color: '#123C43' }}>{h.what}</strong>
                          {` · ${h.who} · `}
                          <span style={{ color: '#4A5356' }}>{h.why}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                  <div style={{ fontSize: 12, color: '#5A6A6E', marginTop: 10 }}>
                    History is never erased. Corrections add a new line with the reason.
                  </div>
                </div>
              </section>
              <section
                aria-labelledby="asg-h"
                style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: 20 }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: 12,
                    flexWrap: 'wrap',
                  }}
                >
                  <h2
                    id="asg-h"
                    style={{
                      margin: '0',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: 20,
                      fontWeight: 600,
                      color: '#123C43',
                    }}
                  >
                    Daily truck assignments
                  </h2>
                  <span style={{ fontSize: 13, color: '#5A6A6E' }}>
                    Source: manual list. A schedule system can replace it later by sending date, crew, truck and start
                    time.
                  </span>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 8 }}>
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Crew</th>
                      <th>Truck</th>
                      <th>Start</th>
                      <th>Source</th>
                      <th>Check</th>
                    </tr>
                  </thead>
                  <tbody>
                    {v.assign.map((a: any, $index: number) => (
                      <tr key={$index}>
                        <td>{a.date}</td>
                        <td>{a.crew}</td>
                        <td style={{ fontWeight: 700, color: '#123C43' }}>{a.truck}</td>
                        <td>{a.time}</td>
                        <td style={{ color: '#5A6A6E' }}>{a.src}</td>
                        <td>
                          <span style={{ fontSize: 13, fontWeight: 600, color: a.wfg }}>{a.warn}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 10,
                    alignItems: 'flex-end',
                    marginTop: 14,
                    background: '#FAF7EC',
                    borderRadius: 12,
                    padding: 12,
                  }}
                >
                  <label style={{ fontSize: 12, fontWeight: 600, color: '#5A6A6E' }}>
                    Date
                    <select
                      value={v.nDate}
                      onChange={v.setDate}
                      style={{
                        display: 'block',
                        marginTop: 4,
                        font: 'inherit',
                        fontSize: 14,
                        padding: 9,
                        border: '1.5px solid #CFC9B4',
                        borderRadius: 8,
                        background: '#fff',
                      }}
                    >
                      <option>Fri, Dec 18</option>
                      <option>Sat, Dec 19</option>
                    </select>
                  </label>
                  <label style={{ fontSize: 12, fontWeight: 600, color: '#5A6A6E' }}>
                    Crew
                    <select
                      value={v.nCrew}
                      onChange={v.setCrew}
                      style={{
                        display: 'block',
                        marginTop: 4,
                        font: 'inherit',
                        fontSize: 14,
                        padding: 9,
                        border: '1.5px solid #CFC9B4',
                        borderRadius: 8,
                        background: '#fff',
                      }}
                    >
                      <option>Crew A (Chris, Taylor)</option>
                      <option>Crew B (Jordan, Danny)</option>
                    </select>
                  </label>
                  <label style={{ fontSize: 12, fontWeight: 600, color: '#5A6A6E' }}>
                    Truck
                    <select
                      value={v.nTruck}
                      onChange={v.setTruck}
                      style={{
                        display: 'block',
                        marginTop: 4,
                        font: 'inherit',
                        fontSize: 14,
                        padding: 9,
                        border: '1.5px solid #CFC9B4',
                        borderRadius: 8,
                        background: '#fff',
                      }}
                    >
                      <option>T1001</option>
                      <option>T1002</option>
                    </select>
                  </label>
                  <label style={{ fontSize: 12, fontWeight: 600, color: '#5A6A6E' }}>
                    Start
                    <select
                      value={v.nTime}
                      onChange={v.setTime}
                      style={{
                        display: 'block',
                        marginTop: 4,
                        font: 'inherit',
                        fontSize: 14,
                        padding: 9,
                        border: '1.5px solid #CFC9B4',
                        borderRadius: 8,
                        background: '#fff',
                      }}
                    >
                      <option>7:30 AM</option>
                      <option>8:00 AM</option>
                      <option>9:00 AM</option>
                    </select>
                  </label>
                  <button
                    type="button"
                    onClick={v.addRow}
                    style={{
                      font: 'inherit',
                      fontSize: 14,
                      fontWeight: 700,
                      padding: '11px 16px',
                      borderRadius: 10,
                      border: 'none',
                      background: '#123C43',
                      color: '#FAF7EC',
                      cursor: 'pointer',
                      minHeight: 44,
                    }}
                  >
                    Add assignment
                  </button>
                </div>
              </section>
            </div>
            <aside style={{ flex: '1 1 260px', minWidth: 250, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <section
                aria-labelledby="kit-h"
                style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: '18px 20px' }}
              >
                <h2
                  id="kit-h"
                  style={{
                    margin: '0 0 10px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 18,
                    fontWeight: 600,
                    color: '#123C43',
                  }}
                >
                  Kits and gear this morning
                </h2>
                <ul
                  style={{
                    margin: '0',
                    padding: '0',
                    listStyle: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    fontSize: 14,
                  }}
                >
                  <li style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span>Hand Tools K1001</span>
                    <strong style={{ color: '#0E5A47' }}>✓ Ready</strong>
                  </li>
                  <li style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span>
                      Hand Tools K1002
                      <span style={{ display: 'block', fontSize: 12, color: '#5A6A6E' }}>
                        Slot 4 empty: screwdriver set
                      </span>
                    </span>
                    <strong style={{ color: '#7A4B00' }}>! Incomplete</strong>
                  </li>
                  <li style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span>Power Tools K1101, K1102</span>
                    <strong style={{ color: '#0E5A47' }}>✓ Ready</strong>
                  </li>
                  <li style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span>Demo K1201, K1202</span>
                    <span style={{ color: '#5A6A6E' }}>On request</span>
                  </li>
                  <li style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span>Gear sets G1001, G1002</span>
                    <strong style={{ color: '#0E5A47' }}>✓ Ready</strong>
                  </li>
                  <li style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span>
                      Stair climber S1001
                      <span style={{ display: 'block', fontSize: 12, color: '#5A6A6E' }}>
                        Reserved for Crew A, cleared: Taylor
                      </span>
                    </span>
                    <strong style={{ color: '#123C43' }}>Reserved</strong>
                  </li>
                </ul>
                <Link
                  to="/v1/equipment"
                  style={{ display: 'inline-block', marginTop: 12, fontSize: 13, fontWeight: 600 }}
                >
                  Open equipment and kits
                </Link>
              </section>
              <section
                aria-labelledby="exc-h"
                style={{ background: '#F2EED9', borderRadius: 16, padding: '18px 20px' }}
              >
                <h2
                  id="exc-h"
                  style={{
                    margin: '0 0 6px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 18,
                    fontWeight: 600,
                    color: '#123C43',
                  }}
                >
                  Last night's strip-down
                </h2>
                <p style={{ margin: '0 0 10px', fontSize: 14, lineHeight: 1.5 }}>
                  T1001: Truck clear at 5:48 PM. T1002: Truck clear at 6:02 PM. No exceptions recorded.
                </p>
                <p style={{ margin: '0', fontSize: 13, color: '#4A5356', lineHeight: 1.5 }}>
                  A post-trip can't finish with equipment still on the truck unless a manager records an exception and a
                  reason here.
                </p>
              </section>
              <section
                aria-labelledby="tom-h"
                style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: '18px 20px' }}
              >
                <h2
                  id="tom-h"
                  style={{
                    margin: '0 0 8px',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 18,
                    fontWeight: 600,
                    color: '#123C43',
                  }}
                >
                  Could block tomorrow
                </h2>
                <ul style={{ margin: '0', paddingLeft: 18, fontSize: 14, lineHeight: 1.7 }}>
                  <li>T1002 brake repair, due back Fri 12 PM</li>
                  <li>K1002 needs a screwdriver set before load out</li>
                </ul>
              </section>
            </aside>
          </div>
        </main>
      </div>
    );
  }
}
