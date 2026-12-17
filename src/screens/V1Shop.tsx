// Fleet Hub V1 · Technical Service Center
// Built from the Fleet Hub design canvas (artboard V1Shop.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './V1Shop.css';

export default class V1ShopScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = { role: 'maint', sel: 0, note: '', inv: false, reason: '', cleared: false, by: '', why: '' };
  }
  renderVals() {
    const S = this.state,
      set = (o) => this.setState(o);
    const SEV = {
      'Safety-critical': ['#F9DAD6', '#9B1C12'],
      Moderate: ['#FCEFC7', '#7A4B00'],
      Minor: ['#E6E1CF', '#4A5356'],
    };
    const I = [
      {
        id: 'I-0007',
        asset: 'T1002',
        title: 'Brakes: soft pedal',
        sev: 'Safety-critical',
        system: 'Brakes',
        owner: 'Jordan Okafor',
        opened: 'Today 6:38 AM',
        back: 'Fri 12 PM',
        by: 'Chris Bell (pre-trip)',
        hold: S.cleared ? '✓ Ready' : '✕ Truck Down',
        note: 'Pedal sinks slowly at stop. Possible master cylinder. Same feel noted on Wed post-trip.',
        state: S.cleared ? 'Awaiting verify' : 'Holding truck',
      },
      {
        id: 'I-0006',
        asset: 'T1001',
        title: 'Tarp: small tear, rear left',
        sev: 'Minor',
        system: 'Bed and tarp',
        owner: 'Jordan Okafor',
        opened: 'Mon 5:51 PM',
        back: 'Sat',
        by: 'Taylor Reed (post-trip)',
        hold: '✓ Ready',
        note: 'Triaged: OK to run. Patch Saturday. Drivers mark Same or Worse each pre-trip.',
        state: 'Triaged',
      },
      {
        id: 'I-0005',
        asset: 'K1002',
        title: 'Slot 4 empty: screwdriver set',
        sev: 'Moderate',
        system: 'Hand Tools kit',
        owner: 'Jordan Okafor',
        opened: 'Wed 6:02 PM',
        back: 'Today',
        by: 'Chris Bell (strip-down)',
        hold: '! Kit Incomplete',
        note: 'Logged to kit and slot, no separate item record. Spare on shelf S1 can fill it.',
        state: 'Open',
      },
      {
        id: 'I-0004',
        asset: 'E1003',
        title: 'Impact driver: battery latch broken',
        sev: 'Moderate',
        system: 'Power tool',
        owner: 'Jordan Okafor',
        opened: 'Tue 5:40 PM',
        back: 'Next week',
        by: 'Taylor Reed (tagged out)',
        hold: '✕ Tagged out',
        note: 'On the repair shelf. K1102 uses spare E1004 meanwhile. Only maintenance can clear the tag.',
        state: 'Tagged out',
      },
    ];
    const issues = I.map((x, n) => ({
      ...x,
      meta: x.system + ' · ' + x.opened,
      sevBg: SEV[x.sev][0],
      sevFg: SEV[x.sev][1],
      bd: S.sel === n ? '#123C43' : '#ECE7D6',
      bg: S.sel === n ? '#F6F3E4' : '#fff',
      stFg: x.state === 'Holding truck' || x.state === 'Tagged out' ? '#9B1C12' : '#4A5356',
      pick: () => set({ sel: n }),
    }));
    const sel: any = { ...I[S.sel] };
    const hc = sel.hold.startsWith('✓')
      ? ['#DDEFE9', '#0E5A47']
      : sel.hold.startsWith('!')
        ? ['#FCEFC7', '#7A4B00']
        : ['#F9DAD6', '#9B1C12'];
    sel.hBg = hc[0];
    sel.hFg = hc[1];
    const isBrake = S.sel === 0;
    const R = [
      ['field', 'Chris · Field'],
      ['mgr', 'Danny · Manager'],
      ['maint', 'Jordan · Maintenance'],
    ];
    const roles = R.map(([id, label]) => ({
      label,
      on: S.role === id ? 'true' : 'false',
      bg: S.role === id ? '#123C43' : '#fff',
      fg: S.role === id ? '#FAF7EC' : '#123C43',
      bd: S.role === id ? '#123C43' : '#CFC9B4',
      pick: () => set({ role: id, inv: false, reason: '' }),
    }));
    const ok = S.role === 'maint' ? S.note.trim().length > 3 : S.inv && S.reason;
    const showForm = isBrake && !S.cleared;
    return {
      headline: S.cleared ? 'No trucks held. 3 open issues.' : '1 truck held Down. 4 open issues.',
      roles,
      issues,
      sel,
      clearTitle: isBrake
        ? S.cleared
          ? 'Hold cleared'
          : 'Clear the Down hold'
        : 'Clearing works the same way for this item',
      isField: showForm && S.role === 'field',
      isMaint: showForm && S.role === 'maint',
      isMgr: showForm && S.role === 'mgr',
      cleared: isBrake && S.cleared,
      fixNote: S.note,
      setNote: (e) => set({ note: e.target.value }),
      inv: S.inv,
      toggleInv: () => set({ inv: !S.inv }),
      reason: S.reason,
      setReason: (e) => set({ reason: e.target.value }),
      clrLabel: ok
        ? 'Clear hold and mark Ready'
        : S.role === 'maint'
          ? 'Describe the fix to clear'
          : 'Invoice and reason needed',
      clrBg: ok ? '#D7E862' : '#E6E1CF',
      clrFg: ok ? '#123C43' : '#5A6A6E',
      clear: () => {
        if (ok)
          set({
            cleared: true,
            by: S.role === 'maint' ? 'Jordan Okafor' : 'Danny Hill (solo rule)',
            why: S.role === 'maint' ? S.note : S.reason + ', invoice #44817',
          });
      },
      clearedBy: S.by,
      clearedWhy: S.why,
      reset: () => set({ cleared: false, note: '', inv: false, reason: '' }),
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-v1-shop"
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
          <Link to="/v1/operations">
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
          <Link
            to="/v1/service"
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
              JO
            </div>
            <div style={{ fontSize: 13, lineHeight: 1.35, color: '#B5D3CE', minWidth: '0' }}>
              <div style={{ color: '#FAF7EC', fontWeight: 600 }}>Jordan Okafor</div>
              Maintenance, Field ·{' '}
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
                Technical Service Center · Thursday, Dec 17{' '}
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
                }}
              >
                {v.headline}
              </h1>
            </div>
            <div
              role="group"
              aria-label="Preview as"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                background: '#fff',
                border: '1px solid #ECE7D6',
                borderRadius: 12,
                padding: '6px 8px',
              }}
            >
              <span style={{ fontSize: 12, fontWeight: 600, color: '#5A6A6E', padding: '0 4px' }}>Preview as</span>
              {v.roles.map((r: any, $index: number) => (
                <button
                  key={$index}
                  type="button"
                  className="chip"
                  aria-pressed={r.on}
                  onClick={r.pick}
                  style={{ background: r.bg, color: r.fg, border: `1.5px solid ${r.bd}` }}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </header>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22, alignItems: 'flex-start' }}>
            <section
              aria-labelledby="q-h"
              style={{
                flex: '1 1 420px',
                minWidth: '0',
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: 20,
              }}
            >
              <h2
                id="q-h"
                style={{
                  margin: '0 0 12px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#123C43',
                }}
              >
                Issue queue
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {v.issues.map((i: any, $index: number) => (
                  <button
                    key={$index}
                    type="button"
                    onClick={i.pick}
                    style={{
                      font: 'inherit',
                      textAlign: 'left',
                      cursor: 'pointer',
                      borderRadius: 14,
                      padding: '12px 14px',
                      border: `2px solid ${i.bd}`,
                      background: i.bg,
                      display: 'flex',
                      gap: 12,
                      alignItems: 'flex-start',
                    }}
                  >
                    <span
                      style={{
                        flex: 'none',
                        fontSize: 12,
                        fontWeight: 700,
                        padding: '4px 8px',
                        borderRadius: 6,
                        background: i.sevBg,
                        color: i.sevFg,
                      }}
                    >
                      {i.sev}
                    </span>
                    <span style={{ flex: 1, minWidth: '0' }}>
                      <span style={{ display: 'block', fontWeight: 700, color: '#123C43' }}>
                        {`${i.asset} · ${i.title}`}
                      </span>
                      <span style={{ display: 'block', fontSize: 13, color: '#5A6A6E' }}>{i.meta}</span>
                    </span>
                    <span style={{ flex: 'none', fontSize: 12, fontWeight: 700, color: i.stFg }}>{i.state}</span>
                  </button>
                ))}
              </div>
              <p style={{ margin: '14px 0 0', fontSize: 13, color: '#5A6A6E' }}>
                Work orders, PM, parts and vendors come in Version 2 and 3.
              </p>
            </section>
            <section
              aria-labelledby="d-h"
              style={{
                flex: '1 1 460px',
                minWidth: '0',
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontSize: 13, color: '#5A6A6E' }}>{`${v.sel.id} · reported by ${v.sel.by}`}</div>
                  <h2
                    id="d-h"
                    style={{
                      margin: '2px 0 0',
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: 22,
                      fontWeight: 600,
                      color: '#123C43',
                    }}
                  >
                    {`${v.sel.asset} · ${v.sel.title}`}
                  </h2>
                </div>
                <span
                  style={{
                    flex: 'none',
                    fontSize: 13,
                    fontWeight: 700,
                    padding: '5px 10px',
                    borderRadius: 999,
                    background: v.sel.hBg,
                    color: v.sel.hFg,
                  }}
                >
                  {v.sel.hold}
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 14 }}>
                <div style={{ background: '#FAF7EC', borderRadius: 10, padding: '10px 12px' }}>
                  <div style={{ fontSize: 12, color: '#5A6A6E' }}>System</div>
                  {v.sel.system}
                </div>
                <div style={{ background: '#FAF7EC', borderRadius: 10, padding: '10px 12px' }}>
                  <div style={{ fontSize: 12, color: '#5A6A6E' }}>Owner</div>
                  {v.sel.owner}
                </div>
                <div style={{ background: '#FAF7EC', borderRadius: 10, padding: '10px 12px' }}>
                  <div style={{ fontSize: 12, color: '#5A6A6E' }}>Opened</div>
                  {v.sel.opened}
                </div>
                <div style={{ background: '#FAF7EC', borderRadius: 10, padding: '10px 12px' }}>
                  <div style={{ fontSize: 12, color: '#5A6A6E' }}>Back by</div>
                  {v.sel.back}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }} aria-label="Photos">
                <div
                  style={{
                    flex: 1,
                    height: 86,
                    borderRadius: 10,
                    background: '#DCE9E6',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 6,
                    boxSizing: 'border-box',
                    fontSize: 11,
                    color: '#123C43',
                  }}
                >
                  Close-up
                </div>
                <div
                  style={{
                    flex: 1,
                    height: 86,
                    borderRadius: 10,
                    background: '#E6E1CF',
                    display: 'flex',
                    alignItems: 'flex-end',
                    padding: 6,
                    boxSizing: 'border-box',
                    fontSize: 11,
                    color: '#4A5356',
                  }}
                >
                  Pre-trip photo
                </div>
                <div
                  style={{
                    flex: 2,
                    borderRadius: 10,
                    background: '#FAF7EC',
                    padding: 10,
                    fontSize: 13,
                    color: '#4A5356',
                  }}
                >
                  {v.sel.note}
                </div>
              </div>
              <div
                style={{
                  borderTop: '1px solid #ECE7D6',
                  paddingTop: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <h3 style={{ margin: '0', fontSize: 16, fontWeight: 700, color: '#123C43' }}>{v.clearTitle}</h3>
                {v.isField ? (
                  <div
                    style={{
                      background: '#F9DAD6',
                      color: '#9B1C12',
                      borderRadius: 12,
                      padding: '12px 14px',
                      fontSize: 14,
                      fontWeight: 600,
                    }}
                  >
                    Field users can't clear a Down truck or a tagged-out item. The server refuses it too, not just this
                    screen.
                  </div>
                ) : null}
                {v.isMaint ? (
                  <>
                    <label style={{ fontSize: 13, fontWeight: 600, color: '#5A6A6E' }}>
                      What was fixed
                      <textarea
                        onChange={v.setNote}
                        style={{
                          display: 'block',
                          width: '100%',
                          boxSizing: 'border-box',
                          marginTop: 4,
                          font: 'inherit',
                          fontSize: 14,
                          padding: 10,
                          border: '1.5px solid #CFC9B4',
                          borderRadius: 10,
                          minHeight: 64,
                        }}
                        defaultValue={'{{fixNote}}'}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={v.clear}
                      style={{
                        font: 'inherit',
                        fontSize: 15,
                        fontWeight: 700,
                        minHeight: 48,
                        borderRadius: 10,
                        border: 'none',
                        cursor: 'pointer',
                        background: v.clrBg,
                        color: v.clrFg,
                      }}
                    >
                      {v.clrLabel}
                    </button>
                  </>
                ) : null}
                {v.isMgr ? (
                  <>
                    <div style={{ fontSize: 14, lineHeight: 1.5 }}>
                      A manager can't clear a hold alone. Solo version for a safety repair: attach a signed invoice from
                      an outside shop and record a reason.
                    </div>
                    <label
                      style={{
                        display: 'flex',
                        gap: 10,
                        alignItems: 'center',
                        fontSize: 14,
                        background: '#FAF7EC',
                        borderRadius: 10,
                        padding: '10px 12px',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={v.inv}
                        onChange={v.toggleInv}
                        style={{ width: 22, height: 22, accentColor: '#123C43' }}
                      />
                      Signed invoice attached (Fan City Truck Repair, #44817)
                    </label>
                    <label style={{ fontSize: 13, fontWeight: 600, color: '#5A6A6E' }}>
                      Reason
                      <select
                        value={v.reason}
                        onChange={v.setReason}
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
                        <option value="">Choose a reason</option>
                        <option>No maintenance person on staff today</option>
                        <option>Outside shop did the repair</option>
                      </select>
                    </label>
                    <button
                      type="button"
                      onClick={v.clear}
                      style={{
                        font: 'inherit',
                        fontSize: 15,
                        fontWeight: 700,
                        minHeight: 48,
                        borderRadius: 10,
                        border: 'none',
                        cursor: 'pointer',
                        background: v.clrBg,
                        color: v.clrFg,
                      }}
                    >
                      {v.clrLabel}
                    </button>
                  </>
                ) : null}
                {v.cleared ? (
                  <>
                    <div
                      role="status"
                      style={{
                        background: '#DDEFE9',
                        color: '#0E5A47',
                        borderRadius: 12,
                        padding: '12px 14px',
                        fontSize: 14,
                        lineHeight: 1.5,
                      }}
                    >
                      <strong>Hold cleared. T1002 is Ready.</strong>
                      <br />
                      {`Saved to history: ${v.clearedBy}, 10:42 AM, "${v.clearedWhy}". The next driver confirms the brakes feel right on pre-trip. If not, the issue reopens and the truck goes Down again.`}
                    </div>
                    <button
                      type="button"
                      onClick={v.reset}
                      style={{
                        font: 'inherit',
                        fontSize: 14,
                        fontWeight: 600,
                        minHeight: 44,
                        borderRadius: 10,
                        border: '1.5px solid #123C43',
                        background: '#fff',
                        color: '#123C43',
                        cursor: 'pointer',
                      }}
                    >
                      Reset demo
                    </button>
                  </>
                ) : null}
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  }
}
