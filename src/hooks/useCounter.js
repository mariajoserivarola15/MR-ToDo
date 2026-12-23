import { useState } from 'react';

export function useCounter(initialValue = 0) {
  const [value, setValue] = useState(initialValue);

  function increment() {
    setValue((currentValue) => currentValue + 1);
  }

  function reset() {
    setValue(initialValue);
  }

  return { value, increment, reset };
}
