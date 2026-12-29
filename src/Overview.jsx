import ToyBox from './ToyBox.jsx'
import { dateText } from './days.js'

// 블록(컴포넌트): 며칠째 이어서 공부했는지 세어서 인형 칸에 넘긴다
// 스티커(props): earned 는 지금까지 외운 개수, dates 는 공부한 날짜 목록,
//               나머지(rest)는 인형 칸에 그대로 넘긴다
export default function Overview({ earned, dates, ...rest }) {
  const days = new Set(dates)
  const offset = days.has(dateText()) ? 0 : 1
  let streak = 0
  while (days.has(dateText(-offset - streak))) streak++

  return <ToyBox earned={earned} streak={streak} {...rest} />
}
