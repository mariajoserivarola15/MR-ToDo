import { useState } from 'react';

export default function TaskForm({
  initialText = '',
  initialPriority = 'media',
  initialDate = '',
  onSave,
  buttonText = 'Guardar',
}) {
  // Un solo objeto mantiene sincronizados todos los campos controlados del formulario.
  const [form, setForm] = useState({
    text: initialText,
    priority: initialPriority,
    date: initialDate,
  });
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    // El atributo name indica qué campo se actualiza sin reemplazar los demás.
    setForm((previousForm) => ({ ...previousForm, [name]: value }));
  }

  function handleSubmit(event) {
    // Evita que el navegador recargue la página al enviar el formulario.
    event.preventDefault();
    const trimmedText = form.text.trim();

    // No se permite guardar texto vacío, solo espacios ni textos mayores a 100 caracteres.
    if (!trimmedText) {
      setError('El nombre de la tarea es obligatorio.');
      return;
    }

    if (trimmedText.length > 100) {
      setError('La tarea no puede tener más de 100 caracteres.');
      return;
    }

    setError('');
    onSave({ ...form, text: trimmedText });
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Tarea
        <input
          type="text"
          name="text"
          value={form.text}
          onChange={handleChange}
          placeholder="Nueva tarea"
        />
      </label>
      {error && <p className="error">{error}</p>}
      <label>
        Prioridad
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option value="baja">Baja</option>
          <option value="media">Media</option>
          <option value="alta">Alta</option>
        </select>
      </label>
      <label>
        Fecha
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />
      </label>
      <button type="submit">{buttonText}</button>
    </form>
  );
}
