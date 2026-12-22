export default function Task({ text, completed, onDelete, onToggle }) {
  return (
    <li
      style={{
        color: completed ? 'green' : 'inherit',
        textDecoration: completed ? 'line-through' : 'none',
      }}
    >
      <input type="checkbox" checked={completed} onChange={onToggle} />
      {text}
      <button onClick={onDelete}>Borrar</button>
    </li>
  );
}
