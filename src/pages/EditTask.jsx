import { useNavigate, useParams } from 'react-router-dom';
import TaskForm from '../components/TaskForm';

export default function EditTask({ tasks, onEdit }) {
  const { id } = useParams();
  // Se obtiene la tarea desde el ID de la URL antes de cargar sus datos en el formulario.
  const task = tasks.find((item) => item.id === Number(id));
  const navigate = useNavigate();

  if (!task) {
    return <p>No existe esa tarea.</p>;
  }

  function saveTask(taskData) {
    onEdit(task.id, taskData);
    navigate(`/tareas/${task.id}`);
  }

  return (
    <TaskForm
      key={task.id}
      initialText={task.text}
      initialPriority={task.priority}
      initialDate={task.date}
      onSave={saveTask}
    />
  );
}
