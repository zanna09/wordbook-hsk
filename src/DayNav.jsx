import { PER_DAY, isReview } from './days.js'

// 블록(컴포넌트): 며칠째인지 보여 주고, 지난 날로 오가는 버튼
// 스티커(props): day 는 지금 보고 있는 날, today 는 오늘, onMove 는 날을 바꾸는 일
function DayNav({ day, today, onMove }) {
  return (
    <nav className="day-nav" aria-label="날짜">
      <div className="day-buttons">
        <button type="button" disabled={day === 1} onClick={() => onMove(day - 1)}>
          이전 날
        </button>
        <strong aria-live="polite">{day}일째</strong>
        <button type="button" disabled={day === today} onClick={() => onMove(day + 1)}>
          다음 날
        </button>
      </div>

      {day < today ? (
        <button type="button" className="day-back" onClick={() => onMove(today)}>
          오늘({today}일째)로 돌아가기
        </button>
      ) : (
        <p>{isReview(day + 1) ? `내일은 배운 단어 ${PER_DAY}개를 복습해요` : `내일 새 단어 ${PER_DAY}개가 열려요`}</p>
      )}
    </nav>
  )
}

export default DayNav
