// Fleet Hub V1 · Field pre-trip
// Built from the Fleet Hub design canvas (artboard V1Field.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloMark from '../assets/orlo-mark.png';
import './V1Field.css';

export default class V1FieldScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = this.fresh();
  }
  fresh() {
    return {
      step: 'home',
      online: false,
      wrong: false,
      photo: 0,
      miles: '',
      milesOk: false,
      confirmJump: false,
      res: {},
      known: '',
      split: false,
      failing: null,
      closeup: false,
      ptype: '',
    };
  }
  renderVals() {
    const S = this.state;
    const ITEMS = [
      ['brakes', 'Brakes', 'Pedal firm, parking brake holds', 'Down'],
      ['steer', 'Steering', 'No play, no pull', 'Down'],
      ['tires', 'Tires', 'Tread, bulges, pressure look', 'Down'],
      ['lights', 'Lights', 'Head, brake, turn, hazards', 'Down'],
      ['fluids', 'Fluids', 'Oil, coolant, washer in range', 'Limited'],
      ['leaks', 'Leaks under truck', 'No fresh drips', 'Down'],
      ['bed', 'Dump bed', 'Raises, lowers, locks', 'Down'],
      ['tarp', 'Tarp', 'Rolls out and back', 'Limited'],
      ['gear', 'Mounted safety gear', 'Extinguisher, triangles, first aid, spill kit', 'Limited'],
    ];
    const PH = [
      ['Front', 'Stand back far enough to get both headlights.'],
      ['Driver side', 'Whole side, wheels to roof.'],
      ['Rear', 'Tail lights and plate in frame.'],
      ['Passenger side', 'Whole side, wheels to roof.'],
      ['Bed and tarp', 'From the rear, bed empty.'],
      ['Dash', 'Odometer and warning lights readable.'],
    ];
    const set = (o) => this.setState(o);
    const done = ITEMS.filter((i) => S.res[i[0]]).length;
    const fails = ITEMS.filter((i) => S.res[i[0]] === 'fail');
    const status = fails.some((f) => f[3] === 'Down')
      ? 'Down'
      : fails.length || S.known === 'worse'
        ? 'Limited'
        : 'Ready';
    const items = ITEMS.map(([k, label, sub], i) => {
      const r = S.res[k];
      return {
        label,
        sub: S.split ? (i < 5 ? 'Chris · ' : 'Taylor · ') + sub : sub,
        isPass: r === 'pass' ? 'true' : 'false',
        isFail: r === 'fail' ? 'true' : 'false',
        pBg: r === 'pass' ? '#0E5A47' : '#fff',
        pFg: r === 'pass' ? '#fff' : '#0E5A47',
        fBg: r === 'fail' ? '#9B1C12' : '#fff',
        fFg: r === 'fail' ? '#fff' : '#9B1C12',
        border: r === 'fail' ? '#E3B3AD' : r === 'pass' ? '#BFDCD2' : '#ECE7D6',
        pass: () => set({ res: { ...S.res, [k]: 'pass' } }),
        fail: () => set({ step: 'fail', failing: k, closeup: false, ptype: '' }),
      };
    });
    const m = Number(S.miles);
    let milesMsg = '',
      mBg = '#FCEFC7',
      mFg = '#7A4B00',
      milesOk = false,
      milesBtn = 'Next';
    if (S.miles !== '') {
      if (m < 61204) {
        milesMsg = "That's lower than the last reading (61,204). Check the dash and try again.";
        mBg = '#F9DAD6';
        mFg = '#9B1C12';
      } else if (m - 61204 > 400 && !S.confirmJump) {
        milesMsg = "That's " + (m - 61204).toLocaleString() + ' miles since yesterday. Is that right?';
        milesBtn = 'Yes, that is right';
        milesOk = true;
      } else milesOk = true;
    }
    const f = ITEMS.find((i) => i[0] === S.failing) || ITEMS[0];
    const canSaveFail = S.closeup && S.ptype;
    const RES = {
      Ready: ['#EAF5F1', '#0E5A47', '✓', 'Nothing failed. You are good to load out.'],
      Limited: ['#FDF5DE', '#7A4B00', '!', 'Usable with a restriction. Jordan and Danny can see the issue now.'],
      Down: [
        '#FBE7E4',
        '#9B1C12',
        '✕',
        "A safety item failed, so the truck is Down. Don't drive it. Danny has been alerted and Jordan owns the fix.",
      ],
    };
    const R = RES[status];
    const mark = S.step === 'result' ? 'Done' : S.step === 'home' && !S.photo && !done ? 'Not started' : 'In progress';
    return {
      isHome: S.step === 'home',
      isScan: S.step === 'scan',
      isPhoto: S.step === 'photo',
      isMiles: S.step === 'miles',
      isItems: S.step === 'items',
      isFail: S.step === 'fail',
      isResult: S.step === 'result',
      netText: S.online
        ? '● Online · synced 6:55 AM (tap to go offline)'
        : '○ No signal · everything saves on this phone and syncs later (tap to reconnect)',
      netBg: S.online ? '#DDEFE9' : '#263238',
      netFg: S.online ? '#0E5A47' : '#FAF7EC',
      toggleNet: () => set({ online: !S.online }),
      mark,
      markFg: mark === 'Done' ? '#0E5A47' : mark === 'Not started' ? '#5A6A6E' : '#7A4B00',
      startLabel:
        mark === 'Not started'
          ? 'Start pre-trip (10 to 15 min)'
          : mark === 'Done'
            ? 'Pre-trip done'
            : 'Continue pre-trip',
      start: () => set({ step: mark === 'Not started' ? 'scan' : S.photo < 6 ? 'photo' : 'items' }),
      home: () => set({ step: 'home' }),
      midShift: () => set({ step: 'scan' }),
      wrong: S.wrong,
      scanned: () => set({ step: 'photo', wrong: false }),
      scanWrong: () => set({ wrong: true }),
      photoNum: Math.min(S.photo + 1, 6),
      photoName: (PH[S.photo] || PH[5])[0],
      photoTip: (PH[S.photo] || PH[5])[1],
      dots: PH.map((_p, i) => ({ bg: i < S.photo ? '#D7E862' : i === S.photo ? '#FAF7EC' : '#2B5961' })),
      snap: () => set(S.photo >= 5 ? { photo: 6, step: 'miles' } : { photo: S.photo + 1 }),
      miles: S.miles,
      setMiles: (e) => set({ miles: e.target.value, confirmJump: false }),
      milesMsg,
      mBg,
      mFg,
      milesBtn,
      mBtnBg: milesOk ? '#D7E862' : '#E6E1CF',
      milesNext: () => {
        if (!milesOk) return;
        if (milesBtn !== 'Next') set({ confirmJump: true, step: 'items' });
        else set({ step: 'items' });
      },
      items,
      doneCount: done,
      pct: Math.round((done / 9) * 100),
      sameBg: S.known === 'same' ? '#7A4B00' : '#fff',
      sameFg: S.known === 'same' ? '#fff' : '#7A4B00',
      worseBg: S.known === 'worse' ? '#7A4B00' : '#fff',
      worseFg: S.known === 'worse' ? '#fff' : '#7A4B00',
      knownSame: () => set({ known: 'same' }),
      knownWorse: () => set({ known: 'worse' }),
      splitLabel: S.split ? 'Split with Taylor: on' : 'Split with Taylor',
      splitBg: S.split ? '#D7E862' : 'transparent',
      splitFg: S.split ? '#123C43' : '#FAF7EC',
      toggleSplit: () => set({ split: !S.split }),
      subLabel: done === 9 && S.known ? 'Submit inspection' : 9 - done + (S.known ? 0 : 1) + ' left to check',
      subBg: done === 9 && S.known ? '#D7E862' : '#E6E1CF',
      subFg: '#123C43',
      submit: () => {
        if (done === 9 && S.known) set({ step: 'result' });
      },
      failName: f[1],
      failRule:
        f[3] === 'Down' ? 'Safety item. Saving this makes the truck Down.' : 'Saving this makes the truck Limited.',
      takeCloseup: () => set({ closeup: true }),
      cuLabel: S.closeup ? '✓ Close-up taken (tap to retake)' : '📷 Take a close-up (required)',
      cuBd: S.closeup ? '#0E5A47' : '#9B1C12',
      cuBg: S.closeup ? '#DDEFE9' : '#fff',
      ptype: S.ptype,
      setPtype: (e) => set({ ptype: e.target.value }),
      sfLabel: canSaveFail ? 'Save failure' : 'Close-up and problem type needed',
      sfBg: canSaveFail ? '#9B1C12' : '#E6E1CF',
      sfFg: canSaveFail ? '#fff' : '#5A6A6E',
      saveFail: () => {
        if (canSaveFail) set({ step: 'items', res: { ...S.res, [S.failing]: 'fail' } });
      },
      cancelFail: () => set({ step: 'items' }),
      resBg: R[0],
      resFg: R[1],
      resIcon: R[2],
      resStatus: status,
      resText: R[3],
      resMiles: m ? m.toLocaleString() : '—',
      syncText: S.online ? 'Synced to the Hub at 7:08 AM.' : 'Saved on this phone. It will sync when you have signal.',
      reset: () => this.setState(this.fresh()),
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-v1-field"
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
        <button
          type="button"
          onClick={v.toggleNet}
          style={{
            font: 'inherit',
            flex: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '7px 16px',
            fontSize: 12,
            fontWeight: 700,
            textAlign: 'left',
            background: v.netBg,
            color: v.netFg,
          }}
        >
          {v.netText}
        </button>
        {v.isHome ? (
          <>
            <div className="hd" style={{ paddingTop: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <img src={orloMark} alt="Orlo" style={{ width: 38, height: 28, display: 'block' }} />
                  <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16 }}>
                    Fleet Hub
                  </span>
                </div>
                <span
                  aria-label="Chris Bell"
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
                  }}
                >
                  CB
                </span>
              </div>
              <div style={{ fontSize: 14, color: '#B5D3CE', marginTop: 14 }}>Thu, Dec 17 · Chris Bell · Crew A</div>
              <h1 className="h1" style={{ fontSize: 26 }}>
                Your truck today is T1001.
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
                  background: '#FCEFC7',
                  color: '#7A4B00',
                  borderRadius: 12,
                  padding: '10px 12px',
                  fontSize: 14,
                  lineHeight: 1.4,
                }}
              >
                <strong>Moved from T1002.</strong> T1002 is Down for brakes. Danny approved the swap at 6:53.
              </div>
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 18, color: '#123C43' }}>T1001</div>
                    <div style={{ fontSize: 13, color: '#5A6A6E' }}>14 ft dump truck · start 7:30 AM</div>
                  </div>
                  <span
                    style={{
                      background: '#DDEFE9',
                      color: '#0E5A47',
                      fontWeight: 700,
                      fontSize: 13,
                      padding: '5px 10px',
                      borderRadius: 999,
                    }}
                  >
                    ✓ Ready
                  </span>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 14,
                    background: '#FAF7EC',
                    borderRadius: 10,
                    padding: '10px 12px',
                  }}
                >
                  <span>Today's pre-trip</span>
                  <strong style={{ color: v.markFg }}>{v.mark}</strong>
                </div>
                <button
                  type="button"
                  className="btn"
                  onClick={v.start}
                  style={{ background: '#D7E862', color: '#123C43', border: 'none' }}
                >
                  {v.startLabel}
                </button>
                <Link
                  to="/v1/field-kit"
                  className="btn"
                  style={{ background: '#fff', color: '#123C43', border: '1.5px solid #123C43' }}
                >
                  Load out kits and gear
                </Link>
              </div>
              <button
                type="button"
                className="btn"
                onClick={v.midShift}
                style={{ background: '#fff', color: '#9B1C12', border: '1.5px solid #E3B3AD' }}
              >
                Report a problem now
              </button>
              <div style={{ fontSize: 12, color: '#5A6A6E', lineHeight: 1.5 }}>
                This app supports the decision. It doesn't certify that a truck is safe or legal.
              </div>
            </div>
          </>
        ) : null}
        {v.isScan ? (
          <div
            style={{
              flex: 1,
              background: '#0B1F23',
              color: '#FAF7EC',
              display: 'flex',
              flexDirection: 'column',
              padding: '18px 20px',
              gap: 14,
            }}
          >
            <button type="button" className="back" onClick={v.home} style={{ alignSelf: 'flex-start' }}>
              ‹ Cancel
            </button>
            <h1 className="h1">Scan the QR code on the truck</h1>
            <div style={{ fontSize: 14, color: '#B5D3CE' }}>
              It's inside the driver door. The checklist, driver, date and time fill in for you.
            </div>
            <div
              aria-hidden="true"
              style={{
                flex: 1,
                borderRadius: 18,
                background: '#16343A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div
                style={{
                  width: 190,
                  height: 190,
                  border: '4px solid #D7E862',
                  borderRadius: 18,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  color: '#8FBDB5',
                }}
              >
                Camera view
              </div>
            </div>
            <button
              type="button"
              className="btn"
              onClick={v.scanned}
              style={{ background: '#D7E862', color: '#123C43', border: 'none' }}
            >
              Simulate scan: T1001
            </button>
            <button
              type="button"
              className="btn"
              onClick={v.scanWrong}
              style={{ background: 'transparent', color: '#FAF7EC', border: '1.5px solid #5C8E87' }}
            >
              Simulate scan: T1002 (wrong truck)
            </button>
            {v.wrong ? (
              <div
                role="alert"
                style={{
                  background: '#F9DAD6',
                  color: '#9B1C12',
                  borderRadius: 12,
                  padding: '10px 12px',
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                That's T1002, not your truck. T1002 is Down. Scan T1001, or tell Danny if you were told to switch.
              </div>
            ) : null}
          </div>
        ) : null}
        {v.isPhoto ? (
          <div
            style={{
              flex: 1,
              background: '#0B1F23',
              color: '#FAF7EC',
              display: 'flex',
              flexDirection: 'column',
              padding: '14px 18px 18px',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button type="button" className="back" onClick={v.home}>
                ‹ Save and exit
              </button>
              <span style={{ fontSize: 13, color: '#B5D3CE' }}>{`Photo ${v.photoNum} of 6`}</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }} aria-hidden="true">
              {v.dots.map((d: any, $index: number) => (
                <span key={$index} style={{ flex: 1, height: 6, borderRadius: 9, background: d.bg }}></span>
              ))}
            </div>
            <h1 className="h1">{v.photoName}</h1>
            <div style={{ fontSize: 14, color: '#B5D3CE' }}>{v.photoTip}</div>
            <div
              style={{
                flex: 1,
                position: 'relative',
                borderRadius: 18,
                background: '#16343A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="220"
                height="120"
                viewBox="0 0 220 120"
                fill="none"
                stroke="#5C8E87"
                strokeWidth="3"
                strokeDasharray="8 6"
                aria-hidden="true"
              >
                <rect x="10" y="20" width="130" height="70" rx="6"></rect>
                <path d="M140 40h40l28 26v24h-68z"></path>
                <circle cx="50" cy="98" r="14"></circle>
                <circle cx="170" cy="98" r="14"></circle>
              </svg>
              <span
                style={{
                  position: 'absolute',
                  top: 12,
                  left: 12,
                  fontSize: 12,
                  background: '#123C43',
                  padding: '4px 8px',
                  borderRadius: 6,
                }}
              >
                Live camera only
              </span>
              <div
                style={{
                  position: 'absolute',
                  right: 10,
                  bottom: 10,
                  width: 92,
                  height: 66,
                  borderRadius: 10,
                  background: '#2B4A50',
                  border: '2px solid #8FBDB5',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: 4,
                  boxSizing: 'border-box',
                  fontSize: 10,
                  color: '#D9E9E6',
                }}
              >
                Last photo, Wed
              </div>
            </div>
            <button
              type="button"
              onClick={v.snap}
              aria-label="Take photo"
              style={{
                alignSelf: 'center',
                width: 76,
                height: 76,
                borderRadius: '50%',
                border: '5px solid #FAF7EC',
                background: '#D7E862',
                cursor: 'pointer',
              }}
            ></button>
            <div style={{ textAlign: 'center', fontSize: 12, color: '#8FBDB5' }}>
              The camera stays open and moves to the next angle by itself.
            </div>
          </div>
        ) : null}
        {v.isMiles ? (
          <>
            <div className="hd">
              <button type="button" className="back" onClick={v.home}>
                ‹ Save and exit
              </button>
              <h1 className="h1">Mileage</h1>
            </div>
            <div style={{ flex: 1, padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <label style={{ fontSize: 14, fontWeight: 600 }}>
                Odometer on the dash{' '}
                <input
                  type="number"
                  inputMode="numeric"
                  value={v.miles}
                  onChange={v.setMiles}
                  style={{
                    display: 'block',
                    width: '100%',
                    boxSizing: 'border-box',
                    marginTop: 8,
                    font: 'inherit',
                    fontSize: 28,
                    fontWeight: 700,
                    padding: '12px 14px',
                    border: '2px solid #CFC9B4',
                    borderRadius: 12,
                    color: '#123C43',
                  }}
                />{' '}
              </label>
              <div style={{ fontSize: 14, color: '#5A6A6E' }}>Last reading: 61,204 mi (Wed post-trip, Taylor Reed)</div>
              {v.milesMsg ? (
                <div
                  role="alert"
                  style={{
                    borderRadius: 12,
                    padding: '10px 12px',
                    fontSize: 14,
                    fontWeight: 600,
                    background: v.mBg,
                    color: v.mFg,
                  }}
                >
                  {v.milesMsg}
                </div>
              ) : null}
              <div style={{ flex: 1 }}></div>
              <button
                type="button"
                className="btn"
                onClick={v.milesNext}
                style={{ background: v.mBtnBg, color: '#123C43', border: 'none' }}
              >
                {v.milesBtn}
              </button>
            </div>
          </>
        ) : null}
        {v.isItems ? (
          <>
            <div className="hd">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button type="button" className="back" onClick={v.home}>
                  ‹ Save and exit
                </button>
                <button
                  type="button"
                  onClick={v.toggleSplit}
                  style={{
                    font: 'inherit',
                    fontSize: 13,
                    fontWeight: 700,
                    padding: '8px 12px',
                    borderRadius: 999,
                    border: '1.5px solid #8FBDB5',
                    background: v.splitBg,
                    color: v.splitFg,
                    cursor: 'pointer',
                    minHeight: 36,
                  }}
                >
                  {v.splitLabel}
                </button>
              </div>
              <h1 className="h1">Checks photos can't prove</h1>
              <div
                style={{ height: 8, background: '#2B5961', borderRadius: 99, overflow: 'hidden', marginTop: 10 }}
                role="progressbar"
                aria-label="Checks done"
                aria-valuemin={0}
                aria-valuemax={9}
                aria-valuenow={v.doneCount}
              >
                <div style={{ height: 8, width: `${v.pct}%`, background: '#D7E862' }}></div>
              </div>
              <div style={{ fontSize: 13, color: '#B5D3CE', marginTop: 6 }}>
                {`${v.doneCount} of 9 checked · tap Pass or Fail on each one`}
              </div>
            </div>
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div
                style={{
                  background: '#FCEFC7',
                  borderRadius: 14,
                  padding: '10px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8,
                }}
              >
                <div style={{ fontSize: 14 }}>
                  <strong>Known issue:</strong> Tarp has a small tear, rear left (reported Mon)
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    className="seg"
                    onClick={v.knownSame}
                    style={{ flex: 1, border: '1.5px solid #7A4B00', background: v.sameBg, color: v.sameFg }}
                  >
                    Same
                  </button>
                  <button
                    type="button"
                    className="seg"
                    onClick={v.knownWorse}
                    style={{ flex: 1, border: '1.5px solid #7A4B00', background: v.worseBg, color: v.worseFg }}
                  >
                    Worse
                  </button>
                </div>
              </div>
              {v.items.map((it: any, $index: number) => (
                <div
                  key={$index}
                  style={{
                    background: '#fff',
                    border: `1.5px solid ${it.border}`,
                    borderRadius: 14,
                    padding: '8px 10px 8px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <div style={{ flex: 1, minWidth: '0' }}>
                    <div style={{ fontWeight: 700, fontSize: 15, color: '#123C43' }}>{it.label}</div>
                    <div style={{ fontSize: 12, color: '#5A6A6E' }}>{it.sub}</div>
                  </div>
                  <button
                    type="button"
                    className="seg"
                    onClick={it.pass}
                    aria-pressed={it.isPass}
                    style={{ border: '1.5px solid #0E5A47', background: it.pBg, color: it.pFg }}
                  >
                    Pass
                  </button>
                  <button
                    type="button"
                    className="seg"
                    onClick={it.fail}
                    aria-pressed={it.isFail}
                    style={{ border: '1.5px solid #9B1C12', background: it.fBg, color: it.fFg }}
                  >
                    Fail
                  </button>
                </div>
              ))}
              <div style={{ fontSize: 12, color: '#5A6A6E', padding: '4px 2px' }}>
                There's no "pass all" button on purpose. Each item needs its own tap.
              </div>
            </div>
            <div style={{ padding: '10px 14px 16px', borderTop: '1px solid #ECE7D6', background: '#fff' }}>
              <button
                type="button"
                className="btn"
                onClick={v.submit}
                style={{ background: v.subBg, color: v.subFg, border: 'none' }}
              >
                {v.subLabel}
              </button>
            </div>
          </>
        ) : null}
        {v.isFail ? (
          <>
            <div className="hd" style={{ background: '#7E1A12' }}>
              <button type="button" className="back" onClick={v.cancelFail} style={{ color: '#F9DAD6' }}>
                ‹ Back
              </button>
              <h1 className="h1">{`Failed: ${v.failName}`}</h1>
              <div style={{ fontSize: 14, color: '#F9DAD6', marginTop: 4 }}>{v.failRule}</div>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 14 }}>
              <button
                type="button"
                onClick={v.takeCloseup}
                style={{
                  font: 'inherit',
                  cursor: 'pointer',
                  height: 150,
                  borderRadius: 16,
                  border: `2px dashed ${v.cuBd}`,
                  background: v.cuBg,
                  color: '#123C43',
                  fontSize: 15,
                  fontWeight: 700,
                }}
              >
                {v.cuLabel}
              </button>
              <label style={{ fontSize: 14, fontWeight: 600 }}>
                Problem type{' '}
                <select
                  value={v.ptype}
                  onChange={v.setPtype}
                  style={{
                    display: 'block',
                    width: '100%',
                    marginTop: 6,
                    font: 'inherit',
                    fontSize: 16,
                    padding: 12,
                    border: '1.5px solid #CFC9B4',
                    borderRadius: 12,
                    background: '#fff',
                  }}
                >
                  <option value="">Choose one</option>
                  <option>Not working</option>
                  <option>Damaged</option>
                  <option>Leaking</option>
                  <option>Worn</option>
                  <option>Noise or feel</option>
                  <option>Missing</option>
                </select>{' '}
              </label>
              <button
                type="button"
                style={{
                  font: 'inherit',
                  fontSize: 15,
                  fontWeight: 600,
                  minHeight: 48,
                  borderRadius: 12,
                  border: '1.5px solid #CFC9B4',
                  background: '#fff',
                  color: '#123C43',
                  cursor: 'pointer',
                }}
              >
                🎙 Add a voice note (optional)
              </button>
              <div style={{ flex: 1 }}></div>
              <button
                type="button"
                className="btn"
                onClick={v.saveFail}
                style={{ background: v.sfBg, color: v.sfFg, border: 'none' }}
              >
                {v.sfLabel}
              </button>
            </div>
          </>
        ) : null}
        {v.isResult ? (
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              padding: '28px 22px 22px',
              gap: 14,
              background: v.resBg,
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                background: v.resFg,
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 34,
                fontWeight: 700,
              }}
            >
              {v.resIcon}
            </div>
            <h1
              style={{
                margin: '0',
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 30,
                fontWeight: 600,
                color: v.resFg,
              }}
            >
              {`T1001 is ${v.resStatus}`}
            </h1>
            <p style={{ margin: '0', fontSize: 16, lineHeight: 1.5 }}>{v.resText}</p>
            <div style={{ background: '#fff', borderRadius: 14, padding: '12px 14px', fontSize: 14, lineHeight: 1.7 }}>
              {`6 photos · 9 checks · ${v.resMiles} mi`}
              <br />
              {v.syncText}
            </div>
            <div style={{ flex: 1 }}></div>
            <Link to="/v1/field-kit" className="btn" style={{ background: '#123C43', color: '#FAF7EC' }}>
              Next: load out
            </Link>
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
