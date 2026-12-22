import { LEVELS, courses } from '../data/courses'
import { findCourse, getCourseMinutes } from './courses'
import { addDays, toDateInputValue } from './dates'

export const getProgress = (course, enrollment) => {
  const completedIds = new Set(enrollment?.completed.map(({ moduleId }) => moduleId))
  const doneModules = course.modules.filter(({ id }) => completedIds.has(id))
  const total = course.modules.length
  const minutesDone = getCourseMinutes({ modules: doneModules })

  return {
    done: doneModules.length,
    total,
    percent: Math.round((doneModules.length / total) * 100),
    minutesDone,
    minutesLeft: getCourseMinutes(course) - minutesDone,
    nextModule: course.modules.find(({ id }) => !completedIds.has(id)),
    isComplete: doneModules.length === total,
    completedIds,
  }
}

// Joins each enrolment to its course and progress for display.
export const getEnrolledCourses = (enrollments) =>
  enrollments.map((enrollment) => {
    const course = findCourse(enrollment.courseId)
    return { course, enrollment, progress: getProgress(course, enrollment) }
  })

export const getTotals = (enrolledCourses) => {
  const totals = enrolledCourses.reduce(
    (sum, { progress }) => ({
      done: sum.done + progress.done,
      total: sum.total + progress.total,
      minutes: sum.minutes + progress.minutesDone,
    }),
    { done: 0, total: 0, minutes: 0 },
  )
  return {
    ...totals,
    percent: totals.total === 0 ? 0 : Math.round((totals.done / totals.total) * 100),
    completedCourses: enrolledCourses.filter(({ progress }) => progress.isComplete).length,
  }
}

const getLastTouched = ({ enrolledAt, completed }) =>
  completed.reduce((latest, { at }) => (at > latest ? at : latest), enrolledAt)

// The unfinished course the student worked on most recently.
export const getCurrentCourse = (enrolledCourses) =>
  enrolledCourses
    .filter(({ progress }) => !progress.isComplete)
    .sort((a, b) => getLastTouched(b.enrollment).localeCompare(getLastTouched(a.enrollment)))[0]

// Minutes of completed modules per calendar day, oldest day first.
export const getStudyDays = (enrollments, dayCount = 14) => {
  const minutesByDay = {}
  enrollments.forEach(({ courseId, completed }) => {
    const { modules } = findCourse(courseId)
    completed.forEach(({ moduleId, at }) => {
      const day = toDateInputValue(new Date(at))
      const minutes = modules.find(({ id }) => id === moduleId)?.minutes ?? 0
      minutesByDay[day] = (minutesByDay[day] ?? 0) + minutes
    })
  })

  return Array.from({ length: dayCount }, (_, index) => {
    const date = addDays(new Date(), index - dayCount + 1)
    return { date, minutes: minutesByDay[toDateInputValue(date)] ?? 0 }
  })
}

// Courses the student has not joined. A course in a subject they already study
// ranks first when it is at the same level or higher, so it moves them forward.
export const getRecommendations = (enrollments, limit = 3) => {
  const enrolledIds = enrollments.map(({ courseId }) => courseId)
  const enrolled = enrolledIds.map(findCourse)

  return courses
    .filter(({ id }) => !enrolledIds.includes(id))
    .map((course) => {
      const related = enrolled.find(({ category }) => category === course.category)
      const level = LEVELS.indexOf(course.level)
      const isStepForward = related && level >= LEVELS.indexOf(related.level)
      return {
        course,
        score: (related ? 5 : 0) + (isStepForward ? 5 : 0) - level,
        reason: related ? `Because you are taking ${related.title}` : `A new subject for you: ${course.category}`,
      }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
}
