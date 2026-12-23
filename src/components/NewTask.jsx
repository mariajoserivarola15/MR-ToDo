import TaskForm from './TaskForm';

export default function NewTask({ onAdd }) {
  return <TaskForm onSave={onAdd} buttonText="Agregar" />;
}
