// Contagem regressiva que se atualiza sozinha, sem redesenhar a tela em volta. text() devolve o texto de agora.
import { useEffect, useState } from 'react';

export function Countdown({ text }) {
  const [, tick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => tick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, []);
  return text();
}
