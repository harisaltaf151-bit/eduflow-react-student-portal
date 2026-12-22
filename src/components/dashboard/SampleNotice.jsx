import { Info } from 'lucide-react'
import { useLearning } from '../../context/learning-context'
import { useToast } from '../../context/toast-context'

export function SampleNotice() {
  const { hasSampleData, clearSampleData } = useLearning()
  const showToast = useToast()

  if (!hasSampleData) return null

  const handleClear = () => {
    clearSampleData()
    showToast('Sample progress removed. Everything from here is your own.')
  }

  return (
    <div className="sample-notice">
      <Info size={18} aria-hidden="true" />
      <p>
        The student details are real. The courses in progress, tasks and activity are <b>sample data</b> that
        shows how EduFlow works.
      </p>
      <button type="button" className="text-link" onClick={handleClear}>
        Clear sample data
      </button>
    </div>
  )
}
