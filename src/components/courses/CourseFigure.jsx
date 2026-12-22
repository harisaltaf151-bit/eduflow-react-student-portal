import { useId } from 'react'
import * as figures from './figures'

// The "figure" name stored with each course, matched to its drawing.
const drawings = {
  flowchart: figures.Flowchart,
  tree: figures.Tree,
  classes: figures.Classes,
  scopes: figures.Scopes,
  components: figures.Components,
  tables: figures.Tables,
  scatter: figures.Scatter,
  network: figures.Network,
  schedule: figures.Schedule,
  route: figures.Route,
  exchange: figures.Exchange,
  vectors: figures.Vectors,
  normal: figures.Normal,
  grid: figures.Grid,
  target: figures.Target,
}

const Arrowhead = ({ id, className }) => (
  <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
    <path className={className} d="M1 1 9 5 1 9Z" />
  </marker>
)

export function CourseFigure({ course }) {
  const { figure, figureNumber, caption } = course
  const Drawing = drawings[figure]
  const id = useId()
  const arrows = { '--arrow-ink': `url(#${id}-ink)`, '--arrow-accent': `url(#${id}-accent)` }

  return (
    <figure className="course-figure">
      <svg viewBox="0 0 320 200" aria-hidden="true" style={arrows}>
        <defs>
          <Arrowhead id={`${id}-ink`} className="fig-arrowhead" />
          <Arrowhead id={`${id}-accent`} className="fig-arrowhead fig-arrowhead--accent" />
        </defs>
        <Drawing />
      </svg>
      <figcaption>
        <b>Fig. {figureNumber}</b> {caption}
      </figcaption>
    </figure>
  )
}
