import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import orloLogo from '../assets/orlo-logo.png';
import { SCREEN_GROUPS } from './screens';
import './Home.css';

/** Index of every screen, grouped the way the design canvas groups them. */
export default function Home() {
  useEffect(() => {
    document.title = 'Fleet Hub';
  }, []);
  return (
    <div className="home">
      <header className="home-header">
        <img src={orloLogo} alt="Orlo Junk Removal" width={80} height={42} />
        <div className="home-brand">
          <div className="home-name">Fleet Hub</div>
          <div className="home-sub">Fleet and Equipment Hub · Version 1 prototype</div>
        </div>
      </header>
      <main className="home-main">
        <p className="home-note">
          Sample data only. Trucks, equipment, people and dates are placeholders for shaping the screens. Every screen
          works: open one and click through.
        </p>
        {SCREEN_GROUPS.map((g) => (
          <section key={g.heading} className="home-group" aria-labelledby={`h-${g.heading}`}>
            <h2 id={`h-${g.heading}`}>{g.heading}</h2>
            <p>{g.note}</p>
            <ul>
              {g.screens.map((s) => (
                <li key={s.path}>
                  <Link to={s.path}>
                    <span className="home-kind">
                      {s.frame === 'phone' ? 'Phone' : s.frame === 'tv' ? 'TV' : 'Desktop'}
                    </span>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </div>
  );
}
