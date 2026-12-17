import { Suspense, useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PageFrame, PhoneFrame, TvFrame } from './app/frames';
import { ALL_SCREENS, type ScreenEntry } from './app/screens';
import Home from './app/Home';

const FRAMES = { page: PageFrame, phone: PhoneFrame, tv: TvFrame };

function ScreenRoute({ screen }: { screen: ScreenEntry }) {
  const Frame = FRAMES[screen.frame];
  useEffect(() => {
    document.title = `${screen.title} · Fleet Hub`;
  }, [screen.title]);
  return (
    <Frame>
      <Suspense fallback={null}>
        <screen.Component />
      </Suspense>
    </Frame>
  );
}

/** Each screen starts at the top when you move between screens. */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        {ALL_SCREENS.map((s) => (
          <Route key={s.path} path={s.path} element={<ScreenRoute screen={s} />} />
        ))}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
