import { useNavigate } from 'react-router-dom';
import NewTask from '../components/NewTask';

export default function NewTaskPage({ onAdd }) {
  const navigate = useNavigate();

  // Al guardar, delega la creación a App y vuelve a la lista principal.
  function saveNewTask(taskData) {
    onAdd(taskData);
    navigate('/');
  }

  return <NewTask onAdd={saveNewTask} />;
}
