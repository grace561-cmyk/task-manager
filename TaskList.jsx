import TaskItem from './TaskItem.jsx';

const TaskList = ({ tasks, onUpdate, onDelete, onEdit }) => {
  if (tasks.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="font-display text-xl text-ink-soft">Nothing here yet.</p>
        <p className="text-sm text-ink-soft mt-1">Add a task above to start your ledger.</p>
      </div>
    );
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem key={task._id} task={task} onUpdate={onUpdate} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </div>
  );
};

export default TaskList;
