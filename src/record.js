import { EARNED, SHELF, PIN, DISPLAY, CREDIT, REWARDS, WISH } from './toys.js'
import { scopeKey } from './words.js'
import { memoKeys, MEMO_NAME, dateText } from './days.js'
import { ACTIVITY, FAVORITES, MEMORIZED, ROUND, VIEW, WRONG } from './lists.js'
import { REVIEW } from './review.js'

// 이 단어장이 쓰는 메모장 전부
const NAMES = [...Object.values(memoKeys), scopeKey, MEMORIZED, WRONG, REVIEW, ROUND, VIEW, ACTIVITY, FAVORITES, EARNED, SHELF, PIN, DISPLAY, CREDIT, REWARDS, WISH]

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
