import { useRef } from 'react';

function RefHook() {
  const inputRef = useRef(null);
  const countRef = useRef(0);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const incrementRef = () => {
    countRef.current += 1;
    alert(`Ref count (not in state): ${countRef.current}`);
  };

  const clearInput = () => {
    inputRef.current.value = '';
  };

  return (
    <div className="component-card">
      <h2>15. useRef Hook</h2>

      <div className="input-group">
        <input
          ref={inputRef}
          type="text"
          placeholder="Focus me with button"
          className="input"
        />
      </div>

      <div className="button-group">
        <button onClick={focusInput}>Focus Input</button>
        <button onClick={clearInput}>Clear Input</button>
        <button onClick={incrementRef}>Increment Ref</button>
      </div>

      <p className="small-text">
        useRef accesses DOM directly and persists without re-render!
      </p>
    </div>
  );
}

export default RefHook;
