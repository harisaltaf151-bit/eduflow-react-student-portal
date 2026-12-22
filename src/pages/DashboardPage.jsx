import { useState } from 'react'
import { BookOpen, GraduationCap, Plus } from 'lucide-react'
import { CourseCard } from '../components/courses/CourseCard'
import { ActivityFeed } from '../components/dashboard/ActivityFeed'
import { ContinuePanel } from '../components/dashboard/ContinuePanel'
import { EnrolledCourses } from '../components/dashboard/EnrolledCourses'
import { SampleNotice } from '../components/dashboard/SampleNotice'
import { StatStrip } from '../components/dashboard/StatStrip'
import { StudyChart } from '../components/dashboard/StudyChart'
import { TaskList } from '../components/dashboard/TaskList'
import { StudentCard } from '../components/profile/StudentCard'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'
import { useLearning } from '../context/learning-context'
import { useProfile } from '../context/profile-context'
import { formatDuration } from '../utils/courses'
import { formatDate, getGreeting } from '../utils/dates'
import { getCurrentCourse, getEnrolledCourses, getRecommendations, getStudyDays, getTotals } from '../utils/progress'

export function DashboardPage() {
  const [isAddingTask, setIsAddingTask] = useState(false)
  const [today] = useState(() => new Date())
  const { profile } = useProfile()
  const { enrollments, tasks, activity } = useLearning()

  const enrolledCourses = getEnrolledCourses(enrollments)
  const totals = getTotals(enrolledCourses)
  const openTasks = tasks.filter(({ isDone }) => !isDone)

  const stats = [
    { label: 'Enrolled courses', value: enrolledCourses.length, detail: `${totals.completedCourses} finished` },
    { label: 'Modules complete', value: totals.done, detail: `of ${totals.total}` },
    { label: 'Time studied', value: formatDuration(totals.minutes), detail: 'in finished modules' },
    { label: 'Overall progress', value: `${totals.percent}%`, detail: 'across your courses' },
  ]

  const handleAddTask = () => {
    setIsAddingTask(true)
    document.getElementById('tasks')?.scrollIntoView({ block: 'center' })
  }

  return (
    <>
      <title>Dashboard | EduFlow</title>
      <PageHeader
        title={`${getGreeting()}, ${profile.preferredName}`}
        actions={
          <>
            <Button variant="secondary" onClick={handleAddTask}>
              <Plus size={18} aria-hidden="true" />
              Add task
            </Button>
            <Button variant="secondary" to="/resources">
              <BookOpen size={18} aria-hidden="true" />
              Find a book
            </Button>
            <Button to="/courses">
              <GraduationCap size={18} aria-hidden="true" />
              Browse courses
            </Button>
          </>
        }
      >
        {formatDate(today, { weekday: 'long', day: 'numeric', month: 'long' })}.{' '}
        {openTasks.length === 0
          ? 'You have no open tasks.'
          : `You have ${openTasks.length} open ${openTasks.length === 1 ? 'task' : 'tasks'}.`}
      </PageHeader>

      <SampleNotice />

      <div className="dashboard-top">
        <ContinuePanel current={getCurrentCourse(enrolledCourses)} />
        <StudentCard />
      </div>

      <StatStrip stats={stats} />

      <div className="dashboard-columns">
        <EnrolledCourses enrolledCourses={enrolledCourses} />
        <TaskList enrolledCourses={enrolledCourses} isAdding={isAddingTask} onAddingChange={setIsAddingTask} />
        <StudyChart days={getStudyDays(enrollments)} />
        <ActivityFeed activity={activity} />
      </div>

      <section className="section" aria-labelledby="recommended-title">
        <div className="section__header">
          <h2 id="recommended-title">Recommended for you</h2>
        </div>
        <div className="course-grid">
          {getRecommendations(enrollments).map(({ course, reason }) => (
            <CourseCard key={course.id} course={course} reason={reason} />
          ))}
        </div>
      </section>
    </>
  )
}
