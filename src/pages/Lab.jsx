import { useEffect, useMemo, useRef, useState } from 'react';
import ShadowCounter from '../components/ShadowCounter';
import { setSessionAttributes } from '../lib/truetest';

// Each card reproduces one behaviour that comes up in TrueTest tickets.
export default function Lab() {
  return (
    <>
      <h1>Test lab</h1>
      <p className="muted">Do one thing per card, then open the session in TrueTest and compare what was captured.</p>
      <div className="lab">
        <Card title="Popup window" why="Link related tabs, popup capture, replay across a popup.">
          <button data-testid="lab-popup" onClick={() => window.open('/receipt?id=LAB-POPUP', 'labpopup', 'width=480,height=560')}>Open popup</button>
        </Card>

        <Card title="New tab" why="Link related tabs: does the new tab join this session?">
          <a className="btn" href="/product/p3" target="_blank" rel="opener" data-testid="lab-newtab">Open product in new tab</a>
        </Card>

        <Card title="Same-origin iframe" why="One agent per frame, sub_session values, iframe blocking in replay.">
          <iframe src="/help-widget.html" title="Help widget" data-testid="lab-iframe" />
        </Card>

        <Card title="Drag and drop" why="Drag & Drop Tracking: only partly captured by design.">
          <DragList />
        </Card>

        <Card title="Hover menu" why="Hover Tracking and Hover classes: the menu opens on hover only.">
          <div className="menu" tabIndex={0}>
            <button className="ghost hover-target" data-testid="lab-hover">Categories</button>
            <div className="sub">
              <a href="/" data-testid="lab-hover-bags">Bags</a>
              <a href="/" data-testid="lab-hover-home">Home</a>
            </div>
          </div>
        </Card>

        <Card title="Modal closed by Esc" why="Non-printing keys such as Esc are not captured.">
          <EscModal />
        </Card>

        <Card title="Dynamic IDs" why="Locators anchored on an id that changes on every load.">
          <DynamicIdButton />
        </Card>

        <Card title="Shadow DOM" why="A button inside a web component's shadow root.">
          <ShadowCounter />
        </Card>

        <Card title="File download" why="A top-level download can end session replay early.">
          <CsvDownload />
        </Card>

        <Card title="Content Security Policy" why="Same page, two CSPs: one blocks the agent, one allows it. Check the Network tab.">
          <div className="row">
            <a className="btn ghost" href="/lab/csp-blocked.html" data-testid="lab-csp-blocked">CSP blocks agent</a>
            <a className="btn ghost" href="/lab/csp-ok.html" data-testid="lab-csp-ok">CSP allows agent</a>
          </div>
        </Card>

        <Card title="Long session" why="Include Sessions With Length: click past the AUT's max steps, then check the map.">
          <ClickCounter />
        </Card>

        <Card title="Session name" why="session_name and session_description become the flow name and summary.">
          <NameSession />
        </Card>
      </div>
    </>
  );
}

function Card({ title, why, children }) {
  return (
    <div className="card">
      <h2 className="lab-title">{title}</h2>
      <p className="why">{why}</p>
      {children}
    </div>
  );
}

function DragList() {
  const [items, setItems] = useState(['Canvas tote', 'Linen shirt', 'Ceramic mug']);
  const [dragged, setDragged] = useState(null);
  const [over, setOver] = useState(null);
  const drop = target => {
    if (dragged === null || dragged === target) return;
    const next = [...items];
    const [moved] = next.splice(dragged, 1);
    next.splice(target, 0, moved);
    setItems(next); setDragged(null); setOver(null);
  };
  return (
    <ul className="dnd">
      {items.map((t, i) => (
        <li key={t} draggable data-testid={`dnd-${i + 1}`} className={over === i ? 'over' : ''}
          onDragStart={() => setDragged(i)} onDragOver={e => { e.preventDefault(); setOver(i); }} onDrop={() => drop(i)}>
          {i + 1}. {t}
        </li>
      ))}
    </ul>
  );
}

function EscModal() {
  const [open, setOpen] = useState(false);
  const input = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    input.current?.focus();
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <>
      <button data-testid="lab-modal" onClick={() => setOpen(true)}>Open modal</button>
      {open && (
        <div className="modal-bg open" role="dialog" aria-modal="true" aria-labelledby="mt">
          <div className="modal">
            <h2 id="mt" style={{ marginTop: 0 }}>Subscribe to news</h2>
            <label htmlFor="news-email">Email</label>
            <input id="news-email" ref={input} data-testid="modal-email" />
            <p className="muted">Press Esc to close, or use the button.</p>
            <button data-testid="modal-close" onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}

function DynamicIdButton() {
  const ids = useMemo(() => ({ id: 'btn-' + Math.random().toString(36).slice(2, 8), cls: 'cdk-overlay-' + Math.floor(Math.random() * 99) }), []);
  return <><button id={ids.id} className={`ghost ${ids.cls}`}>Save draft</button> <span className="muted">id changes on reload</span></>;
}

function CsvDownload() {
  const href = useMemo(() => URL.createObjectURL(new Blob(['order,total\nSO-100001,24.00\nSO-100002,58.00\n'], { type: 'text/csv' })), []);
  useEffect(() => () => URL.revokeObjectURL(href), [href]);
  return <a className="btn" href={href} download="orders.csv" data-testid="lab-download">Export to CSV</a>;
}

function ClickCounter() {
  const [n, setN] = useState(0);
  return <><button data-testid="lab-many" onClick={() => setN(c => c + 1)}>Click me</button> <span className="muted" data-testid="lab-click-count">{n} {n === 1 ? "click" : "clicks"}</span></>;
}

function NameSession() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <button data-testid="lab-name-session" onClick={() => {
        setSessionAttributes({ session_name: 'Lab walkthrough', session_description: 'Tester exercises the test lab widgets one by one.' });
        setSent(true);
      }}>Name this session "Lab walkthrough"</button>
      {sent && <p className="ok">Sent.</p>}
    </>
  );
}
