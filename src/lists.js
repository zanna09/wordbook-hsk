// 단어 목록을 적어 두는 메모장 세 개. 며칠째인지 적는 메모장(days.js)과 따로 쓴다
export const MEMORIZED = 'hsk5-wordbook-memorized' // 외운 단어
export const WRONG = 'hsk5-wordbook-wrong' // 시험에서 틀린 단어
export const ROUND = 'hsk5-wordbook-round' // 지금까지의 단어를 한 바퀴 도는 동안 이미 시험 본 단어

// 목록을 읽는다. 없거나 깨졌으면 빈 목록
export function readList(name) {
  try {
    const list = JSON.parse(localStorage.getItem(name))
    return Array.isArray(list) ? list : []
  } catch {
    return []
  }
}

// 목록을 적는다
export function saveList(name, list) {
  try {
    localStorage.setItem(name, JSON.stringify(list))
  } catch {
    // 메모장을 못 쓰는 브라우저에서는 창을 닫으면 사라진다
  }
}

// 암기 화면의 보기 방식을 적는 메모장. 전체 보기면 'all', 따로 보기면 'split'
export const VIEW = 'hsk5-wordbook-view'

// 따로 보기인지 읽는다. 고른 적이 없으면 따로 보기
export function readIsSplit() {
  try {
    return localStorage.getItem(VIEW) !== 'all'
  } catch {
    return true
  }
}

// 고른 보기 방식을 적는다
export function saveIsSplit(isSplit) {
  try {
    localStorage.setItem(VIEW, isSplit ? 'split' : 'all')
  } catch {
    // 메모장을 못 쓰는 브라우저에서는 다음에 다시 고른다
  }
}

export const FAVORITES = 'hsk5-favorites'
export const ACTIVITY = 'hsk5-study-dates'
