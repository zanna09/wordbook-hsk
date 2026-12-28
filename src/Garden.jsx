import { words } from './words.js'

const stages = [
  [1, '새싹'], [10, '어린 소나무'], [30, '소나무'], [50, '매화'],
  [100, '정자'], [200, '기러기'], [300, '솔숲'], [600, '폭포'],
  [900, '별빛'],
]

export function GardenNote({ count }) {
  const next = [...stages, [words.length, '완주 도장']].find(([goal]) => count < goal)
  return <small className="garden-note" role="status">
    {next ? `산수화 · ${next[1]}까지 ${next[0] - count}개` : '산수화 완성 · 전 단어 암기'}
  </small>
}

function Pine({ x, y, size }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d="M0 0Q-8 -24 1 -45L-1 -55M-4 -12L-19 -28M-2 -25L17 -37" className="trunk"/>
      {[[0,-54,16],[-16,-31,19],[15,-39,16],[7,-21,12]].map(([cx,cy,rx]) =>
        <g key={cx}>
          <ellipse cx={cx} cy={cy} rx={rx} ry="7" className="needle"/>
          <ellipse cx={cx-3} cy={cy-4} rx={rx*.77} ry="5" className="needle-top"/>
        </g>)}
    </g>
  )
}

export default function Garden({ count }) {
  return (
    <>
      {count >= 600 && <path d="M416 106q-6 17 0 28t-10 23h18q-4-9-3-22t0-31" className="water"/>}
      {count >= 300 && [260,295,325].map((x,i) => <Pine key={x} x={x} y={163-i*3} size={.36+i*.14}/>)}
      {count >= 100 && <g transform="translate(367 148)">
        <path d="M-19 1v-24h38V1M-8 0v-22H8V0" className="house"/>
        <path d="M-32-28Q-19-23 0-44Q18-23 32-28L22-20H-22Z" className="roof"/>
        <path d="M-28 2h56" className="floor"/>
      </g>}
      {count >= 1 && count < 10 && <path d="M458 139q-2-22-17-16q2 11 17 10q2-17 16-16q1 12-16 16" className="sprout"/>}
      {count >= 10 && <Pine x={461} y={141} size={count >= 30 ? 1.4 : .7}/>}
      {count >= 50 && <g>
        <path d="M520 168Q490 144 453 156M490 151l-7-19" className="branch"/>
        {[[457,154],[471,149],[480,156],[484,133],[489,143],[501,153]].map(([x,y]) =>
          <g key={x} transform={`translate(${x} ${y})`}>
            <path d="M0 0c-12-1-5-11 0-4c6-8 11 4 3 4c6 9-8 9-3 0" className="petal"/>
            <circle r="1.7" className="pistil"/>
          </g>)}
      </g>}
      {count >= 900 && <path className="stars" d="M435 9l2 7 7 2-7 2-2 7-2-7-7-2 7-2zM348 12l1 4 4 1-4 1-1 4-1-4-4-1 4-1z"/>}
      {count >= words.length && <g><rect x="476" y="15" rx="4" width="30" height="32" className="stamp"/><text x="481" y="39" fontSize="21" className="stamp-text">完</text></g>}
    </>
  )
}
