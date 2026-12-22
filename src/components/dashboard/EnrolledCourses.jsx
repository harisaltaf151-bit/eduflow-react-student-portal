import { Link } from 'react-router-dom'
import { formatDuration } from '../../utils/courses'
import { FlowTrack } from '../courses/FlowTrack'

export function EnrolledCourses({ enrolledCourses }) {
  return (
    <section className="section" aria-labelledby="enrolled-title">
      <div className="section__header">
        <h2 id="enrolled-title">Your courses</h2>
        <Link to="/courses" className="text-link">
          Browse all
        </Link>
      </div>
      {enrolledCourses.length === 0 ? (
        <p className="quiet">You are not enrolled in any courses yet.</p>
      ) : (
        <ul className="enrolled-list">
          {enrolledCourses.map(({ course, progress, enrollment }) => (
            <li key={course.id}>
              <div className="enrolled-list__title">
                <Link to={`/courses/${course.id}`}>{course.title}</Link>
                {enrollment.isSample && <span className="tag">Sample</span>}
                <span className="enrolled-list__percent">{progress.percent}%</span>
              </div>
              <FlowTrack progress={progress} modules={course.modules} />
              <p>
                {progress.isComplete
                  ? 'All modules complete'
                  : `Next: ${progress.nextModule.title}, ${formatDuration(progress.nextModule.minutes)}`}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
