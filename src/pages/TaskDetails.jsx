import { Link, useParams } from 'react-router-dom';

export default function TaskDetails({ tasks }) {
  const { id } = useParams();
  // Los parámetros de la URL son texto; se convierten para compararlos con el ID numérico.
  const task = tasks.find((item) => item.id === Number(id));

  // La ruta también puede recibir un ID que no pertenezca a ninguna tarea.
  if (!task) {
    return <p>No existe esa tarea.</p>;
  }

  return (
    <article>
      <h2>{task.text}</h2>
      {task.priority && <p>Prioridad: {task.priority}</p>}
      {task.date && <p>Fecha: {task.date}</p>}
      <Link to="editar">Editar</Link>
    </article>
  );
}
