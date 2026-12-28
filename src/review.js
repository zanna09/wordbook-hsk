import { dateText } from './days.js'

// 외운 단어를 며칠 뒤에 다시 보여 줄지. 맞힐 때마다 다음 칸으로 가서 점점 뜸해진다
// 마지막 칸에 닿으면 30일마다 다시 나온다. 숫자를 바꾸면 복습하는 때가 달라진다
const GAPS = [1, 3, 7, 14, 30]

// 한 번에 나오는 개수. 암기에 섞이는 복습도, 지금까지의 단어 시험도 무작위로 이만큼씩 나온다
// 나머지는 이어서 할 수 있어서, 결국 모든 단어를 복습한다
export const REVIEW_SIZE = 20

// 복습할 날을 적는 메모장. { 珍惜: { step: 0, due: '2026-01-06' } } 처럼
// step 은 몇 번째 칸인지, due 는 다시 볼 날이다
export const REVIEW = 'hsk5-wordbook-review'

export function readReview() {
  try {
    const review = JSON.parse(localStorage.getItem(REVIEW))
    return review !== null && typeof review === 'object' && !Array.isArray(review) ? review : {}
  } catch {
    return {}
  }
}

export function saveReview(review) {
  try {
    localStorage.setItem(REVIEW, JSON.stringify(review))
  } catch {
    // 메모장을 못 쓰는 브라우저에서는 창을 닫으면 사라진다
  }
}

// 외웠으면(true) 다음에 볼 날을 정하고, 아니면(false) 지운다. 새로 외우면 첫 칸부터 다시 시작한다
export function schedule(review, word, isKnown) {
  const next = { ...review }
  delete next[word]
  if (!isKnown) return next

  const old = review[word]
  if (old && old.due > dateText()) return review // 아직 볼 때가 아니면 그대로. 하루에 여러 번 맞혀도 한 번으로 친다

  const step = old ? Math.min(old.step + 1, GAPS.length - 1) : 0
  next[word] = { step, due: dateText(GAPS[step]) }
  return next
}

// 오늘 복습할 단어 전부
// passed 는 어제까지 나온 단어. 복습이 생기기 전에 외워서 날짜가 없는 단어는 바로 복습한다
export function dueWords(memorizedWords, review, passed) {
  const today = dateText()
  const dueOf = (item) => review[item.word]?.due ?? (passed.includes(item) ? '' : '9999')
  return memorizedWords.filter((item) => dueOf(item) <= today)
}
