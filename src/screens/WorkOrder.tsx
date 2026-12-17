// Fleet Hub · Work order WO-0142
// Built from the Fleet Hub design canvas (artboard WorkOrder.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './WorkOrder.css';

export default class WorkOrderScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = this.fresh();
  }
  fresh() {
    return {
      stage: 3,
      tasks: [true, true, false, false, false],
      qa: [null, null, null, null, null],
      qaBy: '',
      log: [],
    };
  }
  renderVals() {
    const S = this.state;
    const TASKS = [
      ['Lock out liftgate and truck', '5 min'],
      ['Remove old pump', '40 min'],
      ['Fit new pump and clamps', '1 h 30'],
      ['Refill hydraulic fluid', '15 min'],
      ['Check all hoses for wear', '20 min'],
    ];
    const QA = [
      'Raises 500 lb test load 3 times, no noise',
      'No leaks after 10 minutes under load',
      'Lowers smoothly and latches closed',
      'Full pre-trip check passes',
      'Road test, 5 miles, nothing loose',
    ];
    const tasksDone = S.tasks.every(Boolean);
    const qaAll = S.qa.every((x) => x === 'pass');
    const qaFail = S.qa.some((x) => x === 'fail');
    const samePerson = S.qaBy === 'Jordan Okafor';
    const STEPS = ['Reported', 'Diagnosed', 'Parts', 'Repair', 'QA test', 'Back in service'];
    const steps = STEPS.map((label, i) => ({
      label,
      n: 'Step ' + (i + 1),
      cur: i === S.stage ? 'step' : 'false',
      bg: i < S.stage ? '#DDEFE9' : i === S.stage ? '#123C43' : '#F2EED9',
      fg: i < S.stage ? '#0E5A47' : i === S.stage ? '#D7E862' : '#5A6A6E',
    }));
    const tasks = TASKS.map(([label, time], i) => ({
      label,
      time,
      on: S.tasks[i],
      deco: S.tasks[i] ? 'line-through' : 'none',
      toggle: () => {
        const t = [...S.tasks];
        t[i] = !t[i];
        this.setState({ tasks: t });
      },
    }));
    const setQa = (i, v) => {
      const q = [...S.qa];
      q[i] = v;
      this.setState({ qa: q });
    };
    const qa = QA.map((label, i) => {
      const r = S.qa[i];
      return {
        label,
        isPass: r === 'pass' ? 'true' : 'false',
        isFail: r === 'fail' ? 'true' : 'false',
        pBg: r === 'pass' ? '#0E5A47' : '#fff',
        pFg: r === 'pass' ? '#fff' : '#0E5A47',
        fBg: r === 'fail' ? '#9B1C12' : '#fff',
        fFg: r === 'fail' ? '#fff' : '#9B1C12',
        bd: r === 'fail' ? '#9B1C12' : r === 'pass' ? '#8FBDB5' : '#ECE7D6',
        pass: () => setQa(i, 'pass'),
        fail: () => setQa(i, 'fail'),
      };
    });
    const now = (a) => [{ t: 'Just now', a }, ...S.log];
    let advLabel,
      cantAdvance,
      note = '',
      noteFg = '#5A6A6E',
      advance = () => {};
    if (S.stage === 3) {
      advLabel = 'Repair done, send to QA';
      cantAdvance = !tasksDone;
      note = tasksDone ? 'All repair tasks are ticked.' : 'Tick every repair task to send it to QA.';
      advance = () => this.setState({ stage: 4, log: now('Jordan finished the repair and sent it to QA') });
    } else if (S.stage === 4) {
      advLabel = 'Return to service';
      cantAdvance = !(qaAll && S.qaBy && !samePerson);
      if (qaFail) {
        note = 'A test failed. Send it back to repair, or fix and test again.';
        noteFg = '#9B1C12';
      } else if (samePerson) {
        note = 'QA must be signed off by someone other than the repair tech.';
        noteFg = '#9B1C12';
      } else if (!qaAll) note = 'Pass every test to return the truck to service.';
      else if (!S.qaBy) note = 'Choose who signed off the QA.';
      else {
        note = 'Ready to go back into service.';
        noteFg = '#0E5A47';
      }
      advance = () => this.setState({ stage: 5, log: now(S.qaBy + ' passed QA. Truck 04 returned to service') });
    } else {
      advLabel = 'Closed';
      cantAdvance = true;
      note = 'Work order closed.';
      noteFg = '#0E5A47';
    }
    const base = [
      { t: '9:40 AM', a: 'Repair started' },
      { t: '9:05 AM', a: 'Pump arrived from vendor' },
      { t: '7:30 AM', a: 'Jordan diagnosed: pump worn' },
      { t: '7:12 AM', a: 'Crew B reported it at pre-trip. Truck taken out of service' },
    ];
    const done = S.stage === 5;
    return {
      steps,
      tasks,
      qa,
      qaBy: S.qaBy,
      qaLocked: S.stage !== 4,
      note,
      noteFg,
      advLabel,
      cantAdvance,
      advance,
      done,
      advBg: cantAdvance ? '#E6E1CF' : S.stage === 4 ? '#0E5A47' : '#123C43',
      advFg: cantAdvance ? '#5A6A6E' : '#fff',
      assetStatus: done ? 'Truck 04 back in service' : 'Truck 04 out of service',
      assetBg: done ? '#DDEFE9' : '#F9DAD6',
      assetFg: done ? '#0E5A47' : '#9B1C12',
      setQaBy: (e) => this.setState({ qaBy: e.target.value }),
      log: [...S.log, ...base],
      reset: () => this.setState(this.fresh()),
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-work-order"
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
                <Link to="/later/service" style={{ color: '#5A6A6E' }}>
                  Technical Service Center
                </Link>{' '}
                · WO-0142{' '}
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
                Truck 04 · Liftgate slow to raise, grinding noise
              </h1>
              <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
                <span
                  style={{
                    background: '#F9DAD6',
                    color: '#9B1C12',
                    fontSize: 13,
                    fontWeight: 700,
                    padding: '3px 10px',
                    borderRadius: 999,
                  }}
                >
                  High priority
                </span>
                <span
                  style={{
                    background: v.assetBg,
                    color: v.assetFg,
                    fontSize: 13,
                    fontWeight: 700,
                    padding: '3px 10px',
                    borderRadius: 999,
                  }}
                >
                  {v.assetStatus}
                </span>
                <span
                  style={{
                    background: '#F2EED9',
                    color: '#4A5356',
                    fontSize: 13,
                    fontWeight: 600,
                    padding: '3px 10px',
                    borderRadius: 999,
                  }}
                >
                  Tech: Jordan Okafor
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={v.reset}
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
              Reset demo
            </button>
          </header>
          <ol
            aria-label="Work order steps"
            style={{
              listStyle: 'none',
              margin: '0',
              padding: '0',
              display: 'grid',
              gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
              gap: 6,
            }}
          >
            {v.steps.map((s: any, $index: number) => (
              <li
                key={$index}
                aria-current={s.cur}
                style={{
                  background: s.bg,
                  color: s.fg,
                  borderRadius: 10,
                  padding: '10px 12px',
                  fontSize: 13,
                  fontWeight: 700,
                  minWidth: '0',
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 600, opacity: '.85' }}>{s.n}</div>
                {s.label}
              </li>
            ))}
          </ol>
          {v.done ? (
            <div
              role="status"
              style={{
                background: '#DDEFE9',
                color: '#0E5A47',
                borderRadius: 12,
                padding: '14px 16px',
                fontWeight: 600,
              }}
            >
              Truck 04 is back in service. It shows as Ready on the readiness board, dispatch can assign it, and the
              cost is added to its repair history.
            </div>
          ) : null}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
            <div style={{ flex: '999 1 520px', minWidth: '0', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <section
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  border: '1px solid #ECE7D6',
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <h2 style={{ margin: '0', fontSize: 16, fontWeight: 700, color: '#123C43' }}>Reported and diagnosed</h2>
                <div style={{ display: 'flex', gap: 10 }}>
                  <div
                    aria-label="Crew photo 1"
                    role="img"
                    style={{ width: 88, height: 66, borderRadius: 10, background: '#DCE9E6' }}
                  ></div>
                  <div
                    aria-label="Crew photo 2"
                    role="img"
                    style={{ width: 88, height: 66, borderRadius: 10, background: '#DCE9E6' }}
                  ></div>
                  <div style={{ fontSize: 14, lineHeight: 1.45 }}>
                    <span style={{ fontWeight: 600 }}>Crew B at pre-trip, 7:12 AM:</span> "Liftgate raises slowly and
                    makes a grinding noise." Marked not safe to use.
                  </div>
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.45, background: '#FAF7EC', borderRadius: 10, padding: 12 }}>
                  <span style={{ fontWeight: 600 }}>Diagnosis (Jordan):</span> hydraulic pump worn and fluid low.
                  Replace pump, refill fluid, check hoses. In-house job, about 3 hours.
                </div>
              </section>
              <section style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: 20 }}>
                <h2 style={{ margin: '0 0 10px', fontSize: 16, fontWeight: 700, color: '#123C43' }}>Repair tasks</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                  {v.tasks.map((t: any, $index: number) => (
                    <label
                      key={$index}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        padding: '10px 12px',
                        borderRadius: 10,
                        background: '#FAF7EC',
                        fontSize: 14,
                        cursor: 'pointer',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={t.on}
                        onChange={t.toggle}
                        style={{ width: 20, height: 20, accentColor: '#123C43' }}
                      />
                      <span style={{ flex: 1, textDecoration: t.deco }}>{t.label}</span>
                      <span style={{ fontSize: 12, color: '#5A6A6E' }}>{t.time}</span>
                    </label>
                  ))}
                </div>
              </section>
              <section
                style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: '20px 20px 8px' }}
              >
                <h2 style={{ margin: '0 0 6px', fontSize: 16, fontWeight: 700, color: '#123C43' }}>Parts and labor</h2>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th>Item</th>
                      <th>From</th>
                      <th style={{ textAlign: 'right' }}>Qty</th>
                      <th style={{ textAlign: 'right' }}>Cost</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Liftgate hydraulic pump</td>
                      <td style={{ color: '#5A6A6E' }}>Vendor · 1-yr warranty</td>
                      <td style={{ textAlign: 'right' }}>1</td>
                      <td style={{ textAlign: 'right' }}>$640</td>
                    </tr>
                    <tr>
                      <td>Hydraulic fluid, 1 gal</td>
                      <td style={{ color: '#5A6A6E' }}>Shop stock</td>
                      <td style={{ textAlign: 'right' }}>2</td>
                      <td style={{ textAlign: 'right' }}>$58</td>
                    </tr>
                    <tr>
                      <td>Hose clamps</td>
                      <td style={{ color: '#5A6A6E' }}>Shop stock</td>
                      <td style={{ textAlign: 'right' }}>4</td>
                      <td style={{ textAlign: 'right' }}>$12</td>
                    </tr>
                    <tr>
                      <td>Labor · Jordan Okafor</td>
                      <td style={{ color: '#5A6A6E' }}>In-house</td>
                      <td style={{ textAlign: 'right' }}>3.0 h</td>
                      <td style={{ textAlign: 'right' }}>$165</td>
                    </tr>
                    <tr>
                      <td style={{ fontWeight: 700 }}>Total</td>
                      <td style={{ color: '#5A6A6E' }}>Truck 04 budget now 192% used</td>
                      <td></td>
                      <td style={{ textAlign: 'right', fontWeight: 700 }}>$875</td>
                    </tr>
                  </tbody>
                </table>
              </section>
            </div>
            <aside style={{ flex: '1 1 380px', maxWidth: 480, display: 'flex', flexDirection: 'column', gap: 16 }}>
              <section
                aria-labelledby="qa-h"
                style={{
                  background: '#fff',
                  borderRadius: 16,
                  border: '1.5px solid #123C43',
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div>
                  <h2
                    id="qa-h"
                    style={{
                      margin: '0',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: 20,
                      fontWeight: 600,
                      color: '#123C43',
                    }}
                  >
                    QA tests
                  </h2>
                  <div style={{ fontSize: 13, color: '#5A6A6E' }}>
                    From the liftgate QA template. Done by someone other than the repair tech.
                  </div>
                </div>
                {v.qa.map((q: any, $index: number) => (
                  <div
                    key={$index}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '8px 10px',
                      borderRadius: 10,
                      border: `1.5px solid ${q.bd}`,
                    }}
                  >
                    <span style={{ flex: 1, fontSize: 14, fontWeight: 600, lineHeight: 1.3 }}>{q.label}</span>
                    <button
                      type="button"
                      aria-pressed={q.isPass}
                      onClick={q.pass}
                      disabled={v.qaLocked}
                      style={{
                        font: 'inherit',
                        fontSize: 13,
                        fontWeight: 700,
                        minWidth: 60,
                        minHeight: 40,
                        borderRadius: 8,
                        border: '1.5px solid #0E5A47',
                        background: q.pBg,
                        color: q.pFg,
                        cursor: 'pointer',
                      }}
                    >
                      Pass
                    </button>
                    <button
                      type="button"
                      aria-pressed={q.isFail}
                      onClick={q.fail}
                      disabled={v.qaLocked}
                      style={{
                        font: 'inherit',
                        fontSize: 13,
                        fontWeight: 700,
                        minWidth: 60,
                        minHeight: 40,
                        borderRadius: 8,
                        border: '1.5px solid #9B1C12',
                        background: q.fBg,
                        color: q.fFg,
                        cursor: 'pointer',
                      }}
                    >
                      Fail
                    </button>
                  </div>
                ))}
                <label style={{ fontSize: 13, fontWeight: 600, color: '#4A5356' }}>
                  QA signed off by{' '}
                  <select
                    value={v.qaBy}
                    onChange={v.setQaBy}
                    style={{
                      display: 'block',
                      width: '100%',
                      marginTop: 4,
                      font: 'inherit',
                      fontSize: 14,
                      padding: 10,
                      border: '1.5px solid #CFC9B4',
                      borderRadius: 10,
                      background: '#fff',
                    }}
                  >
                    <option value="">Choose a person</option>
                    <option>Jordan Okafor</option>
                    <option>Danny</option>
                    <option>Sam Rivera</option>
                  </select>{' '}
                </label>
                <div style={{ fontSize: 13, fontWeight: 600, color: v.noteFg }}>{v.note}</div>
                <button
                  type="button"
                  onClick={v.advance}
                  disabled={v.cantAdvance}
                  style={{
                    font: 'inherit',
                    fontSize: 16,
                    fontWeight: 700,
                    minHeight: 52,
                    borderRadius: 12,
                    border: 'none',
                    background: v.advBg,
                    color: v.advFg,
                    cursor: 'pointer',
                  }}
                >
                  {v.advLabel}
                </button>
              </section>
              <section style={{ background: '#F2EED9', borderRadius: 16, padding: 18 }}>
                <h2 style={{ margin: '0 0 8px', fontSize: 15, fontWeight: 700, color: '#123C43' }}>Activity</h2>
                {v.log.map((l: any, $index: number) => (
                  <div key={$index} style={{ display: 'flex', gap: 10, fontSize: 13, padding: '5px 0' }}>
                    <span style={{ flex: 'none', width: 64, color: '#5A6A6E' }}>{l.t}</span>
                    <span>{l.a}</span>
                  </div>
                ))}
              </section>
            </aside>
          </div>
        </main>
      </div>
    );
  }
}
