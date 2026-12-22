// Textbook-style line drawings, one per course. Each is drawn on a 320 x 200
// grid with the classes in styles/figures.css, so the same figure works in ink on
// a light plate and in chalk on the dark board.

const range = (count) => Array.from({ length: count }, (_, index) => index)

const Label = ({ x, y, anchor = 'middle', children }) => (
  <text className="fig-label" x={x} y={y} textAnchor={anchor}>
    {children}
  </text>
)

const Arrow = ({ d, isAccent = false }) => (
  <path className={`${isAccent ? 'fig-accent' : 'fig-line'} fig-arrow`} d={d} pathLength={isAccent ? 1 : undefined} />
)

export const Flowchart = () => (
  <>
    <rect className="fig-solid" x="122" y="18" width="76" height="26" rx="13" />
    <Label x={160} y={36}>start</Label>
    <Arrow d="M160 44V66" />
    <path className="fig-solid" d="M160 68 206 98 160 128 114 98Z" />
    <Label x={160} y={102}>n &gt; 0?</Label>
    <Arrow isAccent d="M206 98H244V142" />
    <rect className="fig-solid" x="204" y="144" width="80" height="32" rx="4" />
    <Label x={244} y={165}>n = n − 1</Label>
    <Arrow isAccent d="M284 160H300V56H164" />
    <Arrow d="M114 98H76V142" />
    <rect className="fig-solid" x="38" y="144" width="76" height="32" rx="16" />
    <Label x={76} y={165}>stop</Label>
    <Label x={222} y={91}>yes</Label>
    <Label x={96} y={91}>no</Label>
  </>
)

const treeNodes = [
  { value: 8, x: 160, y: 34, onPath: true },
  { value: 4, x: 94, y: 88, parent: 0, onPath: true },
  { value: 12, x: 226, y: 88, parent: 0 },
  { value: 2, x: 58, y: 148, parent: 1 },
  { value: 6, x: 130, y: 148, parent: 1, onPath: true, isGoal: true },
  { value: 10, x: 192, y: 148, parent: 2 },
  { value: 15, x: 262, y: 148, parent: 2 },
]

export const Tree = () => (
  <>
    {treeNodes.map(({ value, x, y, parent, onPath }) => {
      if (parent === undefined) return null
      const { x: px, y: py } = treeNodes[parent]
      return (
        <path
          key={value}
          className={onPath ? 'fig-accent' : 'fig-line'}
          d={`M${px} ${py}L${x} ${y}`}
          pathLength={onPath ? 1 : undefined}
        />
      )
    })}
    {treeNodes.map(({ value, x, y, onPath, isGoal }) => (
      <g key={value}>
        <circle className={isGoal ? 'fig-fill' : onPath ? 'fig-solid fig-solid--accent' : 'fig-solid'} cx={x} cy={y} r="16" />
        <text className={isGoal ? 'fig-label fig-label--inverse' : 'fig-label'} x={x} y={y + 4.5} textAnchor="middle">
          {value}
        </text>
      </g>
    ))}
  </>
)

const ClassBox = ({ x, y, name, members }) => (
  <>
    <rect className="fig-solid" x={x} y={y} width="92" height="58" rx="3" />
    <path className="fig-line" d={`M${x} ${y + 23}h92`} />
    <Label x={x + 46} y={y + 16}>{name}</Label>
    {members.map((width, index) => (
      <path key={width} className="fig-faint" d={`M${x + 12} ${y + 35 + index * 11}h${width}`} />
    ))}
  </>
)

export const Classes = () => (
  <>
    <path className="fig-accent" d="M86 122V102H234V122M160 102V90" pathLength="1" />
    <path className="fig-solid fig-solid--accent" d="M160 76 151 91H169Z" />
    <ClassBox x={114} y={18} name="Shape" members={[48, 34]} />
    <ClassBox x={40} y={122} name="Circle" members={[40, 58]} />
    <ClassBox x={188} y={122} name="Square" members={[52, 30]} />
  </>
)

export const Scopes = () => (
  <>
    <rect className="fig-line" x="34" y="18" width="252" height="164" rx="8" />
    <rect className="fig-line" x="66" y="50" width="192" height="116" rx="7" />
    <rect className="fig-solid fig-solid--accent" x="102" y="86" width="116" height="62" rx="6" />
    <Label x={48} y={38} anchor="start">global</Label>
    <Label x={80} y={70} anchor="start">outer</Label>
    <Label x={116} y={106} anchor="start">inner</Label>
    <circle className="fig-fill" cx="196" cy="130" r="4" />
    <Arrow isAccent d="M196 130C250 126 252 88 226 66" />
    <Label x={210} y={66}>x</Label>
  </>
)

const componentNodes = [
  { name: 'App', x: 124, y: 20 },
  { name: 'Nav', x: 34, y: 84 },
  { name: 'Page', x: 124, y: 84 },
  { name: 'Aside', x: 214, y: 84 },
  { name: 'List', x: 79, y: 148 },
  { name: 'Item', x: 169, y: 148 },
]

export const Components = () => (
  <>
    <path className="fig-line" d="M160 48V66M70 84V66H250V84M115 148V130H160" />
    <Arrow isAccent d="M160 48V84M160 112V130H205V146" />
    {componentNodes.map(({ name, x, y }) => (
      <g key={name}>
        <rect
          className={['App', 'Page', 'Item'].includes(name) ? 'fig-solid fig-solid--accent' : 'fig-solid'}
          x={x}
          y={y}
          width="72"
          height="28"
          rx="5"
        />
        <Label x={x + 36} y={y + 18.5}>{name}</Label>
      </g>
    ))}
  </>
)

const Table = ({ x, y, name, rows, keyRow }) => (
  <>
    <rect className="fig-solid" x={x} y={y} width="104" height={26 + rows * 20} rx="4" />
    <path className="fig-line" d={`M${x} ${y + 24}h104`} />
    <Label x={x + 12} y={y + 17} anchor="start">{name}</Label>
    {range(rows).map((row) => (
      <g key={row}>
        <circle className={row === keyRow ? 'fig-fill' : 'fig-faint'} cx={x + 16} cy={y + 36 + row * 20} r="3.5" />
        <path className="fig-faint" d={`M${x + 28} ${y + 36 + row * 20}h${[52, 38, 60, 44][row]}`} />
      </g>
    ))}
  </>
)

export const Tables = () => (
  <>
    <Table x={28} y={34} name="student" rows={3} keyRow={0} />
    <Table x={188} y={62} name="enrolment" rows={4} keyRow={1} />
    <path className="fig-accent" d="M132 70H160V118H188M176 118 188 110M176 118 188 126M140 64V76" pathLength="1" />
  </>
)

const classA = [[62, 58], [84, 84], [70, 112], [104, 52], [112, 98], [92, 136], [134, 72], [58, 148]]
const classB = [[206, 68], [236, 54], [224, 98], [262, 84], [196, 140], [240, 132], [272, 120], [216, 160]]

export const Scatter = () => (
  <>
    <path className="fig-line" d="M36 18V176H296" />
    <path className="fig-accent" d="M186 22C150 62 196 92 164 122S136 160 142 174" pathLength="1" />
    {classA.map(([x, y]) => (
      <circle key={`${x}-${y}`} className="fig-fill" cx={x} cy={y} r="4.5" />
    ))}
    {classB.map(([x, y]) => (
      <circle key={`${x}-${y}`} className="fig-line" cx={x} cy={y} r="4.5" />
    ))}
    <Label x={290} y={192}>x₁</Label>
    <Label x={22} y={28}>x₂</Label>
  </>
)

const layers = [3, 4, 4, 2].map((count, layer) =>
  range(count).map((index) => ({ x: 52 + layer * 72, y: 100 + (index - (count - 1) / 2) * 42 })),
)
const strongPath = [1, 2, 1, 0]

export const Network = () => (
  <>
    {layers.slice(0, -1).flatMap((nodes, layer) =>
      nodes.flatMap((from, i) =>
        layers[layer + 1].map((to, j) => (
          <path key={`${layer}-${i}-${j}`} className="fig-faint" d={`M${from.x} ${from.y}L${to.x} ${to.y}`} />
        )),
      ),
    )}
    <path
      className="fig-accent"
      d={strongPath.map((node, layer) => `${layer ? 'L' : 'M'}${layers[layer][node].x} ${layers[layer][node].y}`).join('')}
      pathLength="1"
    />
    {layers.flatMap((nodes, layer) =>
      nodes.map(({ x, y }, index) => (
        <circle
          key={`${layer}-${index}`}
          className={strongPath[layer] === index ? 'fig-fill' : 'fig-solid'}
          cx={x}
          cy={y}
          r="9"
        />
      )),
    )}
  </>
)

const processes = [
  { name: 'P₁', slots: [[0, 40], [140, 30]] },
  { name: 'P₂', slots: [[40, 40], [170, 30]] },
  { name: 'P₃', slots: [[80, 30]] },
  { name: 'P₄', slots: [[110, 30], [200, 24]] },
]

export const Schedule = () => (
  <>
    {processes.map(({ name, slots }, row) => (
      <g key={name}>
        <Label x={32} y={45 + row * 34}>{name}</Label>
        <path className="fig-faint" d={`M52 ${40 + row * 34}H288`} />
        {slots.map(([start, width]) => (
          <rect
            key={start}
            className={row === 0 ? 'fig-fill' : 'fig-solid'}
            x={52 + start}
            y={30 + row * 34}
            width={width}
            height="20"
            rx="3"
          />
        ))}
      </g>
    ))}
    <Arrow d="M52 170H290" />
    <Label x={280} y={188}>time</Label>
  </>
)

const routers = [[44, 104], [106, 48], [112, 152], [172, 98], [226, 44], [232, 154], [282, 98]]
const links = [[0, 1], [0, 2], [1, 3], [2, 3], [1, 4], [2, 5], [3, 5], [4, 6], [5, 6], [3, 4]]
const route = [0, 2, 3, 4, 6]

export const Route = () => (
  <>
    {links.map(([from, to]) => (
      <path key={`${from}-${to}`} className="fig-line" d={`M${routers[from]}L${routers[to]}`} />
    ))}
    <path className="fig-accent" d={`M${route.map((node) => routers[node].join(' ')).join('L')}`} pathLength="1" />
    {routers.map(([x, y], index) => (
      <circle key={x} className={route.includes(index) ? 'fig-solid fig-solid--accent' : 'fig-solid'} cx={x} cy={y} r="12" />
    ))}
    <Label x={44} y={108.5}>A</Label>
    <Label x={282} y={102.5}>B</Label>
  </>
)

export const Exchange = () => (
  <>
    <path className="fig-line" d="M74 48V150M246 48V150" />
    <circle className="fig-solid" cx="74" cy="34" r="15" />
    <circle className="fig-solid" cx="246" cy="34" r="15" />
    <Label x={74} y={38.5}>A</Label>
    <Label x={246} y={38.5}>B</Label>
    <Arrow isAccent d="M74 74 240 94" />
    <Arrow isAccent d="M246 104 80 124" />
    <Label x={160} y={76}>gᵃ</Label>
    <Label x={160} y={132}>gᵇ</Label>
    {[74, 246].map((x) => (
      <g key={x}>
        <rect className="fig-fill" x={x - 30} y="150" width="60" height="26" rx="5" />
        <text className="fig-label fig-label--inverse" x={x} y="167.5" textAnchor="middle">key K</text>
      </g>
    ))}
  </>
)

export const Vectors = () => (
  <>
    {range(9).map((i) => (
      <path key={`v${i}`} className="fig-faint" d={`M${40 + i * 30} 18V182`} />
    ))}
    {range(6).map((i) => (
      <path key={`h${i}`} className="fig-faint" d={`M40 ${30 + i * 28}H280`} />
    ))}
    <path className="fig-line fig-dashed" d="M190 142 250 58M130 86 250 58" />
    <Arrow d="M70 170 188 143" />
    <Arrow d="M70 170 128 89" />
    <Arrow isAccent d="M70 170 246 60" />
    <Label x={148} y={172}>u</Label>
    <Label x={86} y={122}>v</Label>
    <Label x={190} y={124}>u + v</Label>
  </>
)

const bell = (x) => 160 - 128 * Math.exp(-((x - 160) ** 2) / (2 * 42 ** 2))
const bellPath = (from, to) =>
  range((to - from) / 4 + 1)
    .map((i) => `${i ? 'L' : 'M'}${from + i * 4} ${bell(from + i * 4).toFixed(1)}`)
    .join('')

export const Normal = () => (
  <>
    <path className="fig-tint" d={`${bellPath(118, 202)}L202 160L118 160Z`} />
    <path className="fig-line" d="M24 160H296" />
    <path className="fig-line fig-dashed" d="M160 32V160" />
    <path className="fig-accent" d={bellPath(32, 288)} pathLength="1" />
    <path className="fig-line" d={`M118 ${bell(118)}V160M202 ${bell(202)}V160`} />
    <Label x={118} y={178}>−σ</Label>
    <Label x={160} y={178}>μ</Label>
    <Label x={202} y={178}>+σ</Label>
  </>
)

export const Grid = () => (
  <>
    {range(8).map((i) => (
      <rect key={i} className="fig-tint" x={36 + i * 31.5} y="18" width="24" height="164" />
    ))}
    <rect className="fig-solid" x="36" y="32" width="244.5" height="20" rx="3" />
    <rect className="fig-fill" x="36" y="64" width="150" height="62" rx="3" />
    <rect className="fig-solid" x="193.5" y="64" width="87" height="62" rx="3" />
    {[36, 130.5].map((x) => (
      <rect key={x} className="fig-solid" x={x} y="138" width="87" height="30" rx="3" />
    ))}
    <path className="fig-line" d="M225 146h55M225 154h55M225 162h34" />
  </>
)

export const Target = () => (
  <>
    {[46, 32, 18].map((radius) => (
      <circle key={radius} className="fig-solid" cx="236" cy="88" r={radius} />
    ))}
    <circle className="fig-fill" cx="236" cy="88" r="5" />
    <path className="fig-solid" d="M44 80V106L51 100L56 111L61 109L56 98L65 97Z" />
    <Arrow isAccent d="M70 86C112 50 168 54 226 84" />
    <path className="fig-line" d="M52 154H236M52 148V160M236 148V160" />
    <Label x={144} y={174}>D</Label>
    <path className="fig-line" d="M190 30H282M190 24V36M282 24V36" />
    <Label x={236} y={20}>W</Label>
  </>
)
