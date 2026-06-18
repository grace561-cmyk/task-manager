import { useCallback, useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import TaskFilters from '../components/TaskFilters.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';
import { taskApi } from '../api/api.js';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [filters, setFilters] = useState({ status: 'all', priority: 'all', search: '' });
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadTasks = useCallback(async () => {
    try {
      setError('');
      const data = await taskApi.list(filters);
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Small debounce so typing in the search box doesn't fire a request per keystroke
  useEffect(() => {
    const timeout = setTimeout(loadTasks, 250);
    return () => clearTimeout(timeout);
  }, [loadTasks]);

  const handleCreateOrUpdate = async (form, id) => {
    const payload = { ...form, dueDate: form.dueDate || null };
    if (id) {
      const updated = await taskApi.update(id, payload);
      setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
      setEditingTask(null);
    } else {
      const created = await taskApi.create(payload);
      setTasks((prev) => [created, ...prev]);
    }
  };

  const handleUpdateField = async (id, payload) => {
    const updated = await taskApi.update(id, payload);
    setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
  };

  const handleDelete = async (id) => {
    await taskApi.remove(id);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-8">
        <TaskForm editingTask={editingTask} onSubmit={handleCreateOrUpdate} onCancel={() => setEditingTask(null)} />
        <TaskFilters filters={filters} onChange={setFilters} />
        {error && <p className="text-terracotta text-sm font-mono mb-4">{error}</p>}
        {loading ? (
          <p className="text-ink-soft font-mono text-sm">Loading…</p>
        ) : (
          <TaskList tasks={tasks} onUpdate={handleUpdateField} onDelete={handleDelete} onEdit={setEditingTask} />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
