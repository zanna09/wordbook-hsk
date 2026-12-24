import { words } from './words.js'

// 하루에 배우는 개수. 5로 바꾸면 하루 5개가 된다
export const PER_DAY = 10

// localStorage: 브라우저 안의 작은 메모장. 껐다 켜도 남는다
const MEMO_NAME = 'hsk5-wordbook'

// 오늘 날짜를 2026-01-05 같은 글자로 만든다
function dateText() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const date = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${date}`
}

// 메모장에 적어 둔 것을 읽는다. 없거나 깨졌으면 null
function readMemo() {
  try {
    const memo = JSON.parse(localStorage.getItem(MEMO_NAME))
    return Number.isInteger(memo?.day) && memo.day > 0 ? memo : null
  } catch {
    return null
  }
}

// 오늘이 며칠째인지 센다. 처음 열면 1일째, 날짜가 바뀐 뒤 다시 열면 하루가 는다
// 며칠 쉬어도 하루만 늘어서, 건너뛰는 단어가 없다
export function checkToday() {
  const date = dateText()
  const memo = readMemo()
  let day = 1

  if (memo) {
    day = date > memo.date ? memo.day + 1 : memo.day
  }

  try {
    localStorage.setItem(MEMO_NAME, JSON.stringify({ day, date }))
  } catch {
    // 메모장을 못 쓰는 브라우저에서는 1일째만 보여 준다
  }

  return day
}

// 그날 배울 단어. 목록이 끝나면 처음으로 돌아가서 끝이 없다
export function wordsOf(day) {
  const start = (day - 1) * PER_DAY
  return Array.from({ length: PER_DAY }, (_, i) => words[(start + i) % words.length])
}

// 새 단어를 다 배우고 다시 보는 날인지
export function isReview(day) {
  return (day - 1) * PER_DAY >= words.length
}
