import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

function ContextAPI() {
  const theme = useContext(ThemeContext);

  return (
    <div
      className="component-card"
      style={{
        backgroundColor: theme.bgColor,
        color: theme.textColor,
        transition: 'all 0.3s'
      }}
    >
      <h2>13. Context API</h2>
      <p>Current theme: <strong>{theme.isDark ? 'Dark' : 'Light'}</strong></p>
      <button onClick={theme.toggleTheme}>
        Toggle Theme
      </button>
      <p className="small-text">Context API shares data without prop drilling!</p>
    </div>
  );
}

export default ContextAPI;