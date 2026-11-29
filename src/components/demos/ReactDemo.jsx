import { useRef, useState } from 'react';
import { MotiveScene } from 'motivegrids/react';
import orderJourney from 'motivegrids/scenes/order-journey';

/** Live check: rendered by the motivegrids/react wrapper. */
export default function ReactDemo() {
  const ref = useRef(null);
  const [qty, setQty] = useState(2);
  const [done, setDone] = useState(0);
  return (
    <div className="fw-demo">
      <MotiveScene
        ref={ref}
        scene={orderJourney}
        theme="auto"
        data={{ product: 'Trail Runner', quantity: qty, price: 64 }}
        loop={false}
        onComplete={() => setDone((n) => n + 1)}
      />
      <div className="fw-row">
        <span className="badge">React wrapper</span>
        <button className="btn btn-sm" type="button" onClick={() => setQty((q) => (q % 5) + 1)}>Quantity: {qty}</button>
        <button className="btn btn-sm" type="button" onClick={() => ref.current?.replay()}>Replay</button>
        <span className="hint" aria-live="polite">onComplete fired {done}×</span>
      </div>
    </div>
  );
}
