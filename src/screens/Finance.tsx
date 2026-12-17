// Fleet Hub · Finance
// Built from the Fleet Hub design canvas (artboard Finance.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './Finance.css';

export default class FinanceScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.TRUCKS = {
      'Truck 01': {
        spent: 1200,
        budget: 3500,
        repair: 600,
        value: 52000,
        age: 3,
        maint: 1800,
        replace: 68000,
        life: 6,
      },
      'Truck 02': {
        spent: 2900,
        budget: 3500,
        repair: 1400,
        value: 34000,
        age: 5,
        maint: 2900,
        replace: 68000,
        life: 4,
      },
      'Truck 03': {
        spent: 1600,
        budget: 3000,
        repair: 500,
        value: 41000,
        age: 4,
        maint: 2100,
        replace: 62000,
        life: 5,
      },
      'Truck 04': {
        spent: 6800,
        budget: 4000,
        repair: 4200,
        value: 14000,
        age: 9,
        maint: 6800,
        replace: 74000,
        life: 2,
      },
      'Truck 05': { spent: 700, budget: 3500, repair: 300, value: 60000, age: 2, maint: 1200, replace: 68000, life: 7 },
      'Truck 06': {
        spent: 3300,
        budget: 3500,
        repair: 1800,
        value: 26000,
        age: 6,
        maint: 3300,
        replace: 68000,
        life: 3,
      },
      'Truck 07': {
        spent: 2400,
        budget: 4000,
        repair: 900,
        value: 48000,
        age: 4,
        maint: 2400,
        replace: 74000,
        life: 5,
      },
      'Truck 08': { spent: 2500, budget: 5000, repair: 400, value: 44000, age: 1, maint: 900, replace: 47000, life: 8 },
    };
    const t = this.TRUCKS['Truck 04'];
    this.state = {
      truck: 'Truck 04',
      v: { repair: t.repair, value: t.value, maint: t.maint, replace: t.replace, life: t.life, newLife: 8 },
    };
  }
  renderVals() {
    const S = this.state,
      v = S.v;
    const $ = (n) => '$' + Math.round(n).toLocaleString('en-US');
    const budget = Object.keys(this.TRUCKS).map((t) => {
      const x = this.TRUCKS[t];
      const pct = Math.round((x.spent / x.budget) * 100);
      return {
        t,
        spent: $(x.spent),
        budget: $(x.budget),
        pct,
        w: Math.min(100, pct),
        c: pct > 100 ? '#9B1C12' : pct > 85 ? '#8A5300' : '#123C43',
        rowBg: t === S.truck ? '#E9F1EF' : 'transparent',
        load: () =>
          this.setState({
            truck: t,
            v: { repair: x.repair, value: x.value, maint: x.maint, replace: x.replace, life: x.life, newLife: 8 },
          }),
      };
    });
    const F = [
      ['repair', 'Repair quote ($)'],
      ['value', 'Truck value today ($)'],
      ['maint', 'Repairs, last 12 months ($)'],
      ['replace', 'Replacement cost ($)'],
      ['life', 'Years left if repaired'],
      ['newLife', 'Years from a replacement'],
    ];
    const inputs = F.map(([k, label]) => ({
      label,
      v: v[k],
      set: (e) => {
        const n = Number(e.target.value) || 0;
        this.setState({ v: { ...this.state.v, [k]: n } });
      },
    }));
    const life = Math.max(1, v.life),
      nl = Math.max(1, v.newLife);
    const keep = (v.repair + v.maint * life) / life;
    const repl = (v.replace - v.value) / nl + v.maint * 0.25;
    const fifty = v.value > 0 && v.repair > v.value * 0.5;
    const replaceIt = fifty || repl < keep;
    const why =
      (fifty
        ? 'The repair is more than half of what the truck is worth. '
        : 'The repair is less than half of what the truck is worth. ') +
      'Keeping it costs about ' +
      $(keep) +
      ' a year over ' +
      life +
      ' more years, against about ' +
      $(repl) +
      ' a year for a replacement (assumes a new truck needs about a quarter of today\u2019s repairs).';
    return {
      budget,
      inputs,
      truck: S.truck,
      keepYr: $(keep),
      replYr: $(repl),
      verdict: replaceIt ? 'Lean toward replacing' : 'Repair it',
      verdictBg: replaceIt ? '#FCEFC7' : '#DDEFE9',
      verdictFg: replaceIt ? '#6B3F00' : '#0E5A47',
      why,
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-finance"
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
          <Link
            to="/later/finance"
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
                Tools · Finance{' '}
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
                Fleet finances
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
              Edit budgets
            </button>
          </header>
          <section
            aria-label="Summary"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 14 }}
          >
            <div style={{ background: '#123C43', color: '#FAF7EC', borderRadius: 16, padding: 18 }}>
              <div style={{ fontSize: 13, color: '#B5D3CE' }}>Repairs this year</div>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 30, fontWeight: 600, color: '#D7E862' }}
              >
                $21,400
              </div>
              <div style={{ fontSize: 12, color: '#B5D3CE' }}>of $30,000 budget</div>
            </div>
            <div style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 16, padding: 18 }}>
              <div style={{ fontSize: 13, color: '#5A6A6E' }}>Fuel this year</div>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 30, fontWeight: 600, color: '#123C43' }}
              >
                $22,900
              </div>
              <div style={{ fontSize: 12, color: '#5A6A6E' }}>of $26,000 budget</div>
            </div>
            <div style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 16, padding: 18 }}>
              <div style={{ fontSize: 13, color: '#5A6A6E' }}>Equipment bought</div>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 30, fontWeight: 600, color: '#123C43' }}
              >
                $6,750
              </div>
              <div style={{ fontSize: 12, color: '#5A6A6E' }}>of $8,000 budget</div>
            </div>
            <div style={{ background: '#fff', border: '1px solid #ECE7D6', borderRadius: 16, padding: 18 }}>
              <div style={{ fontSize: 13, color: '#5A6A6E' }}>Fleet cost per job</div>
              <div
                style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 30, fontWeight: 600, color: '#123C43' }}
              >
                $48
              </div>
              <div style={{ fontSize: 12, color: '#5A6A6E' }}>Fuel, repairs, insurance</div>
            </div>
          </section>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
            <section
              aria-labelledby="bud-h"
              style={{
                flex: '999 1 520px',
                minWidth: '0',
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: '20px 20px 8px',
              }}
            >
              <h2
                id="bud-h"
                style={{
                  margin: '0 0 4px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#123C43',
                }}
              >
                Repair budget by truck
              </h2>
              <div style={{ fontSize: 13, color: '#5A6A6E', marginBottom: 8 }}>
                This year. Pick a truck to load it into the calculator.
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 520 }}>
                  <thead>
                    <tr>
                      <th>Truck</th>
                      <th>Spent</th>
                      <th>Budget</th>
                      <th style={{ width: '34%' }}>Used</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {v.budget.map((b: any, $index: number) => (
                      <tr key={$index} style={{ background: b.rowBg }}>
                        <td style={{ fontWeight: 600, color: '#123C43', whiteSpace: 'nowrap' }}>{b.t}</td>
                        <td style={{ fontVariantNumeric: 'tabular-nums' }}>{b.spent}</td>
                        <td style={{ color: '#5A6A6E', fontVariantNumeric: 'tabular-nums' }}>{b.budget}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div
                              style={{
                                flex: 1,
                                height: 10,
                                background: '#F2EED9',
                                borderRadius: 99,
                                overflow: 'hidden',
                              }}
                            >
                              <div style={{ height: 10, width: `${b.w}%`, background: b.c }}></div>
                            </div>
                            <span style={{ fontSize: 13, fontWeight: 600, color: b.c, width: 44, textAlign: 'right' }}>
                              {`${b.pct}%`}
                            </span>
                          </div>
                        </td>
                        <td>
                          <button
                            type="button"
                            onClick={b.load}
                            style={{
                              font: 'inherit',
                              fontSize: 13,
                              fontWeight: 600,
                              padding: '6px 10px',
                              borderRadius: 8,
                              border: '1.5px solid #CFC9B4',
                              background: '#fff',
                              color: '#123C43',
                              cursor: 'pointer',
                              whiteSpace: 'nowrap',
                            }}
                          >
                            Compare
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <section
              aria-labelledby="calc-h"
              style={{
                flex: '1 1 400px',
                maxWidth: 520,
                background: '#fff',
                borderRadius: 16,
                border: '1.5px solid #123C43',
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
              }}
            >
              <div>
                <h2
                  id="calc-h"
                  style={{
                    margin: '0',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 20,
                    fontWeight: 600,
                    color: '#123C43',
                  }}
                >
                  Replace vs repair
                </h2>
                <div style={{ fontSize: 13, color: '#5A6A6E' }}>{`${v.truck} · change any number`}</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                {v.inputs.map((f: any, $index: number) => (
                  <label key={$index} style={{ fontSize: 12, fontWeight: 600, color: '#4A5356' }}>
                    {`${f.label} `}
                    <input
                      type="number"
                      value={f.v}
                      onChange={f.set}
                      style={{
                        display: 'block',
                        width: '100%',
                        boxSizing: 'border-box',
                        marginTop: 4,
                        font: 'inherit',
                        fontSize: 15,
                        fontWeight: 600,
                        padding: '9px 10px',
                        border: '1.5px solid #CFC9B4',
                        borderRadius: 8,
                      }}
                    />{' '}
                  </label>
                ))}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                <div style={{ background: '#FAF7EC', borderRadius: 12, padding: 12 }}>
                  <div style={{ fontSize: 12, color: '#5A6A6E' }}>Keep and repair, per year</div>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: 22,
                      fontWeight: 600,
                      color: '#123C43',
                    }}
                  >
                    {v.keepYr}
                  </div>
                </div>
                <div style={{ background: '#FAF7EC', borderRadius: 12, padding: 12 }}>
                  <div style={{ fontSize: 12, color: '#5A6A6E' }}>Replace, per year</div>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: 22,
                      fontWeight: 600,
                      color: '#123C43',
                    }}
                  >
                    {v.replYr}
                  </div>
                </div>
              </div>
              <div style={{ background: v.verdictBg, color: v.verdictFg, borderRadius: 12, padding: 14 }}>
                <div style={{ fontWeight: 700, fontSize: 17 }}>{v.verdict}</div>
                <div style={{ fontSize: 13, marginTop: 4, lineHeight: 1.45 }}>{v.why}</div>
              </div>
              <div style={{ fontSize: 12, color: '#5A6A6E' }}>
                A planning guide, not financial advice. Check real quotes before deciding.
              </div>
            </section>
          </div>
        </main>
      </div>
    );
  }
}
