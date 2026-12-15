import { useEffect, useRef } from 'react';

// A button that lives inside a shadow root, to test capture of web components.
export default function ShadowCounter() {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    if (!el || el.shadowRoot) return;
    const root = el.attachShadow({ mode: 'open' });
    root.innerHTML =
      '<button style="font:inherit;padding:8px 14px;border-radius:8px;border:1px solid #2f5d50;background:#fff;color:#2f5d50;cursor:pointer">Count: <span>0</span></button>';
    let n = 0;
    root.querySelector('button').addEventListener('click', () => {
      root.querySelector('span').textContent = String(++n);
    });
  }, []);

  return <div ref={host} data-testid="shadow-host" />;
}
