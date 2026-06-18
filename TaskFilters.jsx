const STATUS_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'todo', label: 'To do' },
  { value: 'in-progress', label: 'Doing' },
  { value: 'done', label: 'Done' }
];

const PRIORITY_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' }
];

const TaskFilters = ({ filters, onChange }) => {
  return (
    <div className="flex flex-wrap items-end gap-4 mb-6">
      <div>
        <label className="block text-xs font-mono uppercase tracking-wide text-ink-soft mb-1">Status</label>
        <div className="flex gap-1">
          {STATUS_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onChange({ ...filters, status: opt.value })}
              className={`px-3 py-1 text-sm rounded border transition-colors ${
                filters.status === opt.value
                  ? 'bg-ink text-paper border-ink'
                  : 'border-hairline text-ink-soft hover:border-ink'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-xs font-mono uppercase tracking-wide text-ink-soft mb-1">Priority</label>
        <div className="flex gap-1">
          {PRIORITY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => onChange({ ...filters, priority: opt.value })}
              className={`px-3 py-1 text-sm rounded border transition-colors ${
                filters.priority === opt.value
                  ? 'bg-ink text-paper border-ink'
                  : 'border-hairline text-ink-soft hover:border-ink'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 min-w-[160px]">
        <label className="block text-xs font-mono uppercase tracking-wide text-ink-soft mb-1">Search</label>
        <input
          type="text"
          placeholder="Find a task…"
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="w-full border border-hairline rounded px-3 py-1.5 text-sm bg-paper focus:outline-none focus:ring-2 focus:ring-amber/50"
        />
      </div>
    </div>
  );
};

export default TaskFilters;
