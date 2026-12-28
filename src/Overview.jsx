import { includeLower } from './words.js'
import ToyBox from './ToyBox.jsx'
import ProgressLine from './ProgressLine.jsx'
import { dateText } from './days.js'

// 블록(컴포넌트): 오늘 얼마나 외웠는지와, 인형 도감
// 스티커(props): earned 는 지금까지 외운 개수, done 은 오늘 외운 개수, total 은 오늘의 단어 개수,
//               dates 는 공부한 날짜 목록
export default function Overview({ earned, done, total, dates }) {
  const days = new Set(dates)
  const offset = days.has(dateText()) ? 0 : 1
  let streak = 0
  while (days.has(dateText(-offset - streak))) streak++

  return (
    <section className="overview" aria-label="오늘의 학습 현황">
      <div>
        <small>{includeLower ? '1~5급 혼합' : '오늘의 목표'}　·　{streak}일 연속 학습</small>
        <ProgressLine done={done} total={total} />
        <ToyBox earned={earned} />
      </div>
    </section>
  )
}
