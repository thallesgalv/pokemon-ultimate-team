import React, { useEffect, useState } from 'react';
import { lazyModule, warmUp, whenIdle } from './lazy-module.js';
import TopBar, { News } from './TopBar.jsx';

const SCREENS = {
  time: lazyModule(() => import('./screens/time.jsx')),
  batalhar: lazyModule(() => import('./screens/batalhar.jsx')),
  pacote: lazyModule(() => import('./screens/pacote.jsx')),
  pokedex: lazyModule(() => import('./screens/pokedex.jsx')),
  perfil: lazyModule(() => import('./screens/conquistas.jsx')) // abas Perfil, Conquistas e Estatísticas
};
const route = () => {
  const r = (window.location.hash || '').replace(/^#\/?/, '').replace(/^conquistas$/, 'perfil'); // endereço antigo da tela
  return SCREENS[r] ? r : 'time';
};

export default function App() {
  const [screen, setScreen] = useState(route); // a pedida
  const [shown, setShown] = useState(null); // a última que ficou pronta: continua na tela enquanto a pedida baixa
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const on = () => { setScreen(route()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  useEffect(() => {
    let live = true; // trocou de tela antes de baixar: esta não conta mais
    setFailed(false);
    SCREENS[screen].load().then(
      () => { if (live) setShown(screen); warmUp([...Object.values(SCREENS), News], whenIdle); },
      () => { if (live) setFailed(true); }
    );
    return () => { live = false; };
  }, [screen]);
  const ready = SCREENS[screen].get() ? screen : shown;
  const Screen = ready && SCREENS[ready].get();
  return (
    <div className="app-shell">
      <TopBar />
      <div className="screen">
        {failed ? (
          <div role="alert" className="screen-failed">
            <p>Não deu para abrir esta tela. Confira a internet e tente de novo.</p>
            <button type="button" onClick={() => window.location.reload()}>Tentar de novo</button>
          </div>
        ) : Screen ? <Screen key={ready} /> : null}
      </div>
    </div>
  );
}
