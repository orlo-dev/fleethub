// Fleet Hub · Check builder
// Built from the Fleet Hub design canvas (artboard Checks.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './Checks.css';

export default class ChecksScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    const I = (label, type?, photo?, oos?) => ({ label, type: type || 'OK / Issue', photo: !!photo, oos: !!oos });
    this.state = {
      sel: 0,
      checks: [
        {
          name: 'Truck pre-trip',
          when: 'Before first job each day',
          types: ['Box trucks', 'Pickups', 'Vans'],
          items: [
            I('Tires and wheels', 0, 1, 1),
            I('Lights and signals', 0, 1, 1),
            I('Brakes and horn', 0, 0, 1),
            I('Mirrors and glass', 0, 1, 0),
            I('Liftgate or ramp', 0, 1, 1),
            I('Odometer reading', 'Number'),
            I('Fluid leaks', 0, 1, 0),
            I('Safety gear on board', 'Yes / No'),
          ],
        },
        {
          name: 'Truck post-trip',
          when: 'End of every shift',
          types: ['Box trucks', 'Pickups', 'Vans'],
          items: [
            I('Cargo area empty and swept', 'Yes / No'),
            I('Fuel level', 'Number'),
            I('New damage', 0, 1, 0),
            I('Notes for the shop', 'Note'),
          ],
        },
        {
          name: 'Kit check',
          when: 'Before first job each day',
          types: ['Box trucks'],
          items: [
            I('Ratchet straps (12)', 'Number'),
            I('Moving blankets (10)', 'Number'),
            I('Appliance dolly', 0, 1, 0),
            I('Tarps and broom', 'Yes / No'),
          ],
        },
        {
          name: 'Dolly and hand truck',
          when: 'Monthly',
          types: ['Dollies'],
          items: [I('Wheels and tires', 0, 1, 1), I('Frame and welds', 0, 1, 1), I('Strap and ratchet', 0, 1, 0)],
        },
        {
          name: 'Trailer hookup',
          when: 'When assigned',
          types: ['Trailers'],
          items: [
            I('Hitch locked and pinned', 0, 0, 1),
            I('Safety chains crossed', 0, 0, 1),
            I('Trailer lights working', 0, 1, 1),
            I('Tire pressure', 'Number'),
          ],
        },
        {
          name: 'Fire extinguisher',
          when: 'Monthly',
          types: ['Box trucks', 'Pickups', 'Vans'],
          items: [I('Gauge in green', 0, 1, 1), I('Pin and seal intact', 0, 0, 0)],
        },
      ],
    };
  }
  edit(fn) {
    const checks = this.state.checks.map((c, i) => (i === this.state.sel ? fn(JSON.parse(JSON.stringify(c))) : c));
    this.setState({ checks });
  }
  renderVals() {
    const c = this.state.checks[this.state.sel];
    const list = this.state.checks.map((x, i) => ({
      name: x.name,
      sub: x.items.length + ' items · ' + x.when,
      on: i === this.state.sel ? 'true' : 'false',
      bg: i === this.state.sel ? '#E9F1EF' : 'transparent',
      pick: () => this.setState({ sel: i }),
    }));
    const T = ['Box trucks', 'Pickups', 'Vans', 'Trailers', 'Dollies', 'Power tools'];
    const types = T.map((label) => {
      const on = c.types.includes(label);
      return {
        label,
        on: on ? 'true' : 'false',
        bg: on ? '#123C43' : '#fff',
        fg: on ? '#FAF7EC' : '#123C43',
        bd: on ? '#123C43' : '#CFC9B4',
        toggle: () =>
          this.edit((x) => {
            x.types = on ? x.types.filter((t) => t !== label) : [...x.types, label];
            return x;
          }),
      };
    });
    const items = c.items.map((it, i) => ({
      ...it,
      n: i + 1,
      setLabel: (e) => {
        const v = e.target.value;
        this.edit((x) => {
          x.items[i].label = v;
          return x;
        });
      },
      setType: (e) => {
        const v = e.target.value;
        this.edit((x) => {
          x.items[i].type = v;
          return x;
        });
      },
      togglePhoto: () =>
        this.edit((x) => {
          x.items[i].photo = !x.items[i].photo;
          return x;
        }),
      toggleOos: () =>
        this.edit((x) => {
          x.items[i].oos = !x.items[i].oos;
          return x;
        }),
      remove: () =>
        this.edit((x) => {
          x.items.splice(i, 1);
          return x;
        }),
    }));
    const oos = c.items.filter((x) => x.oos).length;
    return {
      list,
      types,
      items,
      name: c.name,
      when: c.when,
      summary:
        c.items.length +
        ' items. ' +
        oos +
        ' of them take the asset out of service when a crew marks an issue, and tell dispatch and the shop.',
      setName: (e) => {
        const v = e.target.value;
        this.edit((x) => {
          x.name = v;
          return x;
        });
      },
      setWhen: (e) => {
        const v = e.target.value;
        this.edit((x) => {
          x.when = v;
          return x;
        });
      },
      addItem: () =>
        this.edit((x) => {
          x.items.push({ label: 'New item', type: 'OK / Issue', photo: false, oos: false });
          return x;
        }),
      newCheck: () =>
        this.setState({
          checks: [
            ...this.state.checks,
            {
              name: 'New check',
              when: 'Weekly',
              types: [],
              items: [{ label: 'First item', type: 'OK / Issue', photo: false, oos: false }],
            },
          ],
          sel: this.state.checks.length,
        }),
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-checks"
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
          <Link
            to="/later/checks"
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
                Tools · Check builder{' '}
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
                Build your own checks
              </h1>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                type="button"
                onClick={v.newCheck}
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
                New check
              </button>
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
                Publish to crews
              </button>
            </div>
          </header>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'flex-start' }}>
            <section
              aria-label="Check templates"
              style={{
                flex: '1 1 260px',
                maxWidth: 320,
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #ECE7D6',
                padding: 10,
              }}
            >
              {v.list.map((t: any, $index: number) => (
                <button
                  key={$index}
                  type="button"
                  aria-pressed={t.on}
                  onClick={t.pick}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    font: 'inherit',
                    padding: '12px 14px',
                    borderRadius: 12,
                    border: 'none',
                    cursor: 'pointer',
                    background: t.bg,
                  }}
                >
                  {' '}
                  <span style={{ display: 'block', fontWeight: 600, fontSize: 15, color: '#263238' }}>
                    {t.name}
                  </span>{' '}
                  <span style={{ display: 'block', fontSize: 13, color: '#5A6A6E' }}>{t.sub}</span>{' '}
                </button>
              ))}
            </section>
            <section
              aria-label="Edit check"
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
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
                <label style={{ flex: '2 1 280px', fontSize: 13, fontWeight: 600, color: '#4A5356' }}>
                  Check name{' '}
                  <input
                    type="text"
                    value={v.name}
                    onChange={v.setName}
                    style={{
                      display: 'block',
                      width: '100%',
                      boxSizing: 'border-box',
                      marginTop: 6,
                      font: 'inherit',
                      fontSize: 18,
                      fontWeight: 600,
                      color: '#123C43',
                      padding: '10px 12px',
                      border: '1.5px solid #CFC9B4',
                      borderRadius: 10,
                    }}
                  />{' '}
                </label>
                <label style={{ flex: '1 1 200px', fontSize: 13, fontWeight: 600, color: '#4A5356' }}>
                  When it's due{' '}
                  <select
                    value={v.when}
                    onChange={v.setWhen}
                    style={{
                      display: 'block',
                      width: '100%',
                      marginTop: 6,
                      font: 'inherit',
                      fontSize: 15,
                      padding: '11px 10px',
                      border: '1.5px solid #CFC9B4',
                      borderRadius: 10,
                      background: '#fff',
                    }}
                  >
                    <option>Before first job each day</option>
                    <option>End of every shift</option>
                    <option>Weekly</option>
                    <option>Monthly</option>
                    <option>When assigned</option>
                  </select>{' '}
                </label>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#4A5356', marginBottom: 8 }}>Applies to</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {v.types.map((a: any, $index: number) => (
                    <button
                      key={$index}
                      type="button"
                      className="chip"
                      aria-pressed={a.on}
                      onClick={a.toggle}
                      style={{ background: a.bg, color: a.fg, border: `1.5px solid ${a.bd}` }}
                    >
                      {a.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '28px 1fr 150px 120px 140px 44px',
                    gap: 10,
                    padding: '0 4px 8px',
                    fontSize: 12,
                    fontWeight: 600,
                    color: '#5A6A6E',
                    textTransform: 'uppercase',
                    letterSpacing: '.04em',
                  }}
                >
                  <span>#</span>
                  <span>Item</span>
                  <span>Answer</span>
                  <span>Photo if issue</span>
                  <span>Issue pulls asset</span>
                  <span></span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {v.items.map((it: any, $index: number) => (
                    <div
                      key={$index}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '28px 1fr 150px 120px 140px 44px',
                        gap: 10,
                        alignItems: 'center',
                        background: '#FAF7EC',
                        borderRadius: 12,
                        padding: '8px 4px 8px 10px',
                      }}
                    >
                      <span style={{ fontWeight: 700, color: '#5A6A6E' }}>{it.n}</span>
                      <input
                        type="text"
                        aria-label="Item name"
                        value={it.label}
                        onChange={it.setLabel}
                        style={{
                          font: 'inherit',
                          fontSize: 15,
                          padding: '9px 10px',
                          border: '1.5px solid #E6E1CF',
                          borderRadius: 8,
                          background: '#fff',
                          minWidth: '0',
                        }}
                      />
                      <select
                        aria-label="Answer type"
                        value={it.type}
                        onChange={it.setType}
                        style={{
                          font: 'inherit',
                          fontSize: 14,
                          padding: '9px 8px',
                          border: '1.5px solid #E6E1CF',
                          borderRadius: 8,
                          background: '#fff',
                        }}
                      >
                        <option>OK / Issue</option>
                        <option>Number</option>
                        <option>Photo</option>
                        <option>Note</option>
                        <option>Yes / No</option>
                      </select>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                        <input
                          type="checkbox"
                          checked={it.photo}
                          onChange={it.togglePhoto}
                          style={{ width: 20, height: 20, accentColor: '#123C43' }}
                        />
                        Required
                      </label>
                      <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                        <input
                          type="checkbox"
                          checked={it.oos}
                          onChange={it.toggleOos}
                          style={{ width: 20, height: 20, accentColor: '#9B1C12' }}
                        />
                        Out of service
                      </label>
                      <button
                        type="button"
                        aria-label="Remove item"
                        onClick={it.remove}
                        style={{
                          width: 36,
                          height: 36,
                          borderRadius: 8,
                          border: 'none',
                          background: 'transparent',
                          color: '#9B1C12',
                          cursor: 'pointer',
                          font: 'inherit',
                          fontSize: 20,
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={v.addItem}
                  style={{
                    marginTop: 12,
                    font: 'inherit',
                    fontSize: 14,
                    fontWeight: 600,
                    padding: '12px 16px',
                    borderRadius: 10,
                    border: '2px dashed #8FBDB5',
                    background: '#fff',
                    color: '#123C43',
                    cursor: 'pointer',
                    width: '100%',
                  }}
                >
                  + Add an item
                </button>
              </div>
              <div style={{ fontSize: 13, color: '#5A6A6E' }}>{v.summary}</div>
            </section>
          </div>
        </main>
      </div>
    );
  }
}
