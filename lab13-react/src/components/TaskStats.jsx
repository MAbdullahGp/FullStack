import { useTasks } from '../context/tasksContext';
import { useToast } from '../context/toastContext';
import Button from './ui/Button';

function TaskStats() {
  const { tasks, clearCompleted } = useTasks();
  const { showToast } = useToast();

  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  const pending = total - done;
  const high = tasks.filter((t) => t.priority === 'high').length;
  const medium = tasks.filter((t) => t.priority === 'medium').length;
  const low = tasks.filter((t) => t.priority === 'low').length;

  const handleClear = () => {
    clearCompleted();
    showToast('Cleared completed tasks');
  };

  return (
    <section className="task-stats card" aria-label="Task statistics">
      <div className="stats-row">
        <span>
          <strong>Total:</strong> {total}
        </span>
        <span>
          <strong>Done:</strong> {done}
        </span>
        <span>
          <strong>Pending:</strong> {pending}
        </span>
        <span className="stats-divider" aria-hidden="true">|</span>
        <span className="badge priority-high">High: {high}</span>
        <span className="badge priority-medium">Medium: {medium}</span>
        <span className="badge priority-low">Low: {low}</span>
      </div>
      {done > 0 && (
        <Button variant="ghost" onClick={handleClear}>
          Clear completed ({done})
        </Button>
      )}
    </section>
  );
}

export default TaskStats;
