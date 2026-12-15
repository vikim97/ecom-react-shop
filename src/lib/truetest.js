// TrueTest custom session attributes (Katalon docs: "Set user session attributes").
// The agent script loads async from index.html, so retry until window.TrueTest exists.
export function setSessionAttributes(attrs) {
  let tries = 0;
  const attempt = () => {
    const tt = window.TrueTest;
    if (tt && typeof tt.setSessionAttributes === 'function') {
      tt.setSessionAttributes(attrs);
    } else if (tries++ < 20) {
      setTimeout(attempt, 500);
    }
  };
  attempt();
}
