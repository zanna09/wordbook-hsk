import { MEMORIZED, readList } from './lists.js'
import { words, slots, scope, isShown } from './words.js'

// 하루에 외울 개수. 화면의 버튼으로 고른다. 맨 앞이 처음 값이다
export const CHOICES = [10, 20, 30]
export function validCount(value) {
  return Number.isInteger(value) && value >= 1 && value <= words.length
}

// 메모에 적힌 개수가 맞는지. 단어를 지워서 전체가 줄어도, 전에 고른 개수는 그대로 믿는다
function isCount(value) {
  return Number.isInteger(value) && value >= 1 && value <= 10000
}

// localStorage: 브라우저 안의 작은 메모장. 껐다 켜도 남는다
export const MEMO_NAME = 'hsk5-wordbook'
export const MIXED_MEMO = MEMO_NAME + '-mixed'
export const memoKeys = {
  basic: 'hsk1-3-wordbook', fourth: 'hsk4-wordbook',
  fifth: MEMO_NAME, sixth: 'hsk6-wordbook',
  // 예전 혼합 진도도 백업과 복원 대상에 남겨 둔다.
  mixed: MIXED_MEMO,
  all: 'hsk6-wordbook-mixed',
}

// 날짜를 2026-01-05 같은 글자로 만든다. after 는 며칠 뒤인지(안 쓰면 오늘)
export function dateText(after = 0) {
  const now = new Date()
  now.setDate(now.getDate() + after)
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const date = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${date}`
}

// 메모장에 적어 둔 것을 읽는다. 없거나 깨졌으면 null
// counts 는 날마다 몇 개였는지 적은 목록이다. [10, 10, 30]이면 오늘은 3일째이고 30개
export function readMemo(name = scope) {
  try {
    const memo = JSON.parse(localStorage.getItem(memoKeys[name]))
    if (!Number.isInteger(memo?.day) || memo.day < 1) return null

    // 개수를 고르는 버튼이 생기기 전의 메모에는 counts 가 없다. 그때는 모두 10개였다
    const counts = Array.from({ length: memo.day }, (_, i) =>
      isCount(memo.counts?.[i]) ? memo.counts[i] : CHOICES[0],
    )
    return { date: memo.date, counts }
  } catch {
    return null
  }
}

function saveMemo(counts, date) {
  try {
    localStorage.setItem(memoKeys[scope], JSON.stringify({ day: counts.length, date, counts }))
  } catch {
    // 메모장을 못 쓰는 브라우저에서는 1일째만 보여 준다
  }
}

// 오늘까지 날마다 몇 개였는지 돌려준다. 목록의 길이가 곧 며칠째인지다
// 처음 열면 1일째, 날짜가 바뀐 뒤 다시 열면 하루가 는다. 새 날은 어제와 같은 개수로 시작한다
// 며칠 쉬어도 하루만 늘어서, 건너뛰는 단어가 없다. 미리 당겨서 다 외운 날만 지나간다
export function checkToday(defaultCount = CHOICES[0]) {
  const date = dateText()
  const memo = readMemo()
  let counts = [validCount(defaultCount) ? defaultCount : CHOICES[0]]

  if (memo) {
    counts = memo.counts
    if (date > memo.date) {
      const newDays = daysAhead(counts, readList(MEMORIZED)) + 1
      counts = [...counts, ...Array(newDays).fill(counts.at(-1))]
    }
  }

  saveMemo(counts, date)
  return counts
}

// 오늘 외울 개수를 바꾼다. 지난 날은 그대로 두고, 내일은 오늘 끝난 곳에서 이어진다
export function chooseCount(count) {
  const current = checkToday()
  if (!validCount(count)) return current
  const counts = [...current.slice(0, -1), count]
  saveMemo(counts, dateText())
  return counts
}

// 보고 있는 날까지 외운 것으로 하고, 그날을 오늘로 만든다. 내일은 그다음 날이 된다
export function jumpTo(day, counts) {
  const next = Array.from({ length: day }, (_, i) => countOf(i + 1, counts))
  saveMemo(next, dateText())
  return next
}

// 1일째로 돌아간다. 하루에 몇 개인지는 그대로 둔다
export function restart(counts) {
  try { for (const key of Object.values(memoKeys)) localStorage.removeItem(key) } catch { /* 저장 불가 */ }
  const next = [counts.at(-1)]
  saveMemo(next, dateText())
  return next
}

// 그날의 단어 개수. 아직 오지 않은 날은 오늘과 같은 개수로 본다
export function countOf(day, counts) {
  return counts[day - 1] ?? counts.at(-1)
}

// 그날 앞까지 지나간 단어의 개수
function countBefore(day, counts) {
  let sum = 0
  for (let one = 1; one < day; one++) sum += countOf(one, counts)
  return sum
}

// 그 범위에서 내일 첫 단어가 놓일 자리. 새로 더한 단어를 여기에 끼운다. 아직 시작하지 않은 범위면 맨 앞
export function tomorrowPlace(name) {
  const memo = readMemo(name)
  return memo ? countBefore(memo.counts.length + 1, memo.counts) : 0
}

// 그날 배울 단어. 목록이 끝나면 처음으로 돌아가서 끝이 없다. 지운 단어는 자리만 비운다
export function wordsOf(day, counts) {
  const start = countBefore(day, counts)
  // 마지막 새 단어 묶음에는 이미 배운 첫날 단어를 섞지 않는다.
  const length = start < slots.length ? Math.min(countOf(day, counts), slots.length - start) : countOf(day, counts)
  return Array.from({ length }, (_, i) => slots[(start + i) % slots.length]).filter(isShown)
}

// 그날까지 나온 단어 전부
export function openedWords(day, counts) {
  return slots.slice(0, countBefore(day + 1, counts)).filter(isShown)
}

// 그날 새 단어가 있는지. 없으면 배운 단어를 복습하는 날이다
export function hasNewWords(day, counts) {
  return countBefore(day, counts) < slots.length
}

// 내일부터 며칠치를 미리 당겨서 다 외웠는지. 하루라도 덜 외웠으면 거기서 멈춘다
function daysAhead(counts, memorized) {
  let ahead = 0
  let next = counts.length + 1
  while (
    hasNewWords(next, counts) &&
    wordsOf(next, counts).every((item) => memorized.includes(item.word))
  ) {
    ahead += 1
    next += 1
  }
  return ahead
}

// 오늘 고른 개수로 매일 하면, 오늘 말고 며칠이 더 남았는지. 오늘이 마지막이면 0
// 미리 당겨서 다 외운 날은 뺀다
export function daysLeft(counts, memorized) {
  const wordsLeft = Math.max(0, slots.length - countBefore(counts.length + 1, counts))
  return Math.ceil(wordsLeft / counts.at(-1)) - daysAhead(counts, memorized)
}
