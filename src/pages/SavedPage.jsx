import { CourseCard } from '../components/courses/CourseCard'
import { Button } from '../components/ui/Button'
import { EmptyState } from '../components/ui/EmptyState'
import { PageHeader } from '../components/ui/PageHeader'
import { useLearning } from '../context/learning-context'
import { findCourse } from '../utils/courses'

export function SavedPage() {
  const { savedIds } = useLearning()
  const savedCourses = savedIds.map(findCourse).filter(Boolean)

  return (
    <>
      <title>Saved courses | EduFlow</title>
      <PageHeader title="Saved courses">
        Courses you want to come back to. Use the bookmark on a course to remove it.
      </PageHeader>
      {savedCourses.length > 0 ? (
        <div className="course-grid">
          {savedCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      ) : (
        <EmptyState title="Nothing saved yet" action={<Button to="/courses">Browse courses</Button>}>
          Select the bookmark on any course and it will wait for you here.
        </EmptyState>
      )}
    </>
  )
}
