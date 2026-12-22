import { Bookmark, Check, LogOut, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { findCourse } from '../../utils/courses'
import { describePastDate } from '../../utils/dates'

const activityTypes = {
  enrolled: { icon: Plus, verb: 'Enrolled in' },
  completed: { icon: Check, verb: 'Completed' },
  saved: { icon: Bookmark, verb: 'Saved' },
  left: { icon: LogOut, verb: 'Left' },
}

export function ActivityFeed({ activity, limit = 5 }) {
  return (
    <section className="section" aria-labelledby="activity-title">
      <div className="section__header">
        <h2 id="activity-title">Recent activity</h2>
      </div>
      {activity.length === 0 ? (
        <p className="quiet">Enrolments, finished modules and saved courses will be listed here.</p>
      ) : (
        <ul className="activity-list">
          {activity.slice(0, limit).map(({ id, type, courseId, moduleId, at, isSample }) => {
            const { icon: Icon, verb } = activityTypes[type]
            const course = findCourse(courseId)
            const module = course.modules.find((item) => item.id === moduleId)
            return (
              <li key={id}>
                <Icon size={16} aria-hidden="true" />
                <p>
                  {verb} {module && `${module.title} in `}
                  <Link to={`/courses/${courseId}`}>{course.title}</Link>
                  <small>
                    {describePastDate(at)}
                    {isSample && ', sample'}
                  </small>
                </p>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
