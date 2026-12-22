import { createSampleState } from '../data/sampleActivity'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { LearningContext } from './learning-context'

const MAX_ACTIVITY = 40

const createActivity = (type, details) => ({
  id: crypto.randomUUID(),
  type,
  at: new Date().toISOString(),
  ...details,
})

const withActivity = (state, entry) => ({
  ...state,
  activity: [entry, ...state.activity].slice(0, MAX_ACTIVITY),
})

// Holds everything the student does: enrolments, saved courses, tasks and the
// activity feed. Components read it with the useLearning hook.
export function LearningProvider({ children }) {
  const [state, setState] = useLocalStorage('eduflow:learning', createSampleState)
  const { enrollments, savedIds, sampleSavedIds, tasks, activity } = state

  const getEnrollment = (courseId) => enrollments.find((item) => item.courseId === courseId)

  const isSaved = (courseId) => savedIds.includes(courseId)

  const enroll = (courseId) => {
    if (getEnrollment(courseId)) return
    const entry = createActivity('enrolled', { courseId })
    setState((current) =>
      withActivity(
        {
          ...current,
          enrollments: [...current.enrollments, { courseId, enrolledAt: entry.at, completed: [] }],
        },
        entry,
      ),
    )
  }

  const leaveCourse = (courseId) => {
    const entry = createActivity('left', { courseId })
    setState((current) =>
      withActivity(
        {
          ...current,
          enrollments: current.enrollments.filter((item) => item.courseId !== courseId),
        },
        entry,
      ),
    )
  }

  const restoreEnrollment = (enrollment) => {
    const { courseId } = enrollment
    setState((current) => {
      const leftEntry = current.activity.find((item) => item.type === 'left' && item.courseId === courseId)
      return {
        ...current,
        enrollments: [...current.enrollments.filter((item) => item.courseId !== courseId), enrollment],
        activity: current.activity.filter((item) => item !== leftEntry),
      }
    })
  }

  // The toggles read from "current" rather than this render's state, because an
  // Undo button may call them after the state has moved on.
  const toggleModule = (courseId, moduleId) => {
    const entry = createActivity('completed', { courseId, moduleId })
    setState((current) => {
      const enrollment = current.enrollments.find((item) => item.courseId === courseId)
      if (!enrollment) return current

      const isDone = enrollment.completed.some((item) => item.moduleId === moduleId)
      const completed = isDone
        ? enrollment.completed.filter((item) => item.moduleId !== moduleId)
        : [...enrollment.completed, { moduleId, at: entry.at }]
      const next = {
        ...current,
        enrollments: current.enrollments.map((item) =>
          item.courseId === courseId ? { ...item, completed } : item,
        ),
      }
      return isDone
        ? { ...next, activity: next.activity.filter((item) => item.moduleId !== moduleId) }
        : withActivity(next, entry)
    })
  }

  const toggleSaved = (courseId) => {
    const entry = createActivity('saved', { courseId })
    setState((current) => {
      const withoutCourse = {
        ...current,
        savedIds: current.savedIds.filter((id) => id !== courseId),
        sampleSavedIds: current.sampleSavedIds.filter((id) => id !== courseId),
        activity: current.activity.filter((item) => !(item.type === 'saved' && item.courseId === courseId)),
      }
      return current.savedIds.includes(courseId)
        ? withoutCourse
        : withActivity({ ...withoutCourse, savedIds: [courseId, ...withoutCourse.savedIds] }, entry)
    })
  }

  const addTask = ({ title, courseId, due }) => {
    const task = { id: crypto.randomUUID(), title: title.trim(), courseId, due, isDone: false }
    setState((current) => ({ ...current, tasks: [...current.tasks, task] }))
  }

  const toggleTask = (taskId) =>
    setState((current) => ({
      ...current,
      tasks: current.tasks.map((task) => (task.id === taskId ? { ...task, isDone: !task.isDone } : task)),
    }))

  const removeTask = (taskId) =>
    setState((current) => ({ ...current, tasks: current.tasks.filter(({ id }) => id !== taskId) }))

  const restoreTask = (task) => setState((current) => ({ ...current, tasks: [...current.tasks, task] }))

  // Removes sample records but keeps a sample course if the student has since
  // completed modules in it.
  const clearSampleData = () =>
    setState((current) => ({
      savedIds: current.savedIds.filter((id) => !current.sampleSavedIds.includes(id)),
      sampleSavedIds: [],
      tasks: current.tasks.filter(({ isSample }) => !isSample),
      activity: current.activity.filter(({ isSample }) => !isSample),
      enrollments: current.enrollments
        .map((item) => ({ ...item, completed: item.completed.filter(({ isSample }) => !isSample) }))
        .filter(({ isSample, completed }) => !isSample || completed.length > 0)
        .map((item) => ({ ...item, isSample: false })),
    }))

  const hasSampleData =
    sampleSavedIds.length > 0 || [...enrollments, ...tasks, ...activity].some(({ isSample }) => isSample)

  const value = {
    enrollments,
    savedIds,
    tasks,
    activity,
    hasSampleData,
    getEnrollment,
    isSaved,
    enroll,
    leaveCourse,
    restoreEnrollment,
    toggleModule,
    toggleSaved,
    addTask,
    toggleTask,
    removeTask,
    restoreTask,
    clearSampleData,
  }

  return <LearningContext value={value}>{children}</LearningContext>
}
