import TaskList from '../components/TaskList';

export default function TaskListPage({
  pendingTasks,
  completedTasks,
  onDelete,
  onToggle,
}) {
  return (
    <TaskList
      pendingTasks={pendingTasks}
      completedTasks={completedTasks}
      onDelete={onDelete}
      onToggle={onToggle}
    />
  );
}
