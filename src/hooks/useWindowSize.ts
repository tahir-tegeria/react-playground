// Example: useEffect + event listeners
// useWindowSize shows how to run side effects and clean them up.
// The return () => ... inside useEffect is the cleanup — it removes the listener when the component unmounts.

import { useState, useEffect } from "react";

const useWindowSize = () => {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener("resize", handleResize);

    // Cleanup: remove the listener when the component using this hook unmounts
    return () => window.removeEventListener("resize", handleResize);
  }, []); // Empty array = run once on mount

  return size;
};

export default useWindowSize;
