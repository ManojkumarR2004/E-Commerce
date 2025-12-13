import { useState } from 'react';

function Button({ children, variant = 'primary', ...props }) {
  return (
    <button
      style={{
        backgroundColor: variant === 'danger' ? '#ef4444' : variant === 'success' ? '#10b981' : '#667eea'
      }}
      {...props}
    >
      {children}
    </button>
  );
}

function Card({ title, children }) {
  return (
    <div style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

function Composition() {
  const [count, setCount] = useState(0);

  return (
    <div className="component-card">
      <h2>18. Component Composition</h2>

      <Card title="Reusable Button Component">
        Primary, Success, and Danger button variants created through props!
      </Card>

      <Card title="Nested Components">
        Components can contain other components to build complex UIs.
      </Card>

      <div className="button-group">
        <Button onClick={() => setCount(count + 1)}>Regular</Button>
        <Button variant="success" onClick={() => setCount(count + 1)}>Success</Button>
        <Button variant="danger" onClick={() => setCount(count - 1)}>Danger</Button>
      </div>

      <p>Count: <strong>{count}</strong></p>
      <p className="small-text">Composition enables reusability and flexibility!</p>
    </div>
  );
}

export default Composition;