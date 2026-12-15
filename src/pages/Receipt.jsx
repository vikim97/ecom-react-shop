import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

// Opened with window.open() from Checkout and the Test lab: tests popup capture and "Link related tabs".
export default function Receipt() {
  const [params] = useSearchParams();
  const [rating, setRating] = useState('5 - Great');
  const [sent, setSent] = useState(false);

  return (
    <>
      <h1>Receipt</h1>
      <p>Order <b data-testid="receipt-order-id">{params.get('id') || '—'}</b></p>
      <p className="muted">This page opens as a popup window.</p>
      <label htmlFor="rating">Rate your order</label>
      <select id="rating" data-testid="rating" value={rating} onChange={e => setRating(e.target.value)}>
        <option>5 - Great</option><option>4</option><option>3</option><option>2</option><option>1 - Poor</option>
      </select>
      <div className="row" style={{ marginTop: 16 }}>
        <button data-testid="send-rating" onClick={() => setSent(true)}>Send rating</button>
        <button className="ghost" data-testid="close-receipt" onClick={() => window.close()}>Close</button>
      </div>
      {sent && <p className="ok" data-testid="rating-thanks">Thanks for the rating.</p>}
    </>
  );
}
