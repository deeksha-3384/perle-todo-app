import useTasks from '../hooks/useTasks';
import useReveal from '../hooks/useReveal';
import TaskForm from './TaskForm';
import FilterBar from './FilterBar';
import TaskList from './TaskList';
import EmptyState from './EmptyState';
import './TaskSection.css';
import crystal from '../assets/images/crystal-accent.png';

export default function TaskSection() {
  const {
    tasks,
    counts,
    filter,
    setFilter,
    loading,
    error,
    clearError,
    reload,
    addTask,
    editTask,
    toggleTask,
    removeTask,
  } = useTasks();

  const headRef = useReveal();
  const panelRef = useReveal();

  const percent = counts.all ? Math.round((counts.completed / counts.all) * 100) : 0;
  // If loading failed and there is nothing to show, the error banner speaks for itself
  const showEmpty = !loading && tasks.length === 0 && !(error && counts.all === 0);

  return (
    <section id="tasks" className="tasks">
        <img className="tasks__crystal" src={crystal} alt="" aria-hidden="true" />
      <div className="tasks__inner">
        <div ref={headRef} className="tasks__head">
          <div>
            <p className="eyebrow">Your collection</p>
            <h2 className="tasks__title">
              Today&rsquo;s <em>pearls</em>
            </h2>
          </div>

          <div className="progress" aria-label={`${counts.completed} of ${counts.all} tasks completed`}>
            <p className="progress__num">
              {counts.completed}
              <span>/{counts.all}</span>
            </p>
            <p className="eyebrow progress__label">Pearls collected</p>
            <span className="progress__bar">
              <span className="progress__fill" style={{ '--p': `${percent}%` }} />
            </span>
          </div>
        </div>

        <div ref={panelRef} className="panel">
          <TaskForm onAdd={addTask} />

          {error && (
            <div className="tasks__error" role="alert">
              <p>{error}</p>
              <div className="tasks__error-actions">
                <button type="button" onClick={reload}>
                  Try again
                </button>
                <button type="button" onClick={clearError} aria-label="Dismiss message">
                  &times;
                </button>
              </div>
            </div>
          )}

          <FilterBar filter={filter} onChange={setFilter} counts={counts} />

          <TaskList
            tasks={tasks}
            loading={loading}
            onToggle={toggleTask}
            onEdit={editTask}
            onDelete={removeTask}
          />

          {showEmpty && <EmptyState key={filter} filter={filter} hasTasks={counts.all > 0} />}
        </div>
      </div>
    </section>
  );
}