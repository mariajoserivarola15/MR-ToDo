import Task from './Task';

export default function TaskList({ tasks }) {
  if (tasks.length === 0) {
    return <p>Sin tareas</p>;
  }

  return (
    <ul>
      {tasks.map((task) => (
        <Task key={task.id} texto={task.texto} hecha={task.hecha} />
      ))}
    </ul>
  );
}
