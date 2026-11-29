import TaskItem from './TaskItem';
import './TaskList.css';

export default function TaskList({ tasks, loading, onToggle, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className="task-list" aria-busy="true" aria-label="Loading tasks">
        {[0, 1, 2].map((i) => (
          <div key={i} className="skeleton" style={{ animationDelay: `${i * 0.15}s` }} />
        ))}
      </div>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task, i) => (
        <TaskItem
          key={task._id}
          task={task}
          index={i}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}