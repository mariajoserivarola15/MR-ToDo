import { Link } from 'react-router-dom';

export default function Task({
  id,
  text,
  priority,
  date,
  completed,
  onDelete,
  onToggle,
}) {
  return (
    <li
      style={{
        color: completed ? 'green' : 'inherit',
        textDecoration: completed ? 'line-through' : 'none',
      }}
    >
      <input type="checkbox" checked={completed} onChange={onToggle} />
      <span>
        <Link to={`/tareas/${id}`}>{text}</Link>
        {(priority || date) && (
          <small>
            {priority && ` · Prioridad: ${priority}`}
            {date && ` · Fecha: ${date}`}
          </small>
        )}
      </span>
      <button onClick={onDelete}>Borrar</button>
    </li>
  );
}
