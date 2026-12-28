import { daysLeft, hasNewWords } from './days.js'

// 블록(컴포넌트): 단어를 다 배울 때까지 남은 날. D-27, 마지막 날은 D-DAY, 끝나면 완주
// 스티커(props): counts 는 날마다 몇 개였는지 적은 목록, memorized 는 외운 단어 목록
function Goal({ counts, memorized }) {
  const left = daysLeft(counts, memorized)

  let goal = `D-${left}`
  if (left === 0) goal = 'D-DAY'
  if (!hasNewWords(counts.length, counts)) goal = '완주'

  return <p className="goal" aria-live="polite">{goal}</p>
}

export default Goal
