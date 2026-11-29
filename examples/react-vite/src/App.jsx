import { useRef, useState } from 'react';
import { MotiveScene } from 'motivegrids/react';
import pondHealth from 'motivegrids/scenes/pond-health';
import orderJourney from 'motivegrids/scenes/order-journey';

export default function App() {
  const order = useRef(null);
  const [oxygen, setOxygen] = useState(6.4);
  const [theme, setTheme] = useState('light');
  const [events, setEvents] = useState([]);
  const log = (name) => (e) => setEvents((prev) => [`${name} #${e.iteration}`, ...prev].slice(0, 4));

  return (
    <main style={{ maxWidth: 960, margin: '0 auto', padding: 24, fontFamily: 'system-ui', display: 'grid', gap: 24 }}>
      <h1>MotiveGrids · React</h1>

      <section>
        <MotiveScene scene={pondHealth} theme={theme} data={{ oxygen, pond: 'North 2' }} />
        <label style={{ display: 'block', marginTop: 8 }}>
          Target oxygen: {oxygen.toFixed(1)} mg/L
          <input type="range" min="2" max="9.5" step="0.1" value={oxygen} onChange={(e) => setOxygen(Number(e.target.value))} style={{ width: '100%' }} />
        </label>
      </section>

      <section>
        <MotiveScene
          ref={order}
          scene={orderJourney}
          theme={theme}
          colors={{ accent: '#0b7a75' }}
          data={{ product: 'Trail Runner', quantity: 3, price: 64 }}
          loop={false}
          onPlay={log('play')}
          onComplete={log('complete')}
        />
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <button onClick={() => order.current.replay()}>Replay</button>
          <button onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>Toggle theme</button>
          <span>{events.join(' · ')}</span>
        </div>
      </section>
    </main>
  );
}
