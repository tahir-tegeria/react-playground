// Example: useState
// useCounter demonstrates how to manage simple numeric state.
// Try: increment, decrement, reset — notice how each call re-renders the component.

import { useState } from "react";

const useCounter = (initial = 0) => {
  const [count, setCount] = useState(initial);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(initial);

  return { count, increment, decrement, reset };
};

export default useCounter;
