import { useState } from 'react';

function ConditionalCSS() {
  const [status, setStatus] = useState('idle');
  const [size, setSize] = useState('medium');

  const getStatusColor = () => {
    switch (status) {
      case 'success':
        return '#10b981';
      case 'error':
        return '#ef4444';
      case 'warning':
        return '#f59e0b';
      default:
        return '#667eea';
    }
  };

  const getSizeClass = () => {
    switch (size) {
      case 'small':
        return 'padding: 0.5rem; font-size: 0.9rem;';
      case 'large':
        return 'padding: 2rem; font-size: 1.5rem;';
      default:
        return 'padding: 1rem; font-size: 1rem;';
    }
  };

  return (
    <div className="component-card">
      <h2>17. Conditional CSS & Styling</h2>

      <div
        style={{
          backgroundColor: getStatusColor(),
          color: 'white',
          borderRadius: '8px',
          textAlign: 'center',
          marginBottom: '1rem',
          ...getSizeClass().split(';').reduce((acc, style) => {
            const [key, value] = style.split(':');
            if (key && value) {
              const cssKey = key.trim().replace(/-./g, x => x[1].toUpperCase());
              acc[cssKey] = value.trim();
            }
            return acc;
          }, {})
        }}
      >
        Status: {status}
      </div>

      <div className="button-group">
        <button onClick={() => setStatus('idle')}>Idle</button>
        <button onClick={() => setStatus('success')}>Success</button>
        <button onClick={() => setStatus('error')}>Error</button>
        <button onClick={() => setStatus('warning')}>Warning</button>
      </div>

      <div className="button-group">
        <button onClick={() => setSize('small')}>Small</button>
        <button onClick={() => setSize('medium')}>Medium</button>
        <button onClick={() => setSize('large')}>Large</button>
      </div>

      <p className="small-text">Styles based on component state!</p>
    </div>
  );
}

export default ConditionalCSS;