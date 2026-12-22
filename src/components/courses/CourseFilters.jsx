import { Search } from 'lucide-react'
import { CATEGORIES, LEVELS } from '../../data/courses'
import { SORT_OPTIONS } from '../../utils/courses'

export function CourseFilters({ filters, onChange }) {
  const { query, category, level, sort } = filters
  const handleChange = ({ target }) => onChange({ [target.name]: target.value })

  return (
    <form className="filters" role="search" aria-label="Filter courses" onSubmit={(event) => event.preventDefault()}>
      <div className="filters__row">
        <label className="search-field">
          <span className="visually-hidden">Search courses</span>
          <Search size={18} aria-hidden="true" />
          <input
            type="search"
            name="query"
            value={query}
            onChange={handleChange}
            placeholder="Search by title, topic or instructor"
          />
        </label>
        <label className="select-field">
          <span>Level</span>
          <select name="level" value={level} onChange={handleChange}>
            <option value="">All levels</option>
            {LEVELS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="select-field">
          <span>Sort by</span>
          <select name="sort" value={sort} onChange={handleChange}>
            {SORT_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="chips" role="group" aria-label="Category">
        {['', ...CATEGORIES].map((option) => (
          <button
            key={option || 'all'}
            type="button"
            className="chip"
            aria-pressed={category === option}
            onClick={() => onChange({ category: option })}
          >
            {option || 'All subjects'}
          </button>
        ))}
      </div>
    </form>
  )
}
