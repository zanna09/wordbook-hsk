const colors = ['#ec827c', '#9cc7ea', '#ffc457', '#b699d9', '#88c7ac']
const balls = [
  [12,61,20],[33,58,-33],[55,57,22],[76,58,-20],[93,64,45],
  [23,34,-24],[51,31,28],[81,34,-36],[40,9,31],[69,8,-14],
  [9,5,35],[96,3,-20],
]

export default function Gacha({ opening, canPick, onPick }) {
  return (
    <div className="gacha-scene" data-running={opening}>
      <div className="gacha-cabinet">
        <div className="gacha-sign" aria-hidden="true">✦　GACHA　✦</div>
        <div className="gacha-glass" aria-hidden="true">
          {balls.map(([x,y,angle], i) => <i key={i} style={{
            left: x+'%', bottom: y+'%', '--shell': colors[i % colors.length],
            '--angle': angle+'deg', '--lag': (i % 4)*.06+'s',
          }} />)}
        </div>
        <div className="gacha-panel">
          <button className="gacha-knob" aria-label="손잡이로 1회 돌리기 (1코인)"
            disabled={!canPick || opening} onClick={onPick} />
          <div className="coin-slot" aria-hidden="true">
            {opening && <span className="gold-coin">★</span>}
          </div>
          <div className="gacha-chute" aria-hidden="true" />
        </div>
      </div>
      {opening && <div className="capsule" aria-hidden="true"><i>?</i></div>}
    </div>
  )
}
