import { Link } from 'react-router-dom';
import Task from './Task';

export default function TaskList({
  pendingTasks,
  completedTasks,
  onDelete,
  onToggle,
}) {
  // Se presentan por separado las tareas pendientes y las completadas.
  const taskGroups = [
    {
      title: 'TAREAS PENDIENTES',
      tasks: pendingTasks,
      completed: false,
      emptyMessage: 'No hay tareas pendientes',
    },
    {
      title: 'TAREAS COMPLETADAS',
      tasks: completedTasks,
      completed: true,
      emptyMessage: 'No hay tareas completadas',
    },
  ];

  return (
    <>
      <Link to="/tareas/nueva">Nueva tarea</Link>
      {taskGroups.map((group) => (
        <section key={group.title}>
          <h2>{group.title}</h2>
          {group.tasks.length === 0 ? (
            <p>{group.emptyMessage}</p>
          ) : (
            <ul>
              {group.tasks.map((task) => (
                <Task
                  key={task.id}
                  id={task.id}
                  text={task.text}
                  priority={task.priority}
                  date={task.date}
                  completed={group.completed}
                  onDelete={() => onDelete(task.id)}
                  onToggle={() => onToggle(task.id)}
                />
              ))}
            </ul>
          )}
        </section>
      ))}
    </>
  );
}
