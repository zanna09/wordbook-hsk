import { EARNED, SHELF, PIN, DISPLAY, CREDIT, REWARDS, WISH } from './toys.js'
import { ADDED, REMOVED, scopeKey } from './words.js'
import { memoKeys, MEMO_NAME, dateText, readMemo } from './days.js'
import { ACTIVITY, FAVORITES, MEMORIZED, ROUND, VIEW, WRONG, readList } from './lists.js'
import { REVIEW } from './review.js'

// 이 단어장이 쓰는 메모장 전부
const NAMES = [...Object.values(memoKeys), scopeKey, MEMORIZED, WRONG, REVIEW, ROUND, VIEW, ACTIVITY, FAVORITES, EARNED, SHELF, PIN, DISPLAY, CREDIT, REWARDS, WISH, ADDED, REMOVED]

// 처음 온 사람인지. 급수를 고른 적이 없고, 공부한 흔적도 없으면 처음이다
// 1일째라는 메모만 있는 것은 흔적으로 치지 않는다. 단어장을 열기만 해도 적히기 때문이다
export function isFirstVisit() {
  try {
    return (
      localStorage.getItem(scopeKey) === null &&
      [MEMORIZED, WRONG, ACTIVITY, FAVORITES, SHELF, ADDED, REMOVED].every((name) => readList(name).length === 0) &&
      Object.keys(memoKeys).every((name) => (readMemo(name)?.counts.length ?? 1) === 1)
    )
  } catch {
    return true // 메모장을 못 쓰는 브라우저에서는 열 때마다 급수를 고른다
  }
}

// 기록을 파일로 내려받는다. 다른 컴퓨터나 다른 주소에서 가져올 수 있다
export function exportRecord() {
  const notes = {}
  for (const name of NAMES) {
    const note = localStorage.getItem(name)
    if (note !== null) notes[name] = note
  }

  const file = new Blob([JSON.stringify({ app: MEMO_NAME, notes }, null, 2)], {
    type: 'application/json',
  })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = `hsk5-${dateText()}.json`
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1000)
}

// 파일에서 기록을 꺼낸다. 이 단어장의 파일이 아니거나 깨졌으면 null
export async function readRecord(file) {
  try {
    const { app, notes } = JSON.parse(await file.text())
    const keys = Object.values(memoKeys).filter(key => key in notes)
    if (!keys.length) return null
    for (const key of keys) {
      const { day } = JSON.parse(notes[key])
      if (!Number.isInteger(day) || day < 1 || day > 10000) return null
    }
    const isMine = app === MEMO_NAME
    return isMine ? notes : null
  } catch {
    return null
  }
}

// 꺼낸 기록을 메모장에 적는다. 파일에 없는 것은 지워서 파일과 똑같이 만든다
export function applyRecord(notes) {
  for (const name of NAMES) {
    if (typeof notes[name] === 'string') localStorage.setItem(name, notes[name])
    else localStorage.removeItem(name)
  }
}
