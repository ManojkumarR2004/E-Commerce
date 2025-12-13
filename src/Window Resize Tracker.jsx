import { useState, useEffect } from "react";

export default function WindowResize() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div>
        <h1>Window Resize</h1>
      <h2>Screen Width: {width}px</h2>
    </div>
  );
}
