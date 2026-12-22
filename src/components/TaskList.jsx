import Task from './Task';

export default function TaskList({ tasks, clicks, onDelete, onToggle }) {
  const taskGroups = [
    {
      title: 'TAREAS PENDIENTES',
      tasks: tasks.filter((task) => !task.completed),
      emptyMessage: 'No hay tareas pendientes',
    },
    {
      title: 'TAREAS COMPLETADAS',
      tasks: tasks.filter((task) => task.completed),
      emptyMessage: 'No hay tareas completadas',
    },
  ];

  return (
    <>
      <p>{clicks} clicks on Delete</p>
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
                  text={task.text}
                  completed={task.completed}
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
