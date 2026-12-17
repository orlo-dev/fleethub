// Fleet Hub V1 · Field load out and strip-down
// Built from the Fleet Hub design canvas (artboard V1FieldKit.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import './V1FieldKit.css';

export default class V1FieldKitScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = this.fresh();
  }
  fresh() {
    return {
      tab: 'load',
      scans: {},
      spare: false,
      foam: false,
      loaded: false,
      taylor: true,
      sc: {},
      out: false,
      off: {},
      kit: {},
      st: {},
      bin: '',
    };
  }
  renderVals() {
    const S = this.state,
      set = (o) => this.setState(o);
    const tabs = [
      ['load', 'Load out'],
      ['spec', 'Specialty'],
      ['strip', 'Strip-down'],
    ].map(([id, label]) => ({
      label,
      on: S.tab === id ? 'true' : 'false',
      bg: S.tab === id ? '#D7E862' : '#1C4D55',
      fg: S.tab === id ? '#123C43' : '#D9E9E6',
      pick: () => set({ tab: id }),
    }));
    const L = [
      ['truck', 'Truck T1001', 'Scan the QR inside the driver door'],
      ['k1002', 'Hand Tools K1002', 'Picked from shelf A2'],
      ['k1101', 'Power Tools K1101', 'Shelf A3 · 4 batteries charged'],
      ['g1002', 'Gear Set G1002', 'Gear wall, right side'],
    ];
    const scanned = (k) => S.scans[k];
    const loads = L.map(([k, name, sub]) => {
      const blocked = k === 'k1002' && scanned(k) && !S.spare;
      const ok = scanned(k) && !blocked;
      return {
        name,
        sub,
        bd: blocked ? '#E3B3AD' : ok ? '#BFDCD2' : '#ECE7D6',
        btn: ok ? '✓ Loaded' : blocked ? 'Blocked' : 'Scan',
        btnBg: ok ? '#DDEFE9' : blocked ? '#F9DAD6' : '#123C43',
        btnFg: ok ? '#0E5A47' : blocked ? '#9B1C12' : '#FAF7EC',
        scan: () => set({ scans: { ...S.scans, [k]: true } }),
        msg: blocked
          ? "Incomplete: slot 4 (screwdriver set) is empty. An Incomplete kit can't be loaded."
          : k === 'k1002' && S.spare && scanned(k)
            ? 'Slot 4 filled from spare stock. Kit is Ready. Logged to K1002.'
            : false,
        msgBg: blocked ? '#F9DAD6' : '#DDEFE9',
        msgFg: blocked ? '#9B1C12' : '#0E5A47',
        hasFix: blocked,
        fixLabel: 'Use spare screwdriver set (shop shelf S1)',
        fix: () => set({ spare: true }),
      };
    });
    const allLoaded = L.every(([k]) => scanned(k)) && S.spare && S.foam;
    const SC = [
      ['acc', 'Required accessories: 2 straps, charger cable'],
      ['ppe', 'PPE: gloves, boots'],
      ['chk', 'Treads, brake and battery checked'],
      ['ph', 'Before-use photo taken'],
    ];
    const specChecks = SC.map(([k, label]) => ({
      label,
      on: !!S.sc[k],
      toggle: () => set({ sc: { ...S.sc, [k]: !S.sc[k] } }),
    }));
    const allSc = SC.every(([k]) => S.sc[k]);
    let specMsg: string | false = false,
      specBg = '#F9DAD6',
      specFg = '#9B1C12';
    if (!S.taylor)
      specMsg = 'No cleared person on this crew. Checkout is blocked. Ask Danny to reassign or skip the stair climber.';
    else if (S.out) {
      specMsg = 'Checked out to Taylor Reed at 7:22. Return check and photo tonight, then charge and lock it up.';
      specBg = '#DDEFE9';
      specFg = '#0E5A47';
    } else if (!S.sc.acc) specMsg = 'Missing required accessories block checkout.';
    const canCo = S.taylor && allSc && !S.out;
    const ST: any[][] = [
      ['truck', 'Truck T1001', 0],
      ['k1002', 'Hand Tools K1002', 1],
      ['k1101', 'Power Tools K1101', 1],
      ['g1002', 'Gear Set G1002 · count straps, blankets, dollies', 0],
      ['s1001', 'Stair climber S1001 · return check and photo', 0],
    ];
    const strips = ST.slice(1).map(([k, name, isKit]) => {
      const off = S.off[k],
        ks = S.kit[k];
      return {
        name,
        isKit: !!isKit,
        bd: off ? '#BFDCD2' : '#ECE7D6',
        sub: off
          ? ks === 'empty'
            ? 'Off truck · "Hand Kit ' + name.split(' ').pop() + ', slot 4 empty" logged to kit'
            : 'Off truck'
          : 'Still on truck',
        subFg: off ? (ks === 'empty' ? '#7A4B00' : '#0E5A47') : '#9B1C12',
        btn: off ? '✓ Off' : 'Scan off',
        btnBg: off ? '#DDEFE9' : '#123C43',
        btnFg: off ? '#0E5A47' : '#FAF7EC',
        off: () => set({ off: { ...S.off, [k]: true } }),
        fullBg: ks === 'full' ? '#0E5A47' : '#fff',
        fullFg: ks === 'full' ? '#fff' : '#0E5A47',
        emptyBg: ks === 'empty' ? '#7A4B00' : '#fff',
        emptyFg: ks === 'empty' ? '#fff' : '#7A4B00',
        full: () => set({ kit: { ...S.kit, [k]: 'full' }, off: { ...S.off, [k]: true } }),
        empty: () => set({ kit: { ...S.kit, [k]: 'empty' }, off: { ...S.off, [k]: true } }),
      };
    });
    const STEPS = [
      ['bat', '4 batteries on chargers'],
      ['tag', 'Broken items tagged with photo, on repair shelf (none today)'],
      ['p1', 'Photo: empty truck bed'],
      ['p2', 'Photo: full gear wall'],
    ];
    const stepsList = STEPS.map(([k, label]) => ({
      label,
      on: !!S.st[k],
      toggle: () => set({ st: { ...S.st, [k]: !S.st[k] } }),
    }));
    const left = ST.slice(1)
      .filter(([k]) => !S.off[k])
      .map((x) => x[1].split(' · ')[0]);
    const stepsLeft = STEPS.filter(([k]) => !S.st[k]).length;
    const clear = !left.length && !stepsLeft;
    const anyEmpty = Object.values(S.kit).includes('empty');
    return {
      tabs,
      isLoad: S.tab === 'load',
      isSpec: S.tab === 'spec',
      isStrip: S.tab === 'strip',
      loads,
      foam: S.foam,
      toggleFoam: () => set({ foam: !S.foam }),
      loadLabel: S.loaded ? '✓ Load out done 7:20' : allLoaded ? 'Finish load out' : 'Scan everything to finish',
      loadBg: allLoaded ? '#D7E862' : '#E6E1CF',
      finishLoad: () => {
        if (allLoaded) set({ loaded: true });
      },
      taylor: S.taylor,
      toggleTaylor: () => set({ taylor: !S.taylor }),
      specChecks,
      specMsg,
      specBg,
      specFg,
      coLabel: S.out ? '✓ Checked out' : canCo ? 'Check out S1001' : "Can't check out yet",
      coBg: canCo ? '#D7E862' : '#E6E1CF',
      coFg: '#123C43',
      checkout: () => {
        if (canCo) set({ out: true });
      },
      strips,
      stepsList,
      binFull: () => set({ bin: 'full' }),
      binLow: () => set({ bin: 'low' }),
      binFullBg: S.bin === 'full' ? '#0E5A47' : '#fff',
      binFullFg: S.bin === 'full' ? '#fff' : '#0E5A47',
      binLowBg: S.bin === 'low' ? '#7A4B00' : '#fff',
      binLowFg: S.bin === 'low' ? '#fff' : '#7A4B00',
      stripBg: clear ? '#DDEFE9' : '#FCEFC7',
      stripFg: clear ? '#0E5A47' : '#7A4B00',
      stripHead: clear
        ? '✓ Truck clear'
        : left.length
          ? left.length + ' still on the truck'
          : stepsLeft + ' steps left',
      stripText: clear
        ? 'Post-trip can finish.' +
          (anyEmpty ? ' Kit slot gap sent to Jordan.' : '') +
          (S.bin === 'low' ? ' Bags marked low, refill from shop stock.' : '')
        : left.length
          ? 'Still on truck: ' +
            left.join(', ') +
            ". Post-trip can't finish until it's off, unless a manager records an exception. Consumables never block."
          : 'Finish the steps above. Consumables never block strip-down.',
      reset: () => this.setState(this.fresh()),
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-v1-field-kit"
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
        <div
          style={{
            flex: 'none',
            padding: '7px 16px',
            fontSize: 12,
            fontWeight: 700,
            background: '#263238',
            color: '#FAF7EC',
          }}
        >
          ○ No signal · scans save on this phone and sync later
        </div>
        <div className="hd">
          <Link
            to="/v1/field"
            className="back"
            style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}
          >
            ‹ Home
          </Link>
          <h1 className="h1">T1001 · Crew A</h1>
          <div role="tablist" aria-label="Task" style={{ display: 'flex', gap: 6, marginTop: 12 }}>
            {v.tabs.map((t: any, $index: number) => (
              <button
                key={$index}
                type="button"
                role="tab"
                aria-selected={t.on}
                onClick={t.pick}
                style={{
                  flex: 1,
                  font: 'inherit',
                  fontSize: 13,
                  fontWeight: 700,
                  minHeight: 40,
                  borderRadius: 10,
                  border: 'none',
                  cursor: 'pointer',
                  background: t.bg,
                  color: t.fg,
                }}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        {v.isLoad ? (
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ fontSize: 14, color: '#4A5356' }}>
              Morning load out. Scan the truck, then each kit and the gear set. About four scans.
            </div>
            {v.loads.map((l: any, $index: number) => (
              <div
                key={$index}
                style={{
                  background: '#fff',
                  border: `1.5px solid ${l.bd}`,
                  borderRadius: 14,
                  padding: 12,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ flex: 1, minWidth: '0' }}>
                    <div style={{ fontWeight: 700, color: '#123C43' }}>{l.name}</div>
                    <div style={{ fontSize: 12, color: '#5A6A6E' }}>{l.sub}</div>
                  </div>
                  <button
                    type="button"
                    className="seg"
                    onClick={l.scan}
                    style={{ border: 'none', background: l.btnBg, color: l.btnFg }}
                  >
                    {l.btn}
                  </button>
                </div>
                {l.msg ? (
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      borderRadius: 10,
                      padding: '8px 10px',
                      background: l.msgBg,
                      color: l.msgFg,
                    }}
                  >
                    {l.msg}
                  </div>
                ) : null}
                {l.hasFix ? (
                  <button
                    type="button"
                    onClick={l.fix}
                    style={{
                      font: 'inherit',
                      fontSize: 14,
                      fontWeight: 700,
                      minHeight: 44,
                      borderRadius: 10,
                      border: '1.5px solid #123C43',
                      background: '#fff',
                      color: '#123C43',
                      cursor: 'pointer',
                    }}
                  >
                    {l.fixLabel}
                  </button>
                ) : null}
              </div>
            ))}
            <label
              style={{
                display: 'flex',
                gap: 10,
                alignItems: 'center',
                background: '#fff',
                borderRadius: 14,
                padding: 12,
                border: '1px solid #ECE7D6',
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              <input
                type="checkbox"
                checked={v.foam}
                onChange={v.toggleFoam}
                style={{ width: 22, height: 22, accentColor: '#123C43' }}
              />
              I glanced at the foam. No empty slots.
            </label>
            <div style={{ flex: 1 }}></div>
            <button
              type="button"
              className="btn"
              onClick={v.finishLoad}
              style={{ background: v.loadBg, color: '#123C43', border: 'none' }}
            >
              {v.loadLabel}
            </button>
          </div>
        ) : null}
        {v.isSpec ? (
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 14, padding: 14 }}>
              <div style={{ fontWeight: 700, color: '#123C43', fontSize: 17 }}>S1001 · Powered stair climber</div>
              <div style={{ fontSize: 13, color: '#5A6A6E' }}>
                Reserved for T1001 today · capacity 375 lb · locked cage B
              </div>
            </div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#5A6A6E',
                textTransform: 'uppercase',
                letterSpacing: '.05em',
              }}
            >
              Who's on the crew today
            </div>
            <label
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#fff',
                borderRadius: 12,
                padding: '10px 12px',
                fontSize: 14,
              }}
            >
              <span>Chris Bell</span>
              <span style={{ color: '#9B1C12', fontWeight: 600 }}>Not cleared</span>
            </label>
            <label
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 10,
                background: '#fff',
                borderRadius: 12,
                padding: '10px 12px',
                fontSize: 14,
              }}
            >
              <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <input
                  type="checkbox"
                  checked={v.taylor}
                  onChange={v.toggleTaylor}
                  style={{ width: 22, height: 22, accentColor: '#123C43' }}
                />
                Taylor Reed is with me
              </span>
              <span style={{ color: '#0E5A47', fontWeight: 600 }}>Cleared to Mar 2027</span>
            </label>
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
              Before-use check
            </div>
            {v.specChecks.map((c: any, $index: number) => (
              <label
                key={$index}
                style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                  background: '#fff',
                  borderRadius: 12,
                  padding: '10px 12px',
                  fontSize: 14,
                  minHeight: 28,
                }}
              >
                <input
                  type="checkbox"
                  checked={c.on}
                  onChange={c.toggle}
                  style={{ width: 22, height: 22, accentColor: '#123C43' }}
                />
                {c.label}
              </label>
            ))}
            {v.specMsg ? (
              <div
                role="alert"
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  borderRadius: 12,
                  padding: '10px 12px',
                  background: v.specBg,
                  color: v.specFg,
                }}
              >
                {v.specMsg}
              </div>
            ) : null}
            <div style={{ flex: 1 }}></div>
            <button
              type="button"
              className="btn"
              onClick={v.checkout}
              style={{ background: v.coBg, color: v.coFg, border: 'none' }}
            >
              {v.coLabel}
            </button>
          </div>
        ) : null}
        {v.isStrip ? (
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: '14px 16px',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ fontSize: 14, color: '#4A5356' }}>
              Nightly strip-down, part of post-trip. Everything comes off. Consumables can stay.
            </div>
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: '#5A6A6E',
                textTransform: 'uppercase',
                letterSpacing: '.05em',
              }}
            >
              1 to 2 · Went out on T1001 today
            </div>
            {v.strips.map((s: any, $index: number) => (
              <div
                key={$index}
                style={{
                  background: '#fff',
                  border: `1.5px solid ${s.bd}`,
                  borderRadius: 14,
                  padding: '10px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ flex: 1, minWidth: '0' }}>
                    <div style={{ fontWeight: 700, color: '#123C43' }}>{s.name}</div>
                    <div style={{ fontSize: 12, color: s.subFg }}>{s.sub}</div>
                  </div>
                  <button
                    type="button"
                    className="seg"
                    onClick={s.off}
                    style={{ border: 'none', background: s.btnBg, color: s.btnFg }}
                  >
                    {s.btn}
                  </button>
                </div>
                {s.isKit ? (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="seg"
                      onClick={s.full}
                      style={{ flex: 1, border: '1.5px solid #0E5A47', background: s.fullBg, color: s.fullFg }}
                    >
                      All slots full
                    </button>
                    <button
                      type="button"
                      className="seg"
                      onClick={s.empty}
                      style={{ flex: 1, border: '1.5px solid #7A4B00', background: s.emptyBg, color: s.emptyFg }}
                    >
                      Slot 4 empty
                    </button>
                  </div>
                ) : null}
              </div>
            ))}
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
              3 to 7 · Wall, chargers, tags, bin, photos
            </div>
            {v.stepsList.map((c: any, $index: number) => (
              <label
                key={$index}
                style={{
                  display: 'flex',
                  gap: 10,
                  alignItems: 'center',
                  background: '#fff',
                  borderRadius: 12,
                  padding: '10px 12px',
                  fontSize: 14,
                  minHeight: 28,
                }}
              >
                <input
                  type="checkbox"
                  checked={c.on}
                  onChange={c.toggle}
                  style={{ width: 22, height: 22, accentColor: '#123C43' }}
                />
                {c.label}
              </label>
            ))}
            <div
              style={{
                background: '#fff',
                borderRadius: 12,
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 14,
              }}
            >
              <span style={{ flex: 1 }}>Consumable bin</span>
              <button
                type="button"
                className="seg"
                onClick={v.binFull}
                style={{ border: '1.5px solid #0E5A47', background: v.binFullBg, color: v.binFullFg }}
              >
                Full
              </button>
              <button
                type="button"
                className="seg"
                onClick={v.binLow}
                style={{ border: '1.5px solid #7A4B00', background: v.binLowBg, color: v.binLowFg }}
              >
                Bags low
              </button>
            </div>
            <div
              role="status"
              style={{
                borderRadius: 14,
                padding: '12px 14px',
                fontSize: 14,
                lineHeight: 1.5,
                background: v.stripBg,
                color: v.stripFg,
              }}
            >
              <strong>{v.stripHead}</strong>
              <br />
              {v.stripText}
            </div>
            <button
              type="button"
              className="btn"
              onClick={v.reset}
              style={{ background: 'transparent', color: '#123C43', border: '1.5px solid #123C43' }}
            >
              Reset demo
            </button>
          </div>
        ) : null}
      </div>
    );
  }
}
