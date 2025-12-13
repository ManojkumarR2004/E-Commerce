import { useState } from 'react';

function EventHandling() {
  const [event, setEvent] = useState('Waiting for event...');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleClick = (e) => {
    setEvent(`Button clicked at ${e.clientX}, ${e.clientY}`);
  };

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleKeyDown = (e) => {
    setEvent(`Key pressed: ${e.key}`);
  };

  const handleChange = (e) => {
    setEvent(`Input changed: ${e.target.value}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setEvent('Form submitted (default prevented)');
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Event Handling</h2>

      <button 
        onClick={handleClick}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 mb-4"
      >
        Click Me
      </button>

      <div
        onMouseMove={handleMouseMove}
        className="border-2 border-dashed border-purple-500 p-4 my-4 h-24 rounded"
      >
        <p className="text-sm">Mouse Position: {mousePos.x}, {mousePos.y}</p>
      </div>

      <input
        type="text"
        onKeyDown={handleKeyDown}
        onChange={handleChange}
        placeholder="Type something..."
        className="border border-gray-300 px-3 py-2 rounded w-full mb-4"
      />

      <div className="mb-4">
        <button 
          type="button"
          onClick={handleSubmit}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Submit Form
        </button>
      </div>

      <p className="text-lg"><strong>Event:</strong> {event}</p>
    </div>
  );
}

export default EventHandling;