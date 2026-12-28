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

// 각 그림의 가장자리가 이웃 칸에 걸리지 않도록 원본 픽셀 경계로 표시한다.
function Tile({ sheet, cell, x = 0, y = 0, size = 200 }) {
  const col = cell % 4
  const row = Math.floor(cell / 4)
  const rows = sheet === 'dreams' ? [0,309,610,922,1254] : [0,313,627,939,1254]
  const cols = [0,314,627,940,1254]
  return (
    <svg x={x} y={y} width={size} height={size} overflow="hidden"
      viewBox={[cols[col], rows[row], cols[col+1]-cols[col], rows[row+1]-rows[row]].join(' ')}
      preserveAspectRatio="none">
      <image href={import.meta.env.BASE_URL + 'plush/' + sheet + '.png'} width="1254" height="1254"/>
    </svg>
  )
}

export default function Plush({ index }) {
  const [, kind, , , , grade, style] = toys[index]
  const [sheet, cell] = portrait(index, kind, grade)
  const charm = charms.indexOf(style)
  const hat = ['wizard','glasses','rain'].includes(style)
  const hairpin = ['flower','leaf','cherry'].includes(style)
  const badge = grade === '전설' ? 14 : grade === '희귀' ? 15 : null
  const dressed = charm >= 0
  return (
    <svg className="plush" viewBox="0 0 200 200" aria-hidden="true">
      <Tile sheet={sheet} cell={cell} size={dressed ? 174 : 194} x={dressed ? 13 : 3} y={dressed ? 20 : 3}/>
      {dressed && <g className="plush-charm">
        {hat ? <Tile sheet="charms" cell={charm} x={102} y={0} size={78}/> :
          hairpin ? <Tile sheet="charms" cell={charm} x={129} y={19} size={57}/> :
          <Tile sheet="charms" cell={charm} x={117} y={119} size={72}/>}
        {badge !== null && <Tile sheet="charms" cell={badge} x={6} y={4} size={48}/>}
      </g>}
    </svg>
  )
}
