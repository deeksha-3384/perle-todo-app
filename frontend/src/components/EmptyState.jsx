import pearlShell from '../assets/images/pearl-shell.png';
import './EmptyState.css';

const COPY = {
  empty: {
    title: 'Your collection is',
    accent: 'empty',
    text: 'Add your first task above and watch it become a pearl.',
  },
  active: {
    title: 'Every pearl is',
    accent: 'gathered',
    text: 'Nothing left to do. Enjoy the calm.',
  },
  completed: {
    title: 'No pearls',
    accent: 'collected yet',
    text: 'Complete a task and it will shimmer its way here.',
  },
};

export default function EmptyState({ filter, hasTasks }) {
  let key = 'empty';
  if (filter === 'active' && hasTasks) key = 'active';
  if (filter === 'completed') key = 'completed';
  const { title, accent, text } = COPY[key];

  return (
    <div className="empty">
      <img className="empty__img" src={pearlShell} alt="" />
      <h3>
        {title} <em>{accent}</em>
      </h3>
      <p>{text}</p>
    </div>
  );
}