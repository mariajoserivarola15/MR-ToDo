import { useState } from 'react';

export default function NewTask({ onAdd }) {
  const [text, setText] = useState('');

  function handleAdd() {
    const trimmedText = text.trim();

    if (trimmedText) {
      onAdd(trimmedText);
      setText('');
    }
  }

  return (
    <>
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Nueva tarea"
        aria-label="Nueva tarea"
      />
      <button onClick={handleAdd}>Agregar</button>
    </>
  );
}
