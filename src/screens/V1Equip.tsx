// Fleet Hub V1 · Equipment and kits
// Built from the Fleet Hub design canvas (artboard V1Equip.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './V1Equip.css';

export default class V1EquipScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = { tab: 'kits', kit: 'K1002', fill: false };
  }
  renderVals() {
    const S = this.state,
      set = (o) => this.setState(o);
    const tabs = [
      ['kits', 'Kits'],
      ['tpl', 'Templates'],
      ['gear', 'Gear sets'],
      ['spec', 'Specialty'],
      ['cons', 'Consumables'],
    ].map(([id, label]) => ({
      label,
      on: S.tab === id ? 'true' : 'false',
      bg: S.tab === id ? '#fff' : 'transparent',
      fg: S.tab === id ? '#123C43' : '#4A5356',
      pick: () => set({ tab: id }),
    }));
    const ST = {
      Ready: ['#DDEFE9', '#0E5A47'],
      Incomplete: ['#FCEFC7', '#7A4B00'],
      Out: ['#DCE9E6', '#123C43'],
      'Not returned': ['#F9DAD6', '#9B1C12'],
    };
    const K = [
      ['K1001', 'Hand Tools v1', 'Ready', 'Shelf A1'],
      ['K1002', 'Hand Tools v1', S.fill ? 'Ready' : 'Incomplete', 'Shelf A2'],
      ['K1101', 'Power Tools v1', 'Ready', 'Shelf A3'],
      ['K1102', 'Power Tools v1', 'Ready', 'Shelf A4 · uses spare E1004'],
      ['K1201', 'Demo v1', 'Ready', 'Long rack 1 · on request'],
      ['K1202', 'Demo v1', 'Ready', 'Long rack 2 · on request'],
      ['G1001', 'Gear Set v1', 'Ready', 'Gear wall left'],
      ['G1002', 'Gear Set v1', 'Ready', 'Gear wall right'],
    ];
    const kits = K.map(([id, tpl, status, loc]) => ({
      id,
      tpl,
      status,
      loc,
      bg: ST[status][0],
      fg: ST[status][1],
      rowBg: S.kit === id ? '#F6F3E4' : 'transparent',
      pick: () => set({ kit: id }),
    }));
    const HAND: any[][] = [
      ['Screwdriver set', 1, 'R'],
      ['Adjustable wrench', 2, 'R'],
      ['Socket and ratchet set', 1, 'R'],
      ['Hex key set', 1, 'R'],
      ['Slip-joint pliers', 1, 'R'],
      ['Locking pliers', 1, 'R'],
      ['Cutting pliers', 1, 'R'],
      ['Claw hammer', 1, 'R'],
      ['Utility knife', 2, 'R'],
      ['Tape measure 25 ft', 1, 'R'],
      ['Flat pry bar', 1, 'R'],
      ['Flashlight', 2, 'R'],
      ['Voltage tester', 1, 'R'],
      ['Furniture sliders', 1, 'N'],
    ];
    const POWER: any[][] = [
      ['Impact driver', 1, 'R', 'E1001'],
      ['Drill', 1, 'N', 'E1002'],
      ['Reciprocating saw', 1, 'R', 'E1005'],
      ['Batteries', 4, 'R', 'E1101–E1104'],
      ['Bit set', 1, 'R'],
      ['Wood blades', 5, 'R'],
      ['Metal blades', 5, 'R'],
    ];
    const DEMO = [
      ['Sledgehammer', 1, 'R'],
      ['Small sledge', 1, 'R'],
      ['Wrecking bar 36 in', 1, 'R'],
      ["Cat's paw", 1, 'R'],
      ['Bolt cutters', 1, 'R'],
      ['Tin snips', 1, 'N'],
      ['Hard hat', 2, 'R'],
      ['Face shield', 2, 'R'],
    ];
    const GEAR = [
      ['Hand truck', 1, 'R'],
      ['Appliance dolly', 1, 'R'],
      ['Four-wheel dolly', 2, 'R'],
      ['Ratchet straps', 6, 'R'],
      ['Lifting straps', 1, 'R'],
      ['Moving blankets', 12, 'R'],
      ['Floor runners', 2, 'R'],
      ['Shovel', 1, 'R'],
      ['Broom', 1, 'R'],
      ['Rake', 1, 'R'],
    ];
    const src = S.kit.startsWith('K10')
      ? HAND
      : S.kit.startsWith('K11')
        ? POWER
        : S.kit.startsWith('K12')
          ? DEMO
          : GEAR;
    const slots = src.map(([name, q, need, id], i) => {
      const empty = S.kit === 'K1002' && i === 0 && !S.fill;
      const spare = S.kit === 'K1102' && i === 0;
      return {
        n: i + 1,
        name,
        info: empty
          ? 'EMPTY · Required'
          : spare
            ? 'Spare E1004 (E1003 tagged out)'
            : 'x' + q + (id ? ' · ' + id : '') + (need === 'N' ? ' · nice to have' : ''),
        bg: empty ? 'transparent' : '#DDEFE9',
        bd: empty ? '#F2C14E' : '#8FBDB5',
        bs: empty ? 'dashed' : 'solid',
        fg: empty ? '#F2C14E' : '#123C43',
      };
    });
    const k = K.find((x) => x[0] === S.kit)!;
    const tpls: any[] = [
      {
        name: 'Hand Tools',
        ver: 'v1 · 14 slots',
        note: 'All by slot',
        rows: HAND.slice(0, 6)
          .map((r) => [r[0], 'x' + r[1], 'Slot', r[2]])
          .concat([['+ 8 more', '', '', '']]),
      },
      {
        name: 'Power Tools',
        ver: 'v1 · 7 slots',
        note: 'Charger stays at the shop',
        rows: POWER.map((r) => [r[0], 'x' + r[1], r[3] ? 'Own ID' : r[1] > 1 ? 'Count' : 'Slot', r[2]]),
      },
      {
        name: 'Demo',
        ver: 'v1 · 8 slots',
        note: 'Long case · goes out on request',
        rows: DEMO.slice(0, 6)
          .map((r) => [r[0], 'x' + r[1], 'Slot', r[2]])
          .concat([['+ 2 more', '', '', '']]),
      },
    ];
    const gear = GEAR.map((g, i) => [
      g[0],
      i < 3 ? 'Own ID' : 'Count',
      i < 3 ? 'E2' + (i * 2 + 1).toString().padStart(3, '0') : g[1] + ' of ' + g[1],
      i < 3 ? 'E2' + (i * 2 + 2).toString().padStart(3, '0') : g[1] + ' of ' + g[1],
      g[2] === 'R' ? 'Required' : 'Nice',
    ]);
    const specs = [
      {
        id: 'S1001',
        name: 'Powered stair climber',
        status: 'Reserved today',
        bg: '#DCE9E6',
        fg: '#123C43',
        own: 'Owned · $4,200',
        cap: '375 lb',
        cleared: 'Taylor Reed (to Mar 2027), Jordan Okafor (to Jan 2027)',
        acc: '2 straps, charger cable · gloves, boots',
        meter: '41 uses · PM every 50 uses',
        store: 'Locked cage B · quick guide QR',
        res: 'Thu Dec 17 · T1001 · Crew A',
      },
      {
        id: 'S1002',
        name: 'Pallet jack, 5,500 lb',
        status: 'Ready',
        bg: '#DDEFE9',
        fg: '#0E5A47',
        own: 'Rented · return Jan 15',
        cap: '5,500 lb',
        cleared: 'Jordan Okafor (to Jun 2027), Danny Hill (to Jun 2027)',
        acc: 'None · gloves, boots',
        meter: '6 uses',
        store: 'Shop bay 2',
        res: 'None',
      },
    ];
    const C = [
      ['Contractor bags', '1 roll', 'Full', 'Low'],
      ['Disposable gloves', '1 box', 'Full', 'Full'],
      ['N95 masks', '10', 'Full', 'Full'],
      ['Shoe covers', '10 pairs', 'Full', 'Full'],
      ['Stretch wrap', '2 rolls', 'Full', 'Full'],
      ['Tape', '2 rolls', 'Full', 'Full'],
      ['Cleaner', '1', 'Full', 'Full'],
      ['Paper towels', '1', 'Full', 'Full'],
    ];
    const cons = C.map((c) => ({
      0: c[0],
      1: c[1],
      2: c[2],
      3: c[3],
      f1: c[2] === 'Low' ? '#7A4B00' : '#0E5A47',
      f2: c[3] === 'Low' ? '#7A4B00' : '#0E5A47',
    }));
    const O = (r) => ({ a: r[0], b: r[1], c: r[2], d: r[3], e: r[4] });
    tpls.forEach((t) => {
      t.rows = t.rows.map(O);
    });
    return {
      tabs,
      isKits: S.tab === 'kits',
      isTpl: S.tab === 'tpl',
      isGear: S.tab === 'gear',
      isSpec: S.tab === 'spec',
      isCons: S.tab === 'cons',
      kits,
      slots,
      kitTitle: k[0] + ' · ' + k[1] + ' · ' + k[2],
      kitSub: k[3] + ' · Condition and location are tracked separately',
      tpls,
      gear: gear.map(O),
      specs,
      cons: cons.map((c) => ({ ...O([c[0], c[1], c[2], c[3]]), f1: c.f1, f2: c.f2 })),
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-v1-equip"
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
          <Link
            to="/v1/equipment"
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
            gap: 20,
          }}
        >
          <header>
            <div
              style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: '#5A6A6E', fontWeight: 500 }}
            >
              Equipment and kits{' '}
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
              7 of 8 kits and sets Ready. 1 Incomplete.
            </h1>
            <p style={{ margin: '6px 0 0', fontSize: 14, color: '#4A5356' }}>
              Everything comes off the truck every night. Consumables stay. If you use it up, it stays. If you use it
              again, it comes off.
            </p>
          </header>
          <div
            role="tablist"
            aria-label="Equipment view"
            style={{
              display: 'flex',
              gap: 6,
              background: '#F2EED9',
              borderRadius: 12,
              padding: 4,
              alignSelf: 'flex-start',
            }}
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
                  fontSize: 14,
                  fontWeight: 600,
                  padding: '9px 16px',
                  borderRadius: 9,
                  border: 'none',
                  cursor: 'pointer',
                  background: t.bg,
                  color: t.fg,
                  minHeight: 40,
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
          {v.isKits ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 22, alignItems: 'flex-start' }}>
              <section
                aria-label="Kits"
                style={{
                  flex: '1 1 420px',
                  minWidth: '0',
                  background: '#fff',
                  borderRadius: 16,
                  border: '1px solid #ECE7D6',
                  padding: '8px 16px',
                }}
              >
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr>
                      <th>Kit</th>
                      <th>Template</th>
                      <th>Status</th>
                      <th>Location</th>
                    </tr>
                  </thead>
                  <tbody>
                    {v.kits.map((k: any, $index: number) => (
                      <tr key={$index} onClick={k.pick} style={{ cursor: 'pointer', background: k.rowBg }}>
                        <td style={{ fontWeight: 700, color: '#123C43' }}>{k.id}</td>
                        <td>{k.tpl}</td>
                        <td>
                          <span
                            style={{
                              fontSize: 13,
                              fontWeight: 700,
                              padding: '4px 9px',
                              borderRadius: 999,
                              background: k.bg,
                              color: k.fg,
                            }}
                          >
                            {k.status}
                          </span>
                        </td>
                        <td style={{ color: '#4A5356' }}>{k.loc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
              <section
                aria-labelledby="slot-h"
                style={{
                  flex: '1 1 480px',
                  minWidth: '0',
                  background: '#fff',
                  borderRadius: 16,
                  border: '1px solid #ECE7D6',
                  padding: 20,
                }}
              >
                <h2
                  id="slot-h"
                  style={{
                    margin: '0',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 20,
                    fontWeight: 600,
                    color: '#123C43',
                  }}
                >
                  {v.kitTitle}
                </h2>
                <div style={{ fontSize: 13, color: '#5A6A6E', margin: '2px 0 14px' }}>{v.kitSub}</div>
                <div
                  style={{
                    background: '#263238',
                    borderRadius: 14,
                    padding: 14,
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(118px, 1fr))',
                    gap: 10,
                  }}
                >
                  {v.slots.map((s: any, $index: number) => (
                    <div
                      key={$index}
                      style={{
                        borderRadius: 10,
                        padding: 10,
                        minHeight: 58,
                        background: s.bg,
                        border: `2px ${s.bs} ${s.bd}`,
                        color: s.fg,
                        fontSize: 12,
                      }}
                    >
                      <div style={{ fontWeight: 700 }}>{`${s.n}. ${s.name}`}</div>
                      <div>{s.info}</div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 12, color: '#5A6A6E', marginTop: 10 }}>
                  Foam slot view. Empty Required slots make the kit Incomplete. Hand tools are tracked by slot, not as
                  separate records. Items with a battery, motor, serial number, cost of $100 or more, or injury risk get
                  their own ID.
                </div>
              </section>
            </div>
          ) : null}
          {v.isTpl ? (
            <section
              style={{
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: 20,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 10,
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <h2
                  style={{
                    margin: '0',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 20,
                    fontWeight: 600,
                    color: '#123C43',
                  }}
                >
                  Kit templates
                </h2>
                <span style={{ fontSize: 13, color: '#5A6A6E' }}>
                  Managers edit templates. Each change saves as a new version. Custom kits come in Version 2.
                </span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
                {v.tpls.map((t: any, $index: number) => (
                  <div key={$index} style={{ border: '1px solid #ECE7D6', borderRadius: 14, padding: '14px 16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <strong style={{ color: '#123C43', fontSize: 16 }}>{t.name}</strong>
                      <span style={{ fontSize: 12, color: '#5A6A6E' }}>{t.ver}</span>
                    </div>
                    <div style={{ fontSize: 12, color: '#5A6A6E', marginBottom: 8 }}>{t.note}</div>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                      <tbody>
                        {t.rows.map((r: any, $index: number) => (
                          <tr key={$index}>
                            <td style={{ padding: '6px 4px', fontSize: 13 }}>{r.a}</td>
                            <td style={{ padding: '6px 4px', fontSize: 13, textAlign: 'right' }}>{r.b}</td>
                            <td style={{ padding: '6px 4px', fontSize: 12, color: '#5A6A6E' }}>{r.c}</td>
                            <td style={{ padding: '6px 4px', fontSize: 12, fontWeight: 700, color: '#123C43' }}>
                              {r.d}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
          {v.isGear ? (
            <section style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: '8px 16px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Tracking</th>
                    <th>G1001</th>
                    <th>G1002</th>
                    <th>Need</th>
                  </tr>
                </thead>
                <tbody>
                  {v.gear.map((g: any, $index: number) => (
                    <tr key={$index}>
                      <td style={{ fontWeight: 600 }}>{g.a}</td>
                      <td style={{ color: '#4A5356' }}>{g.b}</td>
                      <td>{g.c}</td>
                      <td>{g.d}</td>
                      <td>{g.e}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize: 13, color: '#5A6A6E', margin: '10px 4px' }}>
                Both gear sets live on the outlined wall and rack. Both Ready, on shelf. Counts are checked off at
                strip-down.
              </p>
            </section>
          ) : null}
          {v.isSpec ? (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: 18 }}>
                {v.specs.map((s: any, $index: number) => (
                  <section
                    key={$index}
                    style={{
                      background: '#fff',
                      borderRadius: 16,
                      border: '1px solid #ECE7D6',
                      padding: '18px 20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                      <div>
                        <div style={{ fontSize: 13, color: '#5A6A6E' }}>{`${s.id} · Specialty`}</div>
                        <h2
                          style={{
                            margin: '2px 0 0',
                            fontFamily: "'Space Grotesk', sans-serif",
                            fontSize: 20,
                            fontWeight: 600,
                            color: '#123C43',
                          }}
                        >
                          {s.name}
                        </h2>
                      </div>
                      <span
                        style={{
                          alignSelf: 'flex-start',
                          fontSize: 13,
                          fontWeight: 700,
                          padding: '4px 10px',
                          borderRadius: 999,
                          background: s.bg,
                          color: s.fg,
                        }}
                      >
                        {s.status}
                      </span>
                    </div>
                    <dl
                      style={{
                        margin: '0',
                        display: 'grid',
                        gridTemplateColumns: '150px 1fr',
                        gap: '6px 12px',
                        fontSize: 14,
                      }}
                    >
                      <dt style={{ color: '#5A6A6E' }}>Owned or rented</dt>
                      <dd style={{ margin: '0' }}>{s.own}</dd>
                      <dt style={{ color: '#5A6A6E' }}>Capacity</dt>
                      <dd style={{ margin: '0' }}>{s.cap}</dd>
                      <dt style={{ color: '#5A6A6E' }}>Cleared users</dt>
                      <dd style={{ margin: '0' }}>{s.cleared}</dd>
                      <dt style={{ color: '#5A6A6E' }}>Accessories and PPE</dt>
                      <dd style={{ margin: '0' }}>{s.acc}</dd>
                      <dt style={{ color: '#5A6A6E' }}>Use meter</dt>
                      <dd style={{ margin: '0' }}>{s.meter}</dd>
                      <dt style={{ color: '#5A6A6E' }}>Storage</dt>
                      <dd style={{ margin: '0' }}>{s.store}</dd>
                      <dt style={{ color: '#5A6A6E' }}>Reservations</dt>
                      <dd style={{ margin: '0' }}>{s.res}</dd>
                    </dl>
                  </section>
                ))}
              </div>
              <p style={{ fontSize: 13, color: '#5A6A6E', margin: '0' }}>
                Flow: reserve by date and truck, confirm a cleared user, check and photo, load, use, return check and
                photo, clean and charge, locked storage. No cleared person on the crew means no checkout.
              </p>
            </>
          ) : null}
          {v.isCons ? (
            <section style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: '8px 16px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    <th>Bin item</th>
                    <th>Fill line</th>
                    <th>T1001 bin</th>
                    <th>T1002 bin</th>
                  </tr>
                </thead>
                <tbody>
                  {v.cons.map((c: any, $index: number) => (
                    <tr key={$index}>
                      <td style={{ fontWeight: 600 }}>{c.a}</td>
                      <td>{c.b}</td>
                      <td style={{ color: c.f1 }}>{c.c}</td>
                      <td style={{ color: c.f2 }}>{c.d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize: 13, color: '#5A6A6E', margin: '10px 4px' }}>
                Consumables stay on the truck in one labeled bin. Marked Full or Low at strip-down. They never block
                strip-down. Shop stock counts come in Version 2.
              </p>
            </section>
          ) : null}
        </main>
      </div>
    );
  }
}
