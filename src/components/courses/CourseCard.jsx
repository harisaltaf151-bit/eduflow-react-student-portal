import { Link } from 'react-router-dom'
import { useLearning } from '../../context/learning-context'
import { useToast } from '../../context/toast-context'
import { findInstructor, formatDuration, getCourseMinutes } from '../../utils/courses'
import { getProgress } from '../../utils/progress'
import { Button } from '../ui/Button'
import { BookmarkButton } from './BookmarkButton'
import { CourseFigure } from './CourseFigure'
import { FlowTrack } from './FlowTrack'

export function CourseCard({ course, reason }) {
  const { id, title, category, level, summary, instructorId, modules } = course
  const { getEnrollment, enroll } = useLearning()
  const showToast = useToast()
  const enrollment = getEnrollment(id)
  const progress = getProgress(course, enrollment)

  const handleEnroll = () => {
    enroll(id)
    showToast(`You are enrolled in ${title}`)
  }

  return (
    <article className="course-card">
      <div className="course-card__plate">
        <CourseFigure course={course} />
        <BookmarkButton course={course} />
      </div>
      <p className="course-card__kind">
        {category}, {level.toLowerCase()}
      </p>
      <h3 className="course-card__title">
        <Link to={`/courses/${id}`}>{title}</Link>
      </h3>
      <p className="course-card__summary">{reason ?? summary}</p>
      <p className="course-card__meta">
        <span>{findInstructor(instructorId).name}</span>
        <span>{formatDuration(getCourseMinutes(course))}</span>
        <span>{modules.length} modules</span>
      </p>
      <div className="course-card__action">
        {enrollment ? (
          <>
            <FlowTrack progress={progress} modules={modules} />
            <Button to={`/courses/${id}`} variant="secondary" size="small" aria-label={`Open ${title}`}>
              {progress.isComplete ? 'Review' : 'Continue'}
            </Button>
          </>
        ) : (
          <Button size="small" variant="tinted" onClick={handleEnroll} aria-label={`Enroll in ${title}`}>
            Enroll
          </Button>
        )}
      </div>
    </article>
  )
}
