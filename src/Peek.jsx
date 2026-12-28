// 블록(컴포넌트): 눌러서 확인하는 칸 묶음. 왼쪽 큰 칸과, 하나씩 여는 오른쪽 작은 칸 두 개
// 하나라도 열면 큰 칸은 할 일이 없어져서 사라지고, 두 줄이 가로로 넓어진다
// 스티커(props): className 은 모양 이름, big 은 큰 칸의 이름(null 이면 자리만 비워 둔다),
//               bigOpens 는 큰 칸이 여는 것의 이름 목록, parts 는 위아래 두 줄의 내용,
//               hasSmall 은 작은 칸도 있는지, seen 은 이미 연 것의 이름 목록, onSee 는 여는 일
function Peek({ className, big, bigOpens, parts, hasSmall, seen, onSee }) {
  const isClosed = parts.every((part) => !seen.includes(part.name))
  const isOpen = parts.every((part) => seen.includes(part.name))

  let state = ''
  if (isClosed) state = 'is-closed'
  if (isOpen) state = 'is-open'

  return (
    <div className={`peek-pair ${className} ${state}`}>
      {isClosed && big && (
        <button type="button" className="peek peek-big" onClick={() => onSee(bigOpens)}>
          {big}
        </button>
      )}

      {(hasSmall || !isClosed) &&
        parts.map((part) =>
          seen.includes(part.name) ? (
            <div key={part.name} className="peek-answer">
              {part.content}
            </div>
          ) : (
            <button
              key={part.name}
              type="button"
              className="peek"
              onClick={() => onSee([part.name])}
            >
              {part.label}
            </button>
          ),
        )}
    </div>
  )
}

export default Peek
