import { LEVELS, courses } from '../data/courses'
import { instructors } from '../data/instructors'

export const SORT_OPTIONS = [
  { value: 'title', label: 'Title, A to Z' },
  { value: 'shortest', label: 'Shortest first' },
  { value: 'longest', label: 'Longest first' },
  { value: 'easiest', label: 'Easiest first' },
]

export const findCourse = (courseId) => courses.find(({ id }) => id === courseId)

export const findInstructor = (instructorId) => instructors.find(({ id }) => id === instructorId)

export const getCourseMinutes = ({ modules }) =>
  modules.reduce((total, { minutes }) => total + minutes, 0)

export const formatDuration = (minutes) => {
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  if (hours === 0) return `${rest} min`
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}

const getSearchText = (course) => {
  const { title, summary, category, level, instructorId, modules } = course
  const moduleText = modules.flatMap(({ title: moduleTitle, topics }) => [moduleTitle, ...topics])
  return [title, summary, category, level, findInstructor(instructorId)?.name, ...moduleText]
    .join(' ')
    .toLowerCase()
}

// Every word must match somewhere, so "react state" finds the React course.
export const filterCourses = (list, { query = '', category = '', level = '' }) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return list.filter((course) => {
    const text = getSearchText(course)
    return (
      (!category || course.category === category) &&
      (!level || course.level === level) &&
      words.every((word) => text.includes(word))
    )
  })
}

const comparators = {
  title: (a, b) => a.title.localeCompare(b.title),
  shortest: (a, b) => getCourseMinutes(a) - getCourseMinutes(b),
  longest: (a, b) => getCourseMinutes(b) - getCourseMinutes(a),
  easiest: (a, b) =>
    LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.title.localeCompare(b.title),
}

export const sortCourses = (list, sortKey) =>
  [...list].sort(comparators[sortKey] ?? comparators.title)
