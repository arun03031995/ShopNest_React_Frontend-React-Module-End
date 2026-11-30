import { capitalize } from '../utils/format';

export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <div className="filter" role="group" aria-label="Filter by category">
      {['all', ...categories].map((cat) => (
        <button
          key={cat}
          className={`chip ${selected === cat ? 'chip--active' : ''}`}
          aria-pressed={selected === cat}
          onClick={() => onSelect(cat)}
        >
          {capitalize(cat)}
        </button>
      ))}
    </div>
  );
}
