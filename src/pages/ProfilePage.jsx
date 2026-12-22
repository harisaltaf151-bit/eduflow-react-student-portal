import { useState } from 'react'
import { ProfileForm } from '../components/profile/ProfileForm'
import { StudentCard } from '../components/profile/StudentCard'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'
import { useLearning } from '../context/learning-context'
import { useProfile } from '../context/profile-context'
import { useToast } from '../context/toast-context'
import { formatDuration } from '../utils/courses'
import { getEnrolledCourses, getTotals } from '../utils/progress'

function DetailList({ items }) {
  return (
    <dl className="detail-list">
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd className={value === '' ? 'is-missing' : undefined}>{value === '' ? 'Not added' : value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const { profile, updateProfile } = useProfile()
  const { enrollments, savedIds, hasSampleData } = useLearning()
  const showToast = useToast()
  const totals = getTotals(getEnrolledCourses(enrollments))

  const handleSave = (changes) => {
    updateProfile(changes)
    setIsEditing(false)
    showToast('Profile saved on this device')
  }

  const { fullName, preferredName, registrationNumber, email, university, department, semester } = profile
  const studentDetails = [
    ['Full name', fullName],
    ['Preferred name', preferredName],
    ['Registration number', registrationNumber],
    ['Email', email],
    ['University', university],
    ['Department', department],
    ['Semester', semester],
  ]
  const academicDetails = [
    ['Enrolled courses', enrollments.length],
    ['Finished courses', totals.completedCourses],
    ['Modules complete', `${totals.done} of ${totals.total}`],
    ['Time studied', formatDuration(totals.minutes)],
    ['Saved courses', savedIds.length],
  ]

  return (
    <>
      <title>Profile | EduFlow</title>
      <PageHeader
        title="Profile"
        actions={!isEditing && <Button onClick={() => setIsEditing(true)}>Edit profile</Button>}
      >
        Your details are stored only in this browser.
      </PageHeader>
      <div className="profile-layout">
        <section className="section" aria-labelledby="details-title">
          <div className="section__header">
            <h2 id="details-title">{isEditing ? 'Edit student details' : 'Student details'}</h2>
          </div>
          {isEditing ? (
            <ProfileForm profile={profile} onSave={handleSave} onCancel={() => setIsEditing(false)} />
          ) : (
            <DetailList items={studentDetails} />
          )}
        </section>
        <aside>
          <StudentCard showLink={false} />
          <section className="section" aria-labelledby="academic-title">
            <div className="section__header">
              <h2 id="academic-title">Academic summary</h2>
              {hasSampleData && <span className="tag">Includes sample data</span>}
            </div>
            <DetailList items={academicDetails} />
          </section>
        </aside>
      </div>
    </>
  )
}
