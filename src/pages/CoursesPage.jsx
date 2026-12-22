import { useSearchParams } from 'react-router-dom'
import { CourseCard } from '../components/courses/CourseCard'
import { CourseFilters } from '../components/courses/CourseFilters'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'
import { courses } from '../data/courses'
import { filterCourses, sortCourses } from '../utils/courses'

// Filter names in the page mapped to short names in the URL.
const paramNames = { query: 'q', category: 'subject', level: 'level', sort: 'sort' }

export function CoursesPage() {
  // Filters live in the URL, so a filtered list can be refreshed or shared.
  const [searchParams, setSearchParams] = useSearchParams()

  const filters = {
    query: searchParams.get('q') ?? '',
    category: searchParams.get('subject') ?? '',
    level: searchParams.get('level') ?? '',
    sort: searchParams.get('sort') ?? 'title',
  }

  const handleChange = (changes) => {
    const next = new URLSearchParams(searchParams)
    Object.entries(changes).forEach(([name, value]) => {
      if (value) next.set(paramNames[name], value)
      else next.delete(paramNames[name])
    })
    setSearchParams(next, { replace: true })
  }

  const clearFilters = () => handleChange({ query: '', category: '', level: '' })

  const visibleCourses = sortCourses(filterCourses(courses, filters), filters.sort)
  const hasFilters = Boolean(filters.query || filters.category || filters.level)

  return (
    <>
      <title>Courses | EduFlow</title>
      <PageHeader title="Courses">
        Short, focused courses in computing, mathematics and design. Enroll to track your progress module by module.
      </PageHeader>
      <CourseFilters filters={filters} onChange={handleChange} />
      <div className="results-bar">
        <p role="status">
          {visibleCourses.length} {visibleCourses.length === 1 ? 'course' : 'courses'}
        </p>
        {hasFilters && (
          <button type="button" className="text-link" onClick={clearFilters}>
            Clear filters
          </button>
        )}
      </div>
      {visibleCourses.length > 0 ? (
        <div className="course-grid">
          {visibleCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <EmptyState title="No courses match" action={<Button onClick={clearFilters}>Clear filters</Button>}>
          Try a shorter search, another subject or a different level.
        </EmptyState>
      )}
    </>
  )
}
