import { ArrowRight } from 'lucide-react'
import { formatDuration } from '../../utils/courses'
import { CourseFigure } from '../courses/CourseFigure'
import { FlowTrack } from '../courses/FlowTrack'
import { Button } from '../ui/Button'

export function ContinuePanel({ current }) {
  if (!current) {
    return (
      <section className="board board--empty">
        <h2>Choose your next course</h2>
        <p>You have no unfinished courses. Enroll in one and your next module will be waiting here.</p>
        <Button to="/courses" variant="chalk">
          Browse courses
        </Button>
      </section>
    )
  }

  const { course, progress } = current
  const { nextModule, done, total, minutesLeft } = progress

  return (
    <section className="board" aria-labelledby="continue-title">
      <div className="board__text">
        <p className="board__kind">Continue where you left off</p>
        <h2 id="continue-title">{course.title}</h2>
        <p className="board__next">
          Next: {nextModule.title}, {formatDuration(nextModule.minutes)}
        </p>
        <FlowTrack progress={progress} modules={course.modules} />
        <p className="board__progress">
          {done} of {total} modules complete, {formatDuration(minutesLeft)} left
        </p>
        <Button to={`/courses/${course.id}`} variant="chalk">
          Open module {course.modules.indexOf(nextModule) + 1}
          <ArrowRight size={18} aria-hidden="true" />
        </Button>
      </div>
      <CourseFigure course={course} />
    </section>
  )
}
