import { useState } from 'react';

const STATUS_LABELS = { todo: 'To do', 'in-progress': 'Doing', done: 'Done' };
const STATUS_COLORS = { todo: 'text-ink-soft', 'in-progress': 'text-amber', done: 'text-sage' };
const PRIORITY_COLORS = { low: 'text-ink-soft', medium: 'text-amber', high: 'text-terracotta' };
const STATUS_CYCLE = { todo: 'in-progress', 'in-progress': 'done', done: 'todo' };

const TaskItem = ({ task, onUpdate, onDelete, onEdit }) => {
  const [deleting, setDeleting] = useState(false);

  const cycleStatus = () => onUpdate(task._id, { status: STATUS_CYCLE[task.status] });

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete(task._id);
  };

  return (
    <div className="flex items-start gap-4 py-4 border-b border-hairline group">
      <button
        onClick={cycleStatus}
        title="Click to move to the next status"
        className={`stamp ${STATUS_COLORS[task.status]} cursor-pointer shrink-0`}
      >
        {STATUS_LABELS[task.status]}
      </button>

      <div className="flex-1 min-w-0">
        <p className={`font-medium ${task.status === 'done' ? 'line-through text-ink-soft' : 'text-ink'}`}>
          {task.title}
        </p>
        {task.description && <p className="text-sm text-ink-soft mt-0.5">{task.description}</p>}
        <div className="flex items-center gap-3 mt-1.5 text-xs font-mono">
          <span className={PRIORITY_COLORS[task.priority]}>{task.priority} priority</span>
          {task.dueDate && (
            <span className="text-ink-soft">due {new Date(task.dueDate).toLocaleDateString()}</span>
          )}
        </div>
      </div>

      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity text-xs font-mono shrink-0">
        <button onClick={() => onEdit(task)} className="text-ink-soft hover:text-ink">
          edit
        </button>
        <button onClick={handleDelete} disabled={deleting} className="text-ink-soft hover:text-terracotta">
          {deleting ? '…' : 'delete'}
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
