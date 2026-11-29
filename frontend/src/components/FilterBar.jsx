import './FilterBar.css';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
];

export default function FilterBar({ filter, onChange, counts }) {
  const index = FILTERS.findIndex((f) => f.id === filter);

  return (
    <div className="filter" role="group" aria-label="Filter tasks" style={{ '--index': index }}>
      <span className="filter__pill" aria-hidden="true" />
      {FILTERS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          className={`filter__btn ${filter === id ? 'is-active' : ''}`}
          aria-pressed={filter === id}
          onClick={() => onChange(id)}
        >
          {label}
          <span className="filter__count">{counts[id]}</span>
        </button>
      ))}
    </div>
  );
}