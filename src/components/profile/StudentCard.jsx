import { Link } from 'react-router-dom'
import { useProfile } from '../../context/profile-context'
import { Avatar } from './Avatar'

export function StudentCard({ showLink = true }) {
  const { profile } = useProfile()
  const { fullName, registrationNumber, university, department, semester } = profile
  const isIncomplete = !department || !semester

  return (
    <section className="student-card" aria-label="Student information">
      <p className="student-card__university">{university}</p>
      <div className="student-card__person">
        <Avatar name={fullName} large />
        <div>
          <h2>{fullName}</h2>
          <p>{registrationNumber}</p>
        </div>
      </div>
      <dl>
        <div>
          <dt>Department</dt>
          <dd>{department || 'Not added'}</dd>
        </div>
        <div>
          <dt>Semester</dt>
          <dd>{semester || 'Not added'}</dd>
        </div>
      </dl>
      {showLink && (
        <Link to="/profile" className="text-link">
          {isIncomplete ? 'Complete your profile' : 'View profile'}
        </Link>
      )}
    </section>
  )
}
