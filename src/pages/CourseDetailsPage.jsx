import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { BookmarkButton } from '../components/courses/BookmarkButton'
import { CourseFigure } from '../components/courses/CourseFigure'
import { FlowTrack } from '../components/courses/FlowTrack'
import { ModuleList } from '../components/courses/ModuleList'
import { Avatar } from '../components/profile/Avatar'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { useLearning } from '../context/learning-context'
import { useToast } from '../context/toast-context'
import { findCourse, findInstructor, formatDuration, getCourseMinutes } from '../utils/courses'
import { formatDate } from '../utils/dates'
import { getProgress } from '../utils/progress'

export function CourseDetailsPage() {
  const { id } = useParams()
  const course = findCourse(id)

  if (!course) {
    return (
      <>
        <title>Course not found | EduFlow</title>
        <EmptyState title="Course not found" action={<Button to="/courses">Browse courses</Button>}>
          There is no course at this address. It may have been typed incorrectly.
        </EmptyState>
      </>
    )
  }

  // The key resets module state when moving from one course to another.
  return <CourseDetails key={course.id} course={course} />
}

function CourseDetails({ course }) {
  const { id, title, category, level, summary, description, objectives, modules, instructorId } = course
  const { getEnrollment, enroll, leaveCourse, restoreEnrollment, toggleModule } = useLearning()
  const showToast = useToast()

  const enrollment = getEnrollment(id)
  const progress = getProgress(course, enrollment)
  const instructor = findInstructor(instructorId)

  const handleEnroll = () => {
    enroll(id)
    showToast(`You are enrolled in ${title}`)
  }

  const handleLeave = () => {
    leaveCourse(id)
    showToast(`You left ${title}`, () => restoreEnrollment(enrollment))
  }

  const handleToggleModule = (module) => {
    const isFinishing = !progress.completedIds.has(module.id) && progress.done + 1 === progress.total
    toggleModule(id, module.id)
    if (isFinishing) showToast(`Course complete: ${title}`)
  }

  return (
    <>
      <title>{`${title} | EduFlow`}</title>
      <Link to="/courses" className="text-link back-link">
        <ArrowLeft size={16} aria-hidden="true" />
        All courses
      </Link>

      <header className="board board--course">
        <div className="board__text">
          <p className="board__kind">
            {category}, {level.toLowerCase()}
          </p>
          <h1>{title}</h1>
          <p className="board__summary">{summary}</p>
          <p className="board__progress">
            {modules.length} modules, {formatDuration(getCourseMinutes(course))}, taught by {instructor.name}
          </p>
          <div className="board__actions">
            {enrollment ? (
              <Button variant="chalk" onClick={() => document.getElementById('modules').scrollIntoView({ behavior: 'smooth' })}>
                {progress.isComplete ? 'Review modules' : 'Continue learning'}
              </Button>
            ) : (
              <Button variant="chalk" onClick={handleEnroll}>
                Enroll in this course
              </Button>
            )}
            <BookmarkButton course={course} showLabel />
          </div>
        </div>
        <CourseFigure course={course} />
      </header>

      <div className="course-layout">
        <div>
          <section className="section">
            <div className="section__header">
              <h2>About this course</h2>
            </div>
            <p className="prose">{description}</p>
          </section>
          <section className="section">
            <div className="section__header">
              <h2>What you will learn</h2>
            </div>
            <ul className="objectives">
              {objectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
          </section>
          <section className="section" id="modules">
            <div className="section__header">
              <h2>Modules</h2>
              {!enrollment && <span className="quiet">Enroll to mark modules as complete</span>}
            </div>
            <ModuleList
              modules={modules}
              progress={progress}
              isEnrolled={Boolean(enrollment)}
              onToggleModule={handleToggleModule}
            />
          </section>
        </div>

        <aside className="course-aside">
          <section className="panel" aria-labelledby="progress-title">
            <h2 id="progress-title">Your progress</h2>
            {enrollment ? (
              <>
                <p className="panel__figure">{progress.percent}%</p>
                <FlowTrack progress={progress} modules={modules} />
                <p>
                  {progress.isComplete
                    ? 'You have finished every module.'
                    : `${progress.done} of ${progress.total} modules complete, ${formatDuration(progress.minutesLeft)} left.`}
                </p>
                <p className="quiet">
                  Enrolled {formatDate(new Date(enrollment.enrolledAt), { day: 'numeric', month: 'long' })}
                  {enrollment.isSample && ' (sample data)'}
                </p>
                <Button variant="ghost" size="small" onClick={handleLeave}>
                  Leave course
                </Button>
              </>
            ) : (
              <>
                <p>You are not enrolled in this course.</p>
                <Button onClick={handleEnroll}>Enroll</Button>
              </>
            )}
          </section>
          <section className="instructor" aria-labelledby="instructor-title">
            <h2 id="instructor-title">Instructor</h2>
            <div className="instructor__person">
              <Avatar name={instructor.name.replace('Dr. ', '')} />
              <p>
                <b>{instructor.name}</b>
                <small>{instructor.role}</small>
              </p>
            </div>
            <p>{instructor.bio}</p>
          </section>
        </aside>
      </div>
    </>
  )
}
