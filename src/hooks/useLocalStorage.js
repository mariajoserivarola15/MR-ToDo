import { useEffect, useState } from 'react';

export function useLocalStorage(key, initialValue) {
  // La función de inicialización lee el valor guardado una sola vez al montar.
  const [value, setValue] = useState(() => {
    const savedValue = localStorage.getItem(key);
    if (savedValue !== null) {
      return JSON.parse(savedValue);
    }

    return typeof initialValue === 'function' ? initialValue() : initialValue;
  });

  // Los cambios de estado se convierten a texto JSON y se guardan en el navegador.
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
