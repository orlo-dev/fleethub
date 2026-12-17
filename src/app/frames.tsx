import { useEffect, useState, type ReactNode } from 'react';
import './frames.css';

/** Desktop and tablet screens: the screen fills the window and scrolls as a page. */
export function PageFrame({ children }: { children: ReactNode }) {
  return <div className="frame-page">{children}</div>;
}

/**
 * Crew phone screens. On a phone the screen fills the display; on a larger
 * window it sits centred at the 390 × 844 size it was designed at.
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return <div className="frame-phone">{children}</div>;
}

const TV_W = 1920;
const TV_H = 1080;

/** The wallboard is drawn for a 1920 × 1080 TV and scaled to fit any window. */
export function TvFrame({ children }: { children: ReactNode }) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / TV_W, window.innerHeight / TV_H));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return (
    <div className="frame-tv">
      <div style={{ width: TV_W * scale, height: TV_H * scale }}>
        <div style={{ width: TV_W, height: TV_H, transform: `scale(${scale})`, transformOrigin: '0 0' }}>
          {children}
        </div>
      </div>
    </div>
  );
}
