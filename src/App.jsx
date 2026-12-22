import { useEffect, useState } from 'react';
import Clock from './components/Clock';
import LanguageList from './components/LanguageList';
import NewTask from './components/NewTask';
import TaskList from './components/TaskList';

export default function App() {
  // La lista se guarda en estado para que React actualice la interfaz al modificar una tarea.
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Estudiar React', completed: true },
    { id: 2, text: 'Hacer las compras', completed: false },
    { id: 3, text: 'Sacar al perro', completed: true },
    { id: 4, text: 'Ir a la facultad', completed: false },
    { id: 5, text: 'Leer un libro', completed: false },
  ]);
  // Este contador registra cuántas veces se presionó el botón para borrar.
  const [clicks, setClicks] = useState(0);

  // Los likes también se mantienen en estado para actualizarse al usar sus botones.
  const [languages, setLanguages] = useState([
    { id: 1, name: 'JavaScript', likes: 0 },
    { id: 2, name: 'Python', likes: 0 },
    { id: 3, name: 'Java', likes: 0 },
  ]);

  // Calculamos cuántas tareas siguen pendientes para reflejarlo en la pestaña.
  const pendingCount = tasks.filter((task) => !task.completed).length;

  useEffect(() => {
    document.title =
      pendingCount === 0 ? 'No hay pendientes' : `${pendingCount} tareas pendientes`;
  }, [pendingCount]);

  // Actualizan los likes sin modificar directamente el array de lenguajes.
  function likeLanguage(id) {
    setLanguages((currentLanguages) =>
      currentLanguages.map((language) =>
        language.id === id
          ? { ...language, likes: language.likes + 1 }
          : language,
      ),
    );
  }

  function resetLikes() {
    setLanguages((currentLanguages) =>
      currentLanguages.map((language) => ({ ...language, likes: 0 })),
    );
  }
  // Agrega al final una tarea nueva, pendiente y con un ID basado en la hora actual.
  function addTask(text) {
    setTasks((currentTasks) => [
      ...currentTasks,
      {
        id: Date.now(),
        text,
        completed: false,
      },
    ]);
  }

  // Quita la tarea seleccionada y actualiza el contador de borrados.
  function deleteTask(id) {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id));
    setClicks((currentClicks) => currentClicks + 1);
    console.log('delete', id);
  }

  // Cambia el estado de completada solo para la tarea que coincide con el ID.
  function toggleTask(id) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  // Los componentes reciben por props los datos que muestran y las acciones que pueden ejecutar.
  return (
    <>
      <Clock />
      <NewTask onAdd={addTask} />
      <TaskList
        tasks={tasks}
        clicks={clicks}
        onDelete={deleteTask}
        onToggle={toggleTask}
      />
      <LanguageList
        languages={languages}
        onLike={likeLanguage}
        onReset={resetLikes}
      />
    </>
  );
}
