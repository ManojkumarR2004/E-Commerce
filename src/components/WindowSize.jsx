import { useState, useEffect } from 'react';

function WindowSize() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="component-card">
      <h2>10. Window Size (useEffect with Event Listeners)</h2>
      <p>Width: <strong>{windowSize.width}px</strong></p>
      <p>Height: <strong>{windowSize.height}px</strong></p>
      <p className="small-text">Resize your browser window to see the values change!</p>
    </div>
  );
}

export default WindowSize;