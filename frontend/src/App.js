import './App.css';
import TaskFilter from "./components/TaskFilter";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import { useState, useEffect } from 'react';
import {getTasks, createTask, updateTask, deleteTask, toggleTaskCompletion } from './services/api';


function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all'); 
  const [editingTask, setEditingTask] = useState(null);
  
  const filteredTasks = tasks.filter(task => {
    if (filter === 'all') return true;
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const data = await getTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };
  
  useEffect(() => {
    fetchTasks();
  }, []);
  
  

  return (
    <div className="App"> 
      <h1>Task Manager</h1>
      <div className="filter-form-container">
        <TaskFilter filter={filter} setFilter={setFilter} />
      </div>
      <div className="form-container">
        <TaskForm
          onSubmit={async (task) => {
            if (editingTask) {
              await updateTask(editingTask.id, task);
              setEditingTask(null);
            } else {
              await createTask(task);
            }
            fetchTasks();
          }}
          initialData={editingTask || {}}
          onCancel={() => setEditingTask(null)}
        />
      </div>
      <div className="tasklist-container">
        <TaskList
          tasks={filteredTasks}
          onEdit={setEditingTask}
          onDelete={async (id) => {
            if (window.confirm('Are you sure you want to delete this task?')) {
              await deleteTask(id);
              fetchTasks();
            }
          }}
          onToggleCompletion={async (id) => {
            await toggleTaskCompletion(id);
            fetchTasks();
          }}
        />
      </div>
    </div>
  );
}

export default App;
