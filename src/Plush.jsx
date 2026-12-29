import { useId } from 'react'
import { toys } from './toys.js'

// 시트의 칸 번호는 저장한 도감 번호와 별개다.
const animals = [
  'bunny','bear','cat','frog', 'panda','pig','lamb','fox',
  'puppy','chick','penguin','koala', 'deer','squirrel','hamster','seal',
]
const treats = [
  'whale','octopus','shell','crab', 'jelly','starfish','fish','rice',
  'roll','bao','tea','flan', 'mushroom','acorn','snail','carrot',
]
const dreams = [
  'daisy','caterpillar','ghost','cloud','ufo','moon','imp','dino','mouse',
]
const charms = [
  'flower','sailor','leaf','scarf','berry','wizard','bee',
  'moon','choc','rain','glasses','cherry','angel','heart',
]
const portraits = new Map([
  ...animals.map((kind, i) => [kind, ['friends', i]]),
  ...treats.map((kind, i) => [kind, ['treats', i]]),
  ...dreams.map((kind, i) => [kind, ['dreams', i]]),
])

function portrait(index, kind, grade) {
  if (index >= 7 && index <= 11) return ['dreams', index + 2]
  if (grade === '전설' && kind === 'bunny') return ['dreams', 14]
  if (grade === '전설' && kind === 'panda') return ['dreams', 15]
  return portraits.get(kind)
}

// 옆 칸으로 조금 넘어간 그림이 있는 줄은 자르는 자리를 따로 적는다(시트 이름 + 줄 번호)
const CUTS = {
  friends3: [0,314,627,914,1254], // 햄스터와 물범 사이
  dreams3: [0,314,616,940,1254], // 달빛 뭉치와 전설 토끼 사이
  charms2: [0,314,620,940,1254], // 우산과 탐정 모자 사이
}

// 각 그림의 가장자리가 이웃 칸에 걸리지 않도록 원본 픽셀 경계로 표시한다.
function Tile({ sheet, cell, x = 0, y = 0, size = 200 }) {
  const col = cell % 4
  const row = Math.floor(cell / 4)
  const rows = sheet === 'dreams' ? [0,309,610,922,1254] : [0,313,627,939,1254]
  const cols = CUTS[sheet + row] ?? [0,314,627,940,1254]
  const width = cols[col+1] - cols[col]
  const height = rows[row+1] - rows[row]
  const fit = size / Math.max(width, height) // 원래 비율 그대로, size 안에 꽉 차게
  return (
    <svg x={x + (size - width * fit) / 2} y={y + (size - height * fit) / 2}
      width={width * fit} height={height * fit} overflow="hidden"
      viewBox={[cols[col], rows[row], width, height].join(' ')}>
      <image href={import.meta.env.BASE_URL + 'plush/' + sheet + '.png'} width="1254" height="1254"/>
    </svg>
  )
}

// 200 × 200 원본 기준으로 모자 챙 중심과 기울기, 앞발 중심을 맞춘다.
const anchors = {
  bunny: [96, 48, -12, 163, 134],
  bear: [100, 31, -3, 42, 143],
  cat: [103, 38, 10, 102, 144],
  frog: [99, 25, 0, 151, 139], // 눈이 머리 위로 솟아 있어서, 모자는 두 눈 사이에 앉힌다
  panda: [100, 32, 0, 167, 141],
  pig: [98, 44, 0, 47, 145],
  lamb: [104, 35, 7, 46, 144],
  fox: [104, 38, -5, 45, 146],
  puppy: [105, 35, -5, 164, 150],
  chick: [102, 37, -3, 38, 110],
  penguin: [103, 30, 0, 36, 116],
  koala: [104, 42, 0, 84, 131],
  deer: [111, 52, -10, 57, 145],
  squirrel: [65, 40, 4, 34, 133],
  hamster: [100, 32, 0, 69, 118],
  seal: [76, 50, 15, 38, 161],
  mouse: [105, 43, -5, 81, 130],
}

function Accessory({ style, charm, anchor, portraitTile }) {
  const clip = useId()
  const [headX, headY, tilt, pawX, pawY] = anchor
  const hat = style === 'wizard' || style === 'glasses'
  const pin = ['flower','leaf','cherry','berry'].includes(style)
  if (hat || pin) {
    const isFrog = anchor === anchors.frog
    const cap = isFrog && style === 'glasses' // 탐정 모자는 아래가 둥글게 파여서, 틈이 안 보이게 더 내린다
    const size = hat ? (cap ? 84 : isFrog ? 92 : 108) : 51
    return <g transform={`translate(${headX} ${headY}) rotate(${tilt})`}>
      <Tile sheet="charms" cell={charm} size={size}
        x={hat ? -size / 2 : isFrog ? -25 : 17} y={hat ? -size * (cap ? .68 : .8) : isFrog ? -40 : -18}/>
    </g>
  }

  const held = style === 'choc' || style === 'rain'
  const side = pawX < 100 ? -1 : 1
  const size = style === 'rain' ? 88 : 66
  // 든 것이 그림 칸 밖으로 나가서 잘리지 않게, 가장자리에서는 안쪽으로 당긴다
  const x = held ? Math.min(170, Math.max(32, pawX + side * 8)) : pawX
  return <>
    <g transform={`translate(${x} ${pawY}) rotate(${side * (held ? 15 : 6)})`}>
      <Tile sheet="charms" cell={charm} size={size} x={-size / 2} y={-size * (held ? .76 : .5)}/>
    </g>
    {held && <>
      <clipPath id={clip}><ellipse cx={pawX} cy={pawY} rx="13" ry="12"/></clipPath>
      <g clipPath={`url(#${clip})`}>{portraitTile}</g>
    </>}
  </>
}

export default function Plush({ index }) {
  const [, kind, , , , grade, style] = toys[index]
  const [sheet, cell] = portrait(index, kind, grade)
  const charm = charms.indexOf(style)
  const hat = style === 'wizard' || style === 'glasses'
  const badge = grade === '전설' ? 14 : grade === '희귀' ? 15 : null
  const anchor = sheet === 'dreams' && cell === 14 ? [92, 58, -12, 83, 133]
    : sheet === 'dreams' && cell === 15 ? [98, 35, -7, 76, 136] : anchors[kind]
  const tile = <Tile sheet={sheet} cell={cell}/>
  const scale = hat ? Math.min(.85, 124 / (200 - anchor[1])) : .85
  return (
    <svg className="plush" viewBox="0 0 200 200" aria-hidden="true">
      {charm < 0 ? <Tile sheet={sheet} cell={cell} size={194} x={3} y={3}/> : <>
        <g transform={`translate(${100 - scale * 100} ${194 - scale * 200}) scale(${scale})`}>
          {tile}
          <g className="plush-charm">
            <Accessory style={style} charm={charm} anchor={anchor} portraitTile={tile}/>
          </g>
        </g>
        {badge !== null && <Tile sheet="charms" cell={badge} x={2} y={4} size={42}/>}
      </>}
    </svg>
  )
}
