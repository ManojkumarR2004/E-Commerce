import { useState, useCallback } from 'react';

function AdvancedState() {
  const [user, setUser] = useState({
    name: 'John',
    email: 'john@example.com',
    preferences: {
      notifications: true,
      darkMode: false
    }
  }); 

  const updateUserName = useCallback((newName) => {
    setUser(prevUser => ({
      ...prevUser,
      name: newName

    }));
  }, []);

  const toggleNotifications = useCallback(() => {
    setUser(prevUser => ({
      ...prevUser,
      preferences: {
        ...prevUser.preferences,
        notifications: !prevUser.preferences.notifications
      }
    }));
  }, []);

  const toggleDarkMode = useCallback(() => {
    setUser(prevUser => ({
      ...prevUser,
      preferences: {
        ...prevUser.preferences,
        darkMode: !prevUser.preferences.darkMode
      }
    }));
  }, []);

  return (
    <div className="component-card">
      <h2>Advanced State Management</h2>

      <div style={{ textAlign: 'left', marginBottom: '1rem' }}>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Notifications:</strong> {user.preferences.notifications ? 'On' : 'Off'}</p>
        <p><strong>Dark Mode:</strong> {user.preferences.darkMode ? 'On' : 'Off'}</p>
      </div>

      <input
        type="text"
        value={user.name}
        onChange={(e) => updateUserName(e.target.value)}
        className="input"
      />

      <div className="button-group">
        <button onClick={toggleNotifications}>
          Notifications: {user.preferences.notifications ? 'On' : 'Off'}
        </button>
        <button onClick={toggleDarkMode}>
          Dark Mode: {user.preferences.darkMode ? 'On' : 'Off'}
        </button>
      </div>

      <p className="small-text">Complex nested state with immutable updates!</p>
    </div>
  );
}

export default AdvancedState;