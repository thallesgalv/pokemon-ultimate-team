import React, { useEffect, useState } from 'react';
import Time from './screens/time.jsx';
import Batalhar from './screens/batalhar.jsx';
import Pacote from './screens/pacote.jsx';
import Pokedex from './screens/pokedex.jsx';
import Conquistas from './screens/conquistas.jsx';
import TopBar from './TopBar.jsx';

const SCREENS = { time: Time, batalhar: Batalhar, pacote: Pacote, pokedex: Pokedex, conquistas: Conquistas };
const route = () => {
  const r = (window.location.hash || '').replace(/^#\/?/, '');
  return SCREENS[r] ? r : 'time';
};

export default function App() {
  const [screen, setScreen] = useState(route);
  useEffect(() => {
    const on = () => { setScreen(route()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const Screen = SCREENS[screen];
  return (
    <div className="app-shell">
      <TopBar />
      <div className="screen">
        <Screen key={screen} />
      </div>
    </div>
  );
}
