// Fleet Hub · Crew pre-trip inspection
// Built from the Fleet Hub design canvas (artboard Field.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloMark from '../assets/orlo-mark.png';
import './Field.css';

export default class FieldScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = { screen: 'home', res: {}, safe: null, from: 'home' };
  }
  renderVals() {
    const defs = [
      ['tires', 'Tires and wheels', 'Tread, pressure, lug nuts'],
      ['lights', 'Lights and signals', 'Head, brake, turn, hazard'],
      ['brakes', 'Brakes and horn', 'Pedal feel, parking brake'],
      ['mirrors', 'Mirrors and glass', 'Clean, no cracks'],
      ['liftgate', 'Liftgate or ramp', 'Raises, lowers, latches'],
      ['leaks', 'Fluid leaks', 'Look under the truck'],
      ['cargo', 'Cargo area', 'Floor, walls, tie-down points'],
      ['safety', 'Safety gear', 'First aid kit, extinguisher, cones'],
    ];
    const res = this.state.res;
    const set = (id, v) => this.setState({ res: { ...res, [id]: v } });
    const items = defs.map(([id, label, hint]) => {
      const r = res[id];
      return {
        label,
        hint,
        isPass: r === 'pass' ? 'true' : 'false',
        isIssue: r === 'issue' ? 'true' : 'false',
        passBg: r === 'pass' ? '#0E5A47' : '#fff',
        passFg: r === 'pass' ? '#fff' : '#0E5A47',
        issBg: r === 'issue' ? '#9B1C12' : '#fff',
        issFg: r === 'issue' ? '#fff' : '#9B1C12',
        border: r === 'issue' ? '#9B1C12' : r === 'pass' ? '#8FBDB5' : '#ECE7D6',
        pass: () => set(id, 'pass'),
        issue: () => set(id, 'issue'),
      };
    });
    const doneCount = Object.keys(res).length;
    const issues = defs.filter(([id]) => res[id] === 'issue').map((d) => d[1]);
    const ready = doneCount === defs.length;
    const sc = this.state.screen;
    const safeOpts = [
      ['yes', 'Yes'],
      ['unsure', 'Not sure'],
      ['no', 'No'],
    ];
    const hadIssue = issues.length > 0 || this.state.from === 'home';
    return {
      isHome: sc === 'home',
      isCheck: sc === 'check',
      isIssue: sc === 'issue',
      isDone: sc === 'done',
      items,
      doneCount,
      pct: Math.round((doneCount / defs.length) * 100),
      notReady: !ready,
      subBg: ready ? (issues.length ? '#9B1C12' : '#D7E862') : '#E6E1CF',
      subFg: ready ? (issues.length ? '#fff' : '#123C43') : '#5A6A6E',
      submitLabel: !ready
        ? 'Check every item to finish'
        : issues.length
          ? 'Report ' + issues.length + ' issue' + (issues.length > 1 ? 's' : '')
          : 'Truck is good to go',
      issueTitle: issues.length ? issues.join(', ') : 'New problem',
      safety: safeOpts.map(([id, label]) => ({
        label,
        on: this.state.safe === id ? 'true' : 'false',
        bg: this.state.safe === id ? '#123C43' : '#fff',
        fg: this.state.safe === id ? '#FAF7EC' : '#123C43',
        pick: () => this.setState({ safe: id }),
      })),
      doneCircle: hadIssue ? '#8FBDB5' : '#D7E862',
      doneTitle: hadIssue ? 'Report sent' : 'All set. Drive safe!',
      doneBody: hadIssue
        ? 'Dispatch has been told and will let you know which truck to take. The shop gets a work order with your photos.'
        : 'Truck 07 is marked ready on the board. Next up: your kit check.',
      start: () => this.setState({ screen: 'check' }),
      report: () => this.setState({ screen: 'issue', from: 'home' }),
      home: () => this.setState({ screen: 'home' }),
      back: () => this.setState({ screen: this.state.from }),
      submit: () => {
        if (!ready) return;
        this.setState(issues.length ? { screen: 'issue', from: 'check' } : { screen: 'done', from: 'check' });
      },
      send: () => this.setState({ screen: 'done' }),
      reset: () => this.setState({ screen: 'home', res: {}, safe: null, from: 'home' }),
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-field"
        style={{
          width: '100%',
          maxWidth: 390,
          height: '100dvh',
          maxHeight: 844,
          boxSizing: 'border-box',
          background: '#FAF7EC',
          fontFamily: 'Inter, system-ui, sans-serif',
          color: '#263238',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {v.isHome ? (
          <>
            <div
              style={{
                background: '#123C43',
                color: '#FAF7EC',
                padding: '22px 22px 22px',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <img src={orloMark} alt="Orlo" style={{ width: 38, height: 28, display: 'block' }} />
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16 }}>
                    Fleet Hub
                  </span>
                </div>
                <Link
                  to="/explore/sign-in"
                  aria-label="Chris Bell, switch account"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    background: '#8FBDB5',
                    color: '#123C43',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                    fontSize: 14,
                    textDecoration: 'none',
                  }}
                >
                  CB
                </Link>
              </div>
              <div style={{ fontSize: 14, color: '#B5D3CE', marginTop: 14 }}>Thursday · Chris Bell · Crew B lead</div>
              <h1
                style={{
                  margin: '0',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 26,
                  fontWeight: 600,
                  lineHeight: 1.15,
                }}
              >
                Morning! 3 jobs today on Truck 07.
              </h1>
            </div>
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '16px 18px 20px',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div
                style={{
                  background: '#fff',
                  border: '1px solid #ECE7D6',
                  borderRadius: 18,
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#5A6A6E',
                    textTransform: 'uppercase',
                    letterSpacing: '.05em',
                  }}
                >
                  Assigned to you by dispatch
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div
                    aria-hidden="true"
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: '#DCE9E6',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#123C43" strokeWidth="2">
                      <path d="M1 3h15v13H1zM16 8h4l3 3v5h-7z"></path>
                      <circle cx="5.5" cy="18.5" r="2.5"></circle>
                      <circle cx="18.5" cy="18.5" r="2.5"></circle>
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 16, color: '#123C43' }}>Truck 07</div>
                    <div style={{ fontSize: 13, color: '#5A6A6E' }}>20 ft box truck · 48,210 mi</div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      background: '#DCE9E6',
                      color: '#123C43',
                      padding: '4px 8px',
                      borderRadius: 6,
                    }}
                  >
                    Appliance dolly 2
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      background: '#DCE9E6',
                      color: '#123C43',
                      padding: '4px 8px',
                      borderRadius: 6,
                    }}
                  >
                    Strap kit B
                  </span>
                  <span
                    style={{
                      fontSize: 12,
                      fontWeight: 600,
                      background: '#DCE9E6',
                      color: '#123C43',
                      padding: '4px 8px',
                      borderRadius: 6,
                    }}
                  >
                    Alex Moreno
                  </span>
                </div>
                <div
                  style={{
                    background: '#FCEFC7',
                    color: '#7A4B00',
                    borderRadius: 10,
                    padding: '9px 12px',
                    fontSize: 14,
                    fontWeight: 600,
                  }}
                >
                  Pre-trip inspection needed before 8:30
                </div>
                <button
                  type="button"
                  className="btn"
                  onClick={v.start}
                  style={{ background: '#D7E862', color: '#123C43', border: 'none' }}
                >
                  Start pre-trip inspection
                </button>
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#5A6A6E',
                  textTransform: 'uppercase',
                  letterSpacing: '.05em',
                  marginTop: 4,
                }}
              >
                Today's schedule
              </div>
              <div style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 14, padding: '4px 14px' }}>
                <div style={{ display: 'flex', gap: 12, padding: '10px 0' }}>
                  <span style={{ flex: 'none', width: 52, fontWeight: 700, color: '#123C43', fontSize: 14 }}>8:30</span>
                  <span style={{ fontSize: 14 }}>
                    <span style={{ display: 'block', fontWeight: 600 }}>Basement cleanout</span>
                    <span style={{ color: '#5A6A6E', fontSize: 13 }}>Pine Rd · 2 hrs</span>
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 12, padding: '10px 0', borderTop: '1px solid #ECE7D6' }}>
                  <span style={{ flex: 'none', width: 52, fontWeight: 700, color: '#123C43', fontSize: 14 }}>
                    11:00
                  </span>
                  <span style={{ fontSize: 14 }}>
                    <span style={{ display: 'block', fontWeight: 600 }}>Mattress and box spring</span>
                    <span style={{ color: '#5A6A6E', fontSize: 13 }}>Lake Dr · 1.5 hrs</span>
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 12, padding: '10px 0', borderTop: '1px solid #ECE7D6' }}>
                  <span style={{ flex: 'none', width: 52, fontWeight: 700, color: '#123C43', fontSize: 14 }}>2:00</span>
                  <span style={{ fontSize: 14 }}>
                    <span style={{ display: 'block', fontWeight: 600 }}>Estate cleanout</span>
                    <span style={{ color: '#5A6A6E', fontSize: 13 }}>Hill Ct · 3 hrs</span>
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="btn"
                onClick={v.report}
                style={{ background: '#fff', color: '#123C43', border: '1.5px solid #123C43' }}
              >
                Report a problem
              </button>
            </div>
          </>
        ) : null}
        {v.isCheck ? (
          <>
            <div style={{ padding: '20px 22px 14px', background: '#123C43', color: '#FAF7EC' }}>
              <button
                type="button"
                onClick={v.home}
                style={{
                  font: 'inherit',
                  fontSize: 14,
                  background: 'none',
                  border: 'none',
                  color: '#B5D3CE',
                  padding: '8px 0',
                  cursor: 'pointer',
                }}
              >
                ‹ Back
              </button>
              <h1
                style={{
                  margin: '4px 0 10px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 24,
                  fontWeight: 600,
                }}
              >
                Pre-trip · Truck 07
              </h1>
              <div
                style={{ height: 8, background: '#2B5961', borderRadius: 99, overflow: 'hidden' }}
                role="progressbar"
                aria-label="Inspection progress"
                aria-valuemin={0}
                aria-valuemax={8}
                aria-valuenow={v.doneCount}
              >
                <div style={{ height: 8, width: `${v.pct}%`, background: '#D7E862' }}></div>
              </div>
              <div style={{ fontSize: 13, color: '#B5D3CE', marginTop: 6 }}>{`${v.doneCount} of 8 checked`}</div>
            </div>
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '12px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              {v.items.map((it: any, $index: number) => (
                <div
                  key={$index}
                  style={{
                    background: '#fff',
                    border: `1.5px solid ${it.border}`,
                    borderRadius: 14,
                    padding: '10px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                  }}
                >
                  <div style={{ flex: 1, fontSize: 15, fontWeight: 600, lineHeight: 1.3 }}>
                    {it.label}
                    <div style={{ fontSize: 12, fontWeight: 400, color: '#5A6A6E' }}>{it.hint}</div>
                  </div>
                  <button
                    type="button"
                    className="seg"
                    aria-pressed={it.isPass}
                    onClick={it.pass}
                    style={{ background: it.passBg, color: it.passFg, border: '1.5px solid #0E5A47' }}
                  >
                    OK
                  </button>
                  <button
                    type="button"
                    className="seg"
                    aria-pressed={it.isIssue}
                    onClick={it.issue}
                    style={{ background: it.issBg, color: it.issFg, border: '1.5px solid #9B1C12' }}
                  >
                    Issue
                  </button>
                </div>
              ))}
            </div>
            <div style={{ padding: '12px 16px 22px', background: '#FAF7EC', borderTop: '1px solid #ECE7D6' }}>
              <button
                type="button"
                className="btn"
                onClick={v.submit}
                disabled={v.notReady}
                style={{ background: v.subBg, color: v.subFg, border: 'none' }}
              >
                {v.submitLabel}
              </button>
            </div>
          </>
        ) : null}
        {v.isIssue ? (
          <>
            <div style={{ padding: '20px 22px 18px', background: '#123C43', color: '#FAF7EC' }}>
              <button
                type="button"
                onClick={v.back}
                style={{
                  font: 'inherit',
                  fontSize: 14,
                  background: 'none',
                  border: 'none',
                  color: '#B5D3CE',
                  padding: '8px 0',
                  cursor: 'pointer',
                }}
              >
                ‹ Back
              </button>
              <h1
                style={{ margin: '4px 0 0', fontFamily: "'Space Grotesk', sans-serif", fontSize: 24, fontWeight: 600 }}
              >
                Report a problem
              </h1>
              <div style={{ fontSize: 14, color: '#B5D3CE', marginTop: 4 }}>{`Truck 07 · ${v.issueTitle}`}</div>
            </div>
            <div style={{ flex: 1, padding: '18px 22px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Add photos</div>
                <div style={{ display: 'flex', gap: 10 }}>
                  <button
                    type="button"
                    aria-label="Take a photo"
                    style={{
                      width: 96,
                      height: 96,
                      borderRadius: 14,
                      border: '2px dashed #8FBDB5',
                      background: '#fff',
                      color: '#123C43',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 6,
                      font: 'inherit',
                      fontSize: 12,
                      fontWeight: 600,
                    }}
                  >
                    <svg
                      width="26"
                      height="26"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
                      <circle cx="12" cy="13" r="4"></circle>
                    </svg>
                    Camera
                  </button>
                  <div style={{ width: 96, height: 96, borderRadius: 14, background: '#DCE9E6' }}></div>
                </div>
              </div>
              <div>
                <label htmlFor="what" style={{ fontSize: 14, fontWeight: 600, display: 'block', marginBottom: 8 }}>
                  What did you notice?
                </label>{' '}
                <textarea
                  id="what"
                  rows={3}
                  placeholder="For example: liftgate raises slowly and makes a grinding noise"
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    font: 'inherit',
                    fontSize: 15,
                    border: '1.5px solid #CFC9B4',
                    borderRadius: 12,
                    padding: 12,
                    background: '#fff',
                    resize: 'none',
                  }}
                />
              </div>
              <fieldset style={{ border: 'none', padding: '0', margin: '0' }}>
                <legend style={{ fontSize: 14, fontWeight: 600, marginBottom: 8 }}>Is it safe to drive?</legend>
                <div style={{ display: 'flex', gap: 8 }}>
                  {v.safety.map((s: any, $index: number) => (
                    <button
                      key={$index}
                      type="button"
                      className="seg"
                      aria-pressed={s.on}
                      onClick={s.pick}
                      style={{ flex: 1, background: s.bg, color: s.fg, border: '1.5px solid #123C43' }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <div style={{ marginTop: 'auto', fontSize: 13, color: '#5A6A6E' }}>
                Dispatch and the shop see this right away.
              </div>
              <button
                type="button"
                className="btn"
                onClick={v.send}
                style={{ background: '#123C43', color: '#FAF7EC', border: 'none' }}
              >
                Send report
              </button>
            </div>
          </>
        ) : null}
        {v.isDone ? (
          <div
            style={{
              flex: 1,
              padding: '40px 28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              gap: 16,
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: 88,
                height: 88,
                borderRadius: '50%',
                background: v.doneCircle,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#123C43" strokeWidth="2.5">
                <path d="M20 6 9 17l-5-5"></path>
              </svg>
            </div>
            <h1
              style={{
                margin: '0',
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 28,
                fontWeight: 600,
                color: '#123C43',
              }}
            >
              {v.doneTitle}
            </h1>
            <p style={{ margin: '0', fontSize: 16, lineHeight: 1.5, color: '#4A5356' }}>{v.doneBody}</p>
            <button
              type="button"
              className="btn"
              onClick={v.reset}
              style={{ background: '#123C43', color: '#FAF7EC', border: 'none', marginTop: 12 }}
            >
              Back to today
            </button>
          </div>
        ) : null}
      </div>
    );
  }
}
