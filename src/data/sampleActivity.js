import { addDays, toDateInputValue } from '../utils/dates'

// Sample progress shown on a first visit so the dashboard is not blank. Every
// record carries isSample, which the interface labels and can remove in one click.

const daysAgo = (days, hour = 17) => {
  const date = addDays(new Date(), -days)
  date.setHours(hour, 20, 0, 0)
  // An evening hour today could still be in the future.
  return new Date(Math.min(date.getTime(), Date.now())).toISOString()
}

const sampleEnrollments = [
  { courseId: 'react-applications', enrolledDaysAgo: 13, completedDaysAgo: [11, 7, 1] },
  { courseId: 'data-structures-algorithms', enrolledDaysAgo: 12, completedDaysAgo: [9, 4] },
  { courseId: 'probability-statistics', enrolledDaysAgo: 12, completedDaysAgo: [10, 8, 5, 2] },
]

export function createSampleState() {
  const enrollments = sampleEnrollments.map(({ courseId, enrolledDaysAgo, completedDaysAgo }) => ({
    courseId,
    enrolledAt: daysAgo(enrolledDaysAgo, 10),
    isSample: true,
    completed: completedDaysAgo.map((days, index) => ({
      moduleId: `${courseId}-m${index + 1}`,
      at: daysAgo(days),
      isSample: true,
    })),
  }))

  const activity = enrollments
    .flatMap(({ courseId, enrolledAt, completed }) => [
      { id: `sample-${courseId}`, type: 'enrolled', courseId, at: enrolledAt, isSample: true },
      ...completed.map(({ moduleId, at }) => ({
        id: `sample-${moduleId}`,
        type: 'completed',
        courseId,
        moduleId,
        at,
        isSample: true,
      })),
    ])
    .sort((a, b) => b.at.localeCompare(a.at))

  const dueIn = (days) => toDateInputValue(addDays(new Date(), days))

  const tasks = [
    { id: 'sample-task-1', title: 'Write the project report', courseId: 'react-applications', due: dueIn(2) },
    { id: 'sample-task-2', title: 'Practise tree traversal questions', courseId: 'data-structures-algorithms', due: dueIn(4) },
    { id: 'sample-task-3', title: 'Revise confidence intervals', courseId: 'probability-statistics', due: dueIn(7) },
  ].map((task) => ({ ...task, isDone: false, isSample: true }))

  return {
    enrollments,
    savedIds: ['machine-learning', 'interface-design'],
    sampleSavedIds: ['machine-learning', 'interface-design'],
    tasks,
    activity,
  }
}
