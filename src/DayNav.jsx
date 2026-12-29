import QuietButton from './QuietButton.jsx'

// 블록(컴포넌트): 며칠째인지 보여 주고, 지난 날과 다음 날로 오가는 화살표
// 스티커(props): day 는 지금 보고 있는 날, today 는 오늘,
//               canGoNext 는 다음 날로 갈 수 있는지, onMove 는 날을 바꾸는 일,
//               onSave 는 이날까지 저장하는 일(저장할 수 없는 날이면 null),
//               children 은 며칠째 옆에 놓을 남은 날
function DayNav({ day, today, canGoNext, onMove, onSave, children }) {
  return (
    <nav className="day-nav" aria-label="날짜">
      <div className="day-buttons">
        <button
          type="button"
          className="day-arrow"
          aria-label="이전 날"
          disabled={day === 1}
          onClick={() => onMove(day - 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>
        <div className="day-now">
          <strong aria-live="polite">{day}일째</strong>
          {onSave && <QuietButton icon="bookmark" name="여기까지 저장" onClick={onSave} />}
        </div>
        <button
          type="button"
          className="day-arrow"
          aria-label="다음 날"
          disabled={!canGoNext}
          onClick={() => onMove(day + 1)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>

      {/* 오늘은 남은 날을, 다른 날은 같은 자리에 오늘로 돌아가는 버튼을 보여 준다 */}
      {day === today ? children : <QuietButton icon="back" name="오늘" onClick={() => onMove(today)} />}
    </nav>
  )
}

export default DayNav
