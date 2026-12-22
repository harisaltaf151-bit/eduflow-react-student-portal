// The EduFlow progress line: one stop per module. Finished stops are filled and
// the next one is ringed.
export function FlowTrack({ progress, modules }) {
  const { completedIds, nextModule, done, total } = progress

  return (
    <ol className="flow-track" aria-label={`${done} of ${total} modules complete`}>
      {modules.map(({ id, title }) => {
        const status = completedIds.has(id) ? 'done' : id === nextModule?.id ? 'next' : 'todo'
        return (
          <li key={id} className={`flow-track__stop is-${status}`} title={title}>
            <span className="visually-hidden">
              {title}: {status === 'done' ? 'complete' : status === 'next' ? 'up next' : 'not started'}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
