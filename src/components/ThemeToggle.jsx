import useLocalStorage from '../hooks/useLocalStorage';

function ThemeToggle() {
  const [theme, setTheme] = useLocalStorage('theme', 'light');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="component-card" style={{
      backgroundColor: theme === 'dark' ? '#333' : '#f0f0f0',
      color: theme === 'dark' ? '#fff' : '#000',
      transition: 'all 0.3s'
    }}>
      <h2>7. Theme Toggle (Custom Hook)</h2>
      <p>Current theme: <strong>{theme}</strong></p>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
      <p className="small-text">Theme is saved in localStorage!</p>
    </div>
  );
}

export default ThemeToggle;