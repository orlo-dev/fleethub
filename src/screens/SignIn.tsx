// Fleet Hub · Sign in
// Built from the Fleet Hub design canvas (artboard SignIn.dc.html). Sample data only.
import { Link } from 'react-router-dom';
import { ScreenComponent } from '../lib/ScreenComponent';
import orloLogo from '../assets/orlo-logo.png';
import './SignIn.css';

export default class SignInScreen extends ScreenComponent {
  renderVals() {
    return {};
  }

  render() {
    return (
      <div
        className="screen-sign-in"
        style={{
          minHeight: '100vh',
          display: 'flex',
          flexWrap: 'wrap',
          fontFamily: 'Inter, system-ui, sans-serif',
          color: '#263238',
        }}
      >
        <section
          style={{
            flex: '1 1 420px',
            background: '#123C43',
            color: '#FAF7EC',
            padding: 56,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 40,
          }}
        >
          <img src={orloLogo} alt="Orlo Junk Removal" style={{ width: 180, height: 95, display: 'block' }} />
          <div>
            <h1
              style={{
                margin: '0',
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 52,
                fontWeight: 600,
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
              }}
            >
              Fleet Hub
            </h1>
            <p style={{ margin: '14px 0 0', fontSize: 18, lineHeight: 1.5, color: '#B5D3CE', maxWidth: 420 }}>
              Trucks, trailers and equipment, ready every morning. One sign-in, and each person sees the views their job
              needs.
            </p>
          </div>
          <div style={{ fontSize: 13, color: '#8FBDB5' }}>Sample prototype · not connected to real accounts</div>
        </section>
        <main
          style={{
            flex: '999 1 560px',
            minWidth: '0',
            padding: 56,
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
            maxWidth: 760,
          }}
        >
          <div>
            <h2
              style={{
                margin: '0',
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: 30,
                fontWeight: 600,
                color: '#123C43',
              }}
            >
              Sign in
            </h2>
            <p style={{ margin: '6px 0 0', color: '#4A5356', fontSize: 15 }}>
              Use your Orlo work email. Your role decides which workspaces you see.
            </p>
          </div>
          <form style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 420 }}>
            <label htmlFor="email" style={{ fontSize: 14, fontWeight: 600 }}>
              Work email
            </label>
            <input
              id="email"
              type="email"
              placeholder="name@[YOUR DOMAIN]"
              style={{
                font: 'inherit',
                fontSize: 16,
                padding: 14,
                border: '1.5px solid #CFC9B4',
                borderRadius: 12,
                background: '#fff',
              }}
            />
            <button
              type="button"
              style={{
                font: 'inherit',
                fontSize: 16,
                fontWeight: 600,
                minHeight: 50,
                borderRadius: 12,
                border: 'none',
                background: '#123C43',
                color: '#FAF7EC',
                cursor: 'pointer',
              }}
            >
              Send me a sign-in link
            </button>
          </form>
          <div style={{ borderTop: '1px solid #E6E1CF', paddingTop: 24 }}>
            <h3 style={{ margin: '0 0 4px', fontSize: 15, fontWeight: 700, color: '#123C43' }}>
              Try the prototype as…
            </h3>
            <p style={{ margin: '0 0 16px', fontSize: 14, color: '#5A6A6E' }}>
              Each sample account opens where that person starts their day.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
              <Link to="/later/dashboard" className="acct">
                <span
                  aria-hidden="true"
                  style={{
                    flex: 'none',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: '#D7E862',
                    color: '#123C43',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                  }}
                >
                  DK
                </span>
                <span>
                  <span style={{ display: 'block', fontWeight: 700 }}>Danny · Owner</span>
                  <span style={{ display: 'block', fontSize: 13, color: '#5A6A6E', marginTop: 2 }}>
                    Everything, including finance and permissions
                  </span>
                </span>
              </Link>
              <Link to="/later/dashboard" className="acct">
                <span
                  aria-hidden="true"
                  style={{
                    flex: 'none',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: '#8FBDB5',
                    color: '#123C43',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                  }}
                >
                  SR
                </span>
                <span>
                  <span style={{ display: 'block', fontWeight: 700 }}>Sam Rivera · Dispatcher</span>
                  <span style={{ display: 'block', fontSize: 13, color: '#5A6A6E', marginTop: 2 }}>
                    Dashboard, Operations Center, Schedule, Jobs
                  </span>
                </span>
              </Link>
              <Link to="/explore/field" className="acct">
                <span
                  aria-hidden="true"
                  style={{
                    flex: 'none',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: '#8FBDB5',
                    color: '#123C43',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                  }}
                >
                  CB
                </span>
                <span>
                  <span style={{ display: 'block', fontWeight: 700 }}>Chris Bell · Crew lead</span>
                  <span style={{ display: 'block', fontSize: 13, color: '#5A6A6E', marginTop: 2 }}>
                    Crew phone app: schedule, truck, checks
                  </span>
                </span>
              </Link>
              <Link to="/later/service" className="acct">
                <span
                  aria-hidden="true"
                  style={{
                    flex: 'none',
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: '#8FBDB5',
                    color: '#123C43',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 700,
                  }}
                >
                  JO
                </span>
                <span>
                  <span style={{ display: 'block', fontWeight: 700 }}>Jordan Okafor · Shop tech</span>
                  <span style={{ display: 'block', fontSize: 13, color: '#5A6A6E', marginTop: 2 }}>
                    Technical Service Center, work orders
                  </span>
                </span>
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }
}
