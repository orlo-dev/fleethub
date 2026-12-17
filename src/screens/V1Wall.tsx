// Fleet Hub V1 · Wallboard
// Built from the Fleet Hub design canvas (artboard V1Wall.dc.html). Sample data only.
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './V1Wall.css';

export default class V1WallScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = { tvs: 1, view: 'ready', stale: false, alert: false, pin: false };
  }
  renderVals() {
    const S = this.state,
      set = (o) => this.setState(o);
    const btn = (label, on, pick) => ({
      label,
      on: on ? 'true' : 'false',
      bg: on ? '#D7E862' : 'transparent',
      fg: on ? '#123C43' : '#FAF7EC',
      pick,
    });
    const ctls = [
      btn('One TV', S.tvs === 1, () => set({ tvs: 1 })),
      btn('Two TVs', S.tvs === 2, () => set({ tvs: 2 })),
      btn(
        S.tvs === 1
          ? S.view === 'ready'
            ? 'Next view: Morning launch'
            : 'Next view: Ready board'
          : 'Screen 2: Morning launch',
        false,
        () => set({ view: S.view === 'ready' ? 'launch' : 'ready' }),
      ),
      btn(S.pin ? 'Pinned' : 'Pin this view', S.pin, () => set({ pin: !S.pin })),
      btn('Simulate stale data', S.stale, () => set({ stale: !S.stale })),
      btn(S.alert ? 'Acknowledge alert' : 'Simulate urgent alert', S.alert, () => set({ alert: !S.alert })),
    ];
    const rot = S.pin ? 'Pinned by a manager' : 'Rotates every 25 seconds · switches by time of day';
    const mk = (view, label, foot, strip, two) => ({
      isReady: view === 'ready',
      isLaunch: view === 'launch',
      title: view === 'ready' ? 'Ready board' : 'Morning launch',
      titleSize: two ? '34px' : '40px',
      label,
      foot,
      strip,
    });
    const screens =
      S.tvs === 1
        ? [
            mk(
              S.view,
              'One TV · ' + (S.view === 'ready' ? 'view 1 of 2' : 'view 2 of 2'),
              rot + ' · Down units always show in the side strip · view only',
              S.view !== 'ready',
              false,
            ),
          ]
        : [
            mk('ready', 'Screen 1 · always Ready board', 'Screen 1 stays on the Ready board · view only', false, true),
            mk('launch', 'Screen 2 · rotating', rot + ' · view only', false, true),
          ];
    const units = [
      {
        id: 'T1001',
        status: 'READY',
        icon: '✓',
        reason: 'Crew A · starts 7:30',
        back: 'No open safety issues',
        bg: '#DDEFE9',
        fg: '#0E5A47',
      },
      {
        id: 'T1002',
        status: 'DOWN',
        icon: '✕',
        reason: 'Brakes',
        back: 'Expected back Fri 12 PM',
        bg: '#F9DAD6',
        fg: '#9B1C12',
      },
    ];
    const G = '#5FD3A8',
      A = '#F2C14E';
    const small = [
      ['K1001', 'Ready', 'Hand tools', G, '✓'],
      ['K1002', 'Incomplete', 'Slot 4 empty', A, '!'],
      ['K1101', 'Ready', 'Power tools', G, '✓'],
      ['K1102', 'Ready', 'Power tools', G, '✓'],
      ['K1201', 'Ready', 'Demo', G, '✓'],
      ['K1202', 'Ready', 'Demo', G, '✓'],
      ['G1001', 'Ready', 'Gear set', G, '✓'],
      ['G1002', 'Ready', 'Gear set', G, '✓'],
      ['S1001', 'Reserved', 'Stair climber · Crew A', G, '✓'],
      ['S1002', 'Ready', 'Pallet jack', G, '✓'],
    ].map(([id, status, what, c, icon]) => ({ id, status, what, c, icon }));
    const extra = {
      units,
      small,
      stale: S.stale,
      updated: S.stale ? 'Updated 7:02 AM ⚠' : 'Updated 7:50 AM',
      updFg: S.stale ? '#F2C14E' : '#D7E862',
    };
    return { ctls, screens: screens.map((x) => ({ ...x, ...extra })), alert: S.alert };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-v1-wall"
        style={{
          width: 1920,
          height: 1080,
          boxSizing: 'border-box',
          background: '#0B1F23',
          fontFamily: 'Inter, system-ui, sans-serif',
          color: '#FAF7EC',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            flex: 'none',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 10,
            padding: '10px 24px',
            background: '#263238',
            fontSize: 14,
          }}
        >
          <strong style={{ color: '#D7E862', marginRight: 6 }}>Wallboard setup</strong>
          <span style={{ color: '#B5D3CE' }}>(this bar is hidden on the TV)</span>
          <span style={{ flex: 1 }}></span>
          {v.ctls.map((c: any, $index: number) => (
            <button
              key={$index}
              type="button"
              className="ctl"
              aria-pressed={c.on}
              onClick={c.pick}
              style={{ background: c.bg, color: c.fg, border: '1.5px solid #5C8E87' }}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div style={{ flex: 1, minHeight: '0', display: 'flex', gap: 16, padding: 16, position: 'relative' }}>
          {v.screens.map((s: any, $index: number) => (
            <div
              key={$index}
              style={{
                flex: 1,
                minWidth: '0',
                borderRadius: 14,
                background: '#123C43',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                border: '3px solid #1C4D55',
              }}
            >
              <div
                style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '20px 30px', background: '#0F343A' }}
              >
                <img src={orloLogo} alt="Orlo Junk Removal" style={{ height: 46, width: 88, display: 'block' }} />
                <div className="sg" style={{ fontSize: s.titleSize, fontWeight: 600 }}>
                  {s.title}
                </div>
                <span style={{ flex: 1 }}></span>
                <div style={{ textAlign: 'right', fontSize: 20, color: '#B5D3CE' }}>
                  {s.label}
                  <br />
                  <span style={{ color: s.updFg, fontWeight: 700 }}>{s.updated}</span>
                </div>
              </div>
              {s.stale ? (
                <div
                  role="alert"
                  style={{
                    background: '#F2C14E',
                    color: '#2A1E00',
                    fontSize: 30,
                    fontWeight: 800,
                    padding: '16px 30px',
                  }}
                >
                  ⚠ DATA IS STALE. Last update 7:02 AM, 48 min ago. Don't trust this board until it reconnects.
                </div>
              ) : null}
              <div style={{ flex: 1, minHeight: '0', display: 'flex' }}>
                <div
                  style={{
                    flex: 1,
                    minWidth: '0',
                    padding: '24px 30px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 18,
                  }}
                >
                  {s.isReady ? (
                    <>
                      <div
                        style={{
                          flex: 1,
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
                          gap: 20,
                        }}
                      >
                        {s.units.map((u: any, $index: number) => (
                          <div
                            key={$index}
                            style={{
                              borderRadius: 18,
                              padding: '28px 34px',
                              background: u.bg,
                              color: u.fg,
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'center',
                              gap: 14,
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span className="sg" style={{ fontSize: 96, fontWeight: 700 }}>
                                {u.id}
                              </span>
                              <span className="sg" style={{ fontSize: 60, fontWeight: 700 }}>
                                {`${u.icon} ${u.status}`}
                              </span>
                            </div>
                            <div style={{ fontSize: 44, fontWeight: 600 }}>{u.reason}</div>
                            <div style={{ fontSize: 34 }}>{u.back}</div>
                          </div>
                        ))}
                      </div>
                      <div
                        style={{
                          display: 'grid',
                          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                          gap: 12,
                        }}
                      >
                        {s.small.map((k: any, $index: number) => (
                          <div
                            key={$index}
                            style={{
                              borderRadius: 12,
                              padding: '16px 20px',
                              background: '#0F343A',
                              borderLeft: `10px solid ${k.c}`,
                              fontSize: 28,
                            }}
                          >
                            <strong>{k.id}</strong>{' '}
                            <span style={{ color: k.c, fontWeight: 700 }}>{`${k.icon} ${k.status}`}</span>
                            <div style={{ fontSize: 22, color: '#B5D3CE' }}>{k.what}</div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : null}
                  {s.isLaunch ? (
                    <>
                      <div
                        style={{
                          background: '#5E1A14',
                          borderRadius: 16,
                          padding: '18px 24px',
                          fontSize: 30,
                          fontWeight: 700,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 6,
                        }}
                      >
                        <div style={{ fontSize: 20, letterSpacing: '.08em', color: '#F9DAD6' }}>BLOCKERS FIRST</div>
                        <div>✕ T1002 Down · brakes · no crew assigned</div>
                        <div>! K1002 Incomplete · slot 4 empty · can't load</div>
                      </div>
                      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 28 }}>
                        <thead>
                          <tr style={{ color: '#8FBDB5', fontSize: 20, textAlign: 'left' }}>
                            <th style={{ padding: '10px 12px', color: '#8FBDB5' }}>CREW</th>
                            <th style={{ padding: '10px 12px', color: '#8FBDB5' }}>TRUCK</th>
                            <th style={{ padding: '10px 12px', color: '#8FBDB5' }}>START</th>
                            <th style={{ padding: '10px 12px', color: '#8FBDB5' }}>PRE-TRIP</th>
                            <th style={{ padding: '10px 12px', color: '#8FBDB5' }}>KITS AND GEAR</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td
                              style={{
                                padding: '16px 12px',
                                borderTop: '2px solid #1C4D55',
                                color: '#FAF7EC',
                                fontSize: 28,
                              }}
                            >
                              Crew A
                            </td>
                            <td
                              style={{
                                padding: '16px 12px',
                                borderTop: '2px solid #1C4D55',
                                color: '#FAF7EC',
                                fontSize: 28,
                                fontWeight: 700,
                              }}
                            >
                              T1001 ✓
                            </td>
                            <td
                              style={{
                                padding: '16px 12px',
                                borderTop: '2px solid #1C4D55',
                                color: '#FAF7EC',
                                fontSize: 28,
                              }}
                            >
                              7:30
                            </td>
                            <td
                              style={{
                                padding: '16px 12px',
                                borderTop: '2px solid #1C4D55',
                                color: '#F2C14E',
                                fontSize: 28,
                                fontWeight: 700,
                              }}
                            >
                              ◐ In progress
                            </td>
                            <td
                              style={{
                                padding: '16px 12px',
                                borderTop: '2px solid #1C4D55',
                                color: '#FAF7EC',
                                fontSize: 26,
                              }}
                            >
                              K1001 ✓ · K1101 ✓ · G1002 ✓ · S1001 reserved
                            </td>
                          </tr>
                          <tr>
                            <td
                              style={{
                                padding: '16px 12px',
                                borderTop: '2px solid #1C4D55',
                                color: '#B5D3CE',
                                fontSize: 28,
                              }}
                            >
                              None
                            </td>
                            <td
                              style={{
                                padding: '16px 12px',
                                borderTop: '2px solid #1C4D55',
                                color: '#F59B90',
                                fontSize: 28,
                                fontWeight: 700,
                              }}
                            >
                              T1002 ✕
                            </td>
                            <td
                              style={{
                                padding: '16px 12px',
                                borderTop: '2px solid #1C4D55',
                                color: '#B5D3CE',
                                fontSize: 28,
                              }}
                            >
                              —
                            </td>
                            <td
                              style={{
                                padding: '16px 12px',
                                borderTop: '2px solid #1C4D55',
                                color: '#F59B90',
                                fontSize: 28,
                                fontWeight: 700,
                              }}
                            >
                              ✕ Failed
                            </td>
                            <td
                              style={{
                                padding: '16px 12px',
                                borderTop: '2px solid #1C4D55',
                                color: '#B5D3CE',
                                fontSize: 26,
                              }}
                            >
                              Back Fri 12 PM
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </>
                  ) : null}
                </div>
                {s.strip ? (
                  <div
                    style={{
                      flex: 'none',
                      width: 300,
                      background: '#5E1A14',
                      padding: '24px 22px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12,
                    }}
                  >
                    <div style={{ fontSize: 20, letterSpacing: '.08em', color: '#F9DAD6', fontWeight: 700 }}>
                      DOWN NOW
                    </div>
                    <div className="sg" style={{ fontSize: 44, fontWeight: 700 }}>
                      ✕ T1002
                    </div>
                    <div style={{ fontSize: 22 }}>Brakes · back Fri 12 PM</div>
                  </div>
                ) : null}
              </div>
              <div style={{ padding: '12px 30px', fontSize: 18, color: '#8FBDB5', background: '#0F343A' }}>
                {s.foot}
              </div>
            </div>
          ))}
          {v.alert ? (
            <div
              role="alert"
              style={{
                position: 'absolute',
                inset: 16,
                borderRadius: 14,
                background: '#9B1C12',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 18,
                textAlign: 'center',
              }}
            >
              <div className="sg" style={{ fontSize: 120, fontWeight: 700 }}>
                ✕ T1002 IS DOWN
              </div>
              <div style={{ fontSize: 44, fontWeight: 600 }}>Safety item failed on pre-trip: brakes</div>
              <div style={{ fontSize: 30, color: '#F9DAD6' }}>Showing until a manager acknowledges it in the app</div>
            </div>
          ) : null}
        </div>
      </div>
    );
  }
}
