import { formatDuration } from '../../utils/courses'
import { formatDate } from '../../utils/dates'

const getScaleMax = (days) => {
  const longest = Math.max(...days.map(({ minutes }) => minutes))
  return Math.max(60, Math.ceil(longest / 60) * 60)
}

export function StudyChart({ days }) {
  const total = days.reduce((sum, { minutes }) => sum + minutes, 0)
  const max = getScaleMax(days)
  const gridValues = [max, max / 2, 0]

  return (
    <section className="section" aria-labelledby="study-title">
      <div className="section__header">
        <h2 id="study-title">Study time, last 14 days</h2>
        <span className="section__total">{formatDuration(total)}</span>
      </div>
      {total === 0 ? (
        <p className="quiet">Complete a module and its study time will appear here.</p>
      ) : (
        <>
          <div className="chart" aria-hidden="true">
            <div className="chart__grid">
              {gridValues.map((value) => (
                <span key={value}>{value === 0 ? '0' : formatDuration(value)}</span>
              ))}
            </div>
            <div className="chart__bars">
              {days.map(({ date, minutes }, index) => (
                <div key={date.toISOString()} className="chart__day">
                  <div className="chart__slot">
                    <span className="chart__bar" style={{ height: `${(minutes / max) * 100}%` }} />
                    <span className="chart__tip" style={{ bottom: `${(minutes / max) * 100}%` }}>
                      <b>{minutes === 0 ? 'No study' : formatDuration(minutes)}</b> {formatDate(date)}
                    </span>
                  </div>
                  <span className="chart__label">{index % 2 === 1 ? formatDate(date, { day: 'numeric' }) : ''}</span>
                </div>
              ))}
            </div>
          </div>
          <table className="visually-hidden">
            <caption>Minutes of completed modules per day</caption>
            <tbody>
              {days.map(({ date, minutes }) => (
                <tr key={date.toISOString()}>
                  <th scope="row">{formatDate(date)}</th>
                  <td>{minutes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </section>
  )
}
