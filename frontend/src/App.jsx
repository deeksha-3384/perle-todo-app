import { useState } from 'react';
import useTasks from './hooks/useTasks';

export default function App() {
  const t = useTasks();
  const [title, setTitle] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      await t.addTask(title);
      setTitle('');
    } catch {
      /* error is shown below */
    }
  };

  return (
    <div style={{ padding: 24, fontFamily: 'sans-serif' }}>
      <h1>Connection test</h1>
      <form onSubmit={submit}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="New task" />
        <button>Add</button>
      </form>

      {t.error && <p style={{ color: 'crimson' }}>{t.error}</p>}
      {t.loading && <p>Loading...</p>}

      <p>
        {['all', 'active', 'completed'].map((f) => (
          <button key={f} onClick={() => t.setFilter(f)} disabled={t.filter === f}>
            {f} ({t.counts[f]})
          </button>
        ))}
      </p>

      <ul>
        {t.tasks.map((task) => (
          <li key={task._id}>
            <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
              {task.title}
            </span>{' '}
            <button onClick={() => t.toggleTask(task._id)}>toggle</button>
            <button
              onClick={() => {
                const next = prompt('Edit task', task.title);
                if (next) t.editTask(task._id, next).catch(() => {});
              }}
            >
              edit
            </button>
            <button onClick={() => t.removeTask(task._id)}>delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}