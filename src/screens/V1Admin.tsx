// Fleet Hub V1 · Users and roles
// Built from the Fleet Hub design canvas (artboard V1Admin.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './V1Admin.css';

export default class V1AdminScreen extends ScreenComponent {
  constructor(p) {
    super(p);
    this.state = {
      roles: { dh: ['Manager', 'Admin'], cb: ['Field'], tr: ['Field'], jo: ['Maintenance', 'Field'] },
      off: {},
      msg: '',
    };
  }
  renderVals() {
    const S = this.state,
      set = (o) => this.setState(o);
    const U = [
      ['dh', 'Danny Hill', 'Owner · Crew B when needed', "Driver's license to Aug 2029"],
      ['cb', 'Chris Bell', 'Crew A', "Driver's license to May 2027 · stair climber: not cleared"],
      ['tr', 'Taylor Reed', 'Crew A', "Driver's license to Jan 2027 (expires in 30 days)"],
      ['jo', 'Jordan Okafor', 'Shop · Crew B when needed', 'Stair climber to Jan 2027 · pallet jack to Jun 2027'],
    ];
    const ALL = ['Field', 'Manager', 'Maintenance', 'Admin'];
    const users = U.map(([id, name, crew, exp]) => {
      const off = S.off[id];
      return {
        name,
        crew,
        exp,
        expFg: exp.includes('30 days') ? '#7A4B00' : '#4A5356',
        op: off ? '0.5' : '1',
        roles: ALL.map((r) => {
          const on = S.roles[id].includes(r);
          return {
            label: (on ? '✓ ' : '+ ') + r,
            on: on ? 'true' : 'false',
            bg: on ? '#123C43' : '#fff',
            fg: on ? '#FAF7EC' : '#5A6A6E',
            bd: on ? '#123C43' : '#CFC9B4',
            toggle: () => {
              const cur = S.roles[id];
              set({ roles: { ...S.roles, [id]: on ? cur.filter((x) => x !== r) : [...cur, r] } });
            },
          };
        }),
        aLabel: off ? 'Restore access' : 'Remove access today',
        aBd: off ? '#123C43' : '#E3B3AD',
        aFg: off ? '#123C43' : '#9B1C12',
        toggleActive: () =>
          set({
            off: { ...S.off, [id]: !off },
            msg: off
              ? name + "'s access is back."
              : name + ' is signed out on every device now. History stays. Open issues they owned go to Danny.',
          }),
      };
    });
    const Y = '#0E5A47',
      N = '#9B1C12',
      P = '#7A4B00';
    const c = (v) => (v === 'Yes' ? Y : v === 'No' ? N : P);
    const M = [
      ['Do daily inspections, report issues', 'Yes', 'Yes', 'Yes', 'No'],
      ['Load out and strip down', 'Yes', 'Yes', 'Yes', 'No'],
      ['Assign trucks, approve swaps', 'No', 'Yes', 'No', 'No'],
      ['Triage issues, do repairs', 'No', 'No', 'Yes', 'No'],
      ['Clear a Down truck or tagged-out item', 'No', 'No alone', 'Yes', 'No'],
      ['Approve repair over the spending limit', 'No', 'Yes', 'No', 'No'],
      ['Edit kit templates, approve custom kits', 'No', 'Yes', 'No', 'No'],
      ['Retire equipment', 'No', 'Approve replacement', 'Yes', 'No'],
      ['Manage documents, vendors, invoices, warranties', 'No', 'View', 'View', 'Yes'],
      ['Manage user accounts', 'No', 'No', 'No', 'Yes'],
    ];
    const matrix = M.map(([a, f, g, t, d]) => ({ a, f, g, t, d, c1: c(f), c2: c(g), c3: c(t), c4: c(d) }));
    const active = U.filter((u) => !S.off[u[0]]).length;
    return {
      users,
      matrix,
      removed: S.msg || false,
      headline:
        active + ' active users. ' + U.filter((u) => S.roles[u[0]].length > 1).length + ' hold more than one role.',
    };
  }

  render() {
    const v = this.renderVals();
    return (
      <div
        className="screen-v1-admin"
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
          <Link to="/v1/admin" aria-current="page" style={{ background: '#D7E862', color: '#123C43', fontWeight: 600 }}>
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
          <header>
            <div
              style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 13, color: '#5A6A6E', fontWeight: 500 }}
            >
              Administration · Users and roles{' '}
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
            <p style={{ margin: '6px 0 0', fontSize: 14, color: '#4A5356' }}>
              Roles stack, so one person can hold several. Access is checked on the server, not just hidden on screen.
            </p>
          </header>
          <section
            aria-labelledby="u-h"
            style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: 20 }}
          >
            <h2
              id="u-h"
              style={{
                margin: '0 0 6px',
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 20,
                fontWeight: 600,
                color: '#123C43',
              }}
            >
              Users
            </h2>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th>Person</th>
                  <th>Roles (tap to add or remove)</th>
                  <th>License and training</th>
                  <th>Access</th>
                </tr>
              </thead>
              <tbody>
                {v.users.map((u: any, $index: number) => (
                  <tr key={$index} style={{ opacity: u.op }}>
                    <td>
                      <strong style={{ color: '#123C43' }}>{u.name}</strong>
                      <span style={{ display: 'block', fontSize: 12, color: '#5A6A6E' }}>{u.crew}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                        {u.roles.map((r: any, $index: number) => (
                          <button
                            key={$index}
                            type="button"
                            className="chip"
                            aria-pressed={r.on}
                            onClick={r.toggle}
                            style={{ background: r.bg, color: r.fg, border: `1.5px solid ${r.bd}`, minHeight: 36 }}
                          >
                            {r.label}
                          </button>
                        ))}
                      </div>
                    </td>
                    <td style={{ fontSize: 13, color: u.expFg }}>{u.exp}</td>
                    <td>
                      <button
                        type="button"
                        onClick={u.toggleActive}
                        style={{
                          font: 'inherit',
                          fontSize: 13,
                          fontWeight: 700,
                          padding: '9px 12px',
                          borderRadius: 10,
                          cursor: 'pointer',
                          minHeight: 40,
                          border: `1.5px solid ${u.aBd}`,
                          background: '#fff',
                          color: u.aFg,
                        }}
                      >
                        {u.aLabel}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {v.removed ? (
              <div
                role="status"
                style={{ marginTop: 12, background: '#F2EED9', borderRadius: 12, padding: '10px 14px', fontSize: 14 }}
              >
                {v.removed}
              </div>
            ) : null}
          </section>
          <section
            aria-labelledby="m-h"
            style={{ background: '#fff', borderRadius: 16, border: '1px solid #ECE7D6', padding: 20 }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
                alignItems: 'baseline',
              }}
            >
              <h2
                id="m-h"
                style={{
                  margin: '0',
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 20,
                  fontWeight: 600,
                  color: '#123C43',
                }}
              >
                What each role can do
              </h2>
              <span style={{ fontSize: 13, color: '#5A6A6E' }}>Proposed starting point. Editable.</span>
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 8 }}>
              <thead>
                <tr>
                  <th>Action</th>
                  <th>Field</th>
                  <th>Manager</th>
                  <th>Maintenance</th>
                  <th>Admin</th>
                </tr>
              </thead>
              <tbody>
                {v.matrix.map((m: any, $index: number) => (
                  <tr key={$index}>
                    <td style={{ fontWeight: 500 }}>{m.a}</td>
                    <td style={{ color: m.c1, fontWeight: 600 }}>{m.f}</td>
                    <td style={{ color: m.c2, fontWeight: 600 }}>{m.g}</td>
                    <td style={{ color: m.c3, fontWeight: 600 }}>{m.t}</td>
                    <td style={{ color: m.c4, fontWeight: 600 }}>{m.d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ margin: '12px 0 0', fontSize: 13, color: '#4A5356' }}>
              Two-person rules have a solo version. For a safety repair with nobody else on staff: attach a signed
              invoice from an outside shop and record a reason.
            </p>
          </section>
        </main>
      </div>
    );
  }
}
