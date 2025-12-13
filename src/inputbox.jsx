import { useState } from "react";
export default function LivePreview() {
  const [text, setText] = useState("");

  return (
    <div>
        <h1>Live Preview</h1>
      <input
        type="text"
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
      />

      <h3>Preview: {text}</h3>
    </div>
  );
}