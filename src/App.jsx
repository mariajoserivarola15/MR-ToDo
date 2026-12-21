import TaskList from './components/TaskList';

export default function App() {
  const tasks = [
    { id: 1, texto: 'Estudiar React', hecha: true },
    { id: 2, texto: 'Hacer las compras', hecha: false },
    { id: 3, texto: 'Sacar al perro', hecha: true },
    { id: 4, texto: 'Ir a la facultad', hecha: false },
    { id: 5, texto: 'Leer un libro', hecha: false },
  ];

  return <TaskList tasks={tasks} />;
}
