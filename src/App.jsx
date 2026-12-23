import { useEffect, useState } from 'react';
import Clock from './components/Clock';
import LanguageList from './components/LanguageList';
import { useCounter } from './hooks/useCounter';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Route, Routes } from 'react-router-dom';
import EditTask from './pages/EditTask';
import NewTaskPage from './pages/NewTaskPage';
import NotFound from './pages/NotFound';
import TaskDetails from './pages/TaskDetails';
import TaskListPage from './pages/TaskListPage';

function getInitialTaskLists() {
  const savedTasks = localStorage.getItem('tasks');

  if (savedTasks === null) {
    return {
      pending: [
        { id: 2, text: 'Hacer las compras' },
        { id: 3, text: 'Sacar al perro' },
      ],
      completed: [{ id: 1, text: 'Estudiar React' }],
    };
  }

  // Si hay datos del formato anterior, se separan en listas y se quita el campo completed.
  const previousTasks = JSON.parse(savedTasks);

  function removeCompletedField(task) {
    const taskWithoutCompleted = { ...task };
    delete taskWithoutCompleted.completed;
    return taskWithoutCompleted;
  }

  return {
    pending: previousTasks
      .filter((task) => !task.completed)
      .map(removeCompletedField),
    completed: previousTasks
      .filter((task) => task.completed)
      .map(removeCompletedField),
  };
}

export default function App() {
  // Las tareas se guardan en dos listas y se conservan al recargar la página.
  const [taskLists, setTaskLists] = useLocalStorage(
    'taskLists',
    getInitialTaskLists,
  );
  const { value: clicks, increment: countDelete } = useCounter();
  const [languages, setLanguages] = useState([
    { id: 1, name: 'JavaScript', likes: 0 },
    { id: 2, name: 'Python', likes: 0 },
    { id: 3, name: 'Java', likes: 0 },
  ]);

  // El título muestra cuántas tareas todavía están pendientes.
  const pendingCount = taskLists.pending.length;

  // El título se actualiza cada vez que cambia la cantidad de tareas pendientes.
  useEffect(() => {
    document.title =
      pendingCount === 0 ? 'No hay pendientes' : `${pendingCount} tareas pendientes`;
  }, [pendingCount]);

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

  // Las tareas nuevas siempre se agregan a la lista de pendientes.
  function addTask(taskData) {
    setTaskLists((currentLists) => ({
      ...currentLists,
      pending: [...currentLists.pending, { ...taskData, id: Date.now() }],
    }));
  }

  function editTask(id, taskData) {
    // Se busca en ambas listas para mantener la tarea en su estado actual.
    setTaskLists((currentLists) => ({
      pending: currentLists.pending.map((task) =>
        task.id === id ? { ...task, ...taskData } : task,
      ),
      completed: currentLists.completed.map((task) =>
        task.id === id ? { ...task, ...taskData } : task,
      ),
    }));
  }

  // Elimina la tarea de cualquiera de las dos listas.
  function deleteTask(id) {
    // Si se cancela la confirmación, la lista no se modifica.
    if (!window.confirm('¿Seguro que querés borrar esta tarea?')) {
      return;
    }

    setTaskLists((currentLists) => ({
      pending: currentLists.pending.filter((task) => task.id !== id),
      completed: currentLists.completed.filter((task) => task.id !== id),
    }));
    countDelete();
    console.log('delete', id);
  }

  // Mueve la tarea a la otra lista; el estado se define por dónde está guardada.
  function toggleTask(id) {
    const pendingTask = taskLists.pending.find((task) => task.id === id);

    if (pendingTask) {
      setTaskLists((currentLists) => ({
        pending: currentLists.pending.filter((task) => task.id !== id),
        completed: [...currentLists.completed, pendingTask],
      }));
      return;
    }

    const completedTask = taskLists.completed.find((task) => task.id === id);

    if (completedTask) {
      setTaskLists((currentLists) => ({
        pending: [...currentLists.pending, completedTask],
        completed: currentLists.completed.filter((task) => task.id !== id),
      }));
    }
  }

  const taskList = (
    <TaskListPage
      pendingTasks={taskLists.pending}
      completedTasks={taskLists.completed}
      onDelete={deleteTask}
      onToggle={toggleTask}
    />
  );
  // El detalle y la edición buscan tareas sin importar en qué lista estén.
  const allTasks = [...taskLists.pending, ...taskLists.completed];

  // Borra la clave vieja después de migrar los datos a "taskLists".
  useEffect(() => {
    localStorage.removeItem('tasks');
  }, []);

  return (
    <>
      <div hidden>
        <Clock />
        <p>{clicks} clicks on Delete</p>
        <LanguageList
          languages={languages}
          onLike={likeLanguage}
          onReset={resetLikes}
        />
      </div>
      {/* Cada URL muestra su página; el comodín atiende las rutas no definidas. */}
      <Routes>
        <Route path="/" element={taskList} />
        <Route
          path="/tareas/nueva"
          element={<NewTaskPage onAdd={addTask} />}
        />
        <Route
          path="/tareas/:id"
          element={<TaskDetails tasks={allTasks} />}
        />
        <Route
          path="/tareas/:id/editar"
          element={<EditTask tasks={allTasks} onEdit={editTask} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}



