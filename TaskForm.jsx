import { useEffect, useState } from 'react';

const EMPTY = { title: '', description: '', status: 'todo', priority: 'medium', dueDate: '' };

const TaskForm = ({ editingTask, onSubmit, onCancel }) => {
  const [form, setForm] = useState(EMPTY);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description || '',
        status: editingTask.status,
        priority: editingTask.priority,
        dueDate: editingTask.dueDate ? editingTask.dueDate.slice(0, 10) : ''
      });
      setOpen(true);
    }
  }, [editingTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    await onSubmit(form, editingTask?._id);
    setForm(EMPTY);
    setOpen(false);
  };

  const handleCancel = () => {
    setForm(EMPTY);
    setOpen(false);
    onCancel();
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="mb-6 text-sm font-mono text-amber border border-amber/40 rounded px-3 py-1.5 hover:bg-amber/10 transition-colors"
      >
        + new entry
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 border border-hairline rounded-md p-4 bg-white/50 space-y-3">
      <input
        autoFocus
        placeholder="Task title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="w-full border border-hairline rounded px-3 py-2 bg-paper focus:outline-none focus:ring-2 focus:ring-amber/50"
        required
      />
      <textarea
        placeholder="Description (optional)"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        rows={2}
        className="w-full border border-hairline rounded px-3 py-2 bg-paper text-sm focus:outline-none focus:ring-2 focus:ring-amber/50"
      />
      <div className="flex flex-wrap gap-3">
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
          className="border border-hairline rounded px-2 py-1.5 text-sm bg-paper"
        >
          <option value="todo">To do</option>
          <option value="in-progress">Doing</option>
          <option value="done">Done</option>
        </select>
        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
          className="border border-hairline rounded px-2 py-1.5 text-sm bg-paper"
        >
          <option value="low">Low priority</option>
          <option value="medium">Medium priority</option>
          <option value="high">High priority</option>
        </select>
        <input
          type="date"
          value={form.dueDate}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          className="border border-hairline rounded px-2 py-1.5 text-sm bg-paper"
        />
      </div>
      <div className="flex gap-3 pt-1">
        <button type="submit" className="bg-ink text-paper rounded px-4 py-1.5 text-sm hover:bg-amber transition-colors">
          {editingTask ? 'Save changes' : 'Add task'}
        </button>
        <button type="button" onClick={handleCancel} className="text-ink-soft text-sm hover:text-ink">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
