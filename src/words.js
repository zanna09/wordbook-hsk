import base from './words.json' with { type: 'json' }
import { readList, saveList } from './lists.js'

// 단어는 모두 words.json 에 있다. 새 단어는 그 파일의 맨 끝에 한 줄 더한다
// 중간에 끼워 넣으면 날마다 나오는 단어가 밀리니까, 꼭 맨 끝에 넣는다

// 학습 범위 네 개. levels 는 words.json 의 level 숫자
export const scopes = {
  basic: { label: '1~3급', levels: [1, 2, 3] },
  fourth: { label: '4급', levels: [4] },
  fifth: { label: '5급', levels: [5] },
  sixth: { label: '6급', levels: [6] },
}

// 이 브라우저에서 더한 단어와 지운 단어를 적는 메모장. words.json 은 그대로 두고 따로 적어서,
// 나중에 words.json 에 단어가 늘어도 전에 온 사람에게 새 단어가 저절로 보인다
export const ADDED = 'hsk-added-words'
export const REMOVED = 'hsk-removed-words'

const official = new Map(base.map((item) => [item.word, item]))
let added = readAdded()
export let removed = readRemoved() // 지운 순서대로. 맨 끝이 마지막에 지운 단어

function readAdded() {
  const seen = new Set()
  return readList(ADDED).filter((item) => {
    const isWhole =
      ['word', 'pinyin', 'meaning'].every((name) => typeof item?.[name] === 'string' && item[name]) &&
      Number.isInteger(item.level) && item.level >= 1 && item.level <= 6 &&
      Number.isInteger(item.at) && item.at >= 0
    if (!isWhole || seen.has(item.word)) return false
    seen.add(item.word)
    return true
  })
}

function readRemoved() {
  return [...new Set(readList(REMOVED).filter((word) => typeof word === 'string'))]
}

// 지우지 않은 단어인지
export function isShown(item) {
  return !removed.includes(item.word)
}

// 그 범위의 단어를 날마다 나올 순서대로 세운다. 지운 단어도 자리는 지켜서, 다른 날의 단어가 밀리지 않는다
// 더한 단어는 at 번째에 끼운다. 나중에 words.json 에도 생긴 단어면 그 내용으로 보여 준다
function slotsOf(name) {
  const { levels } = scopes[name]
  const mine = new Set(added.map((item) => item.word))
  const list = base.filter((item) => levels.includes(item.level) && !mine.has(item.word))
  for (const item of added) {
    if (levels.includes(item.level)) list.splice(item.at, 0, official.get(item.word) ?? item)
  }
  return list
}

// 그 범위에서 보이는 단어. 'all' 이면 모든 급수이고, 더한 단어가 맨 앞에 온다
export function wordsIn(name) {
  if (name !== 'all') return slotsOf(name).filter(isShown)
  const mine = new Set(added.map((item) => item.word))
  return [
    ...added.map((item) => official.get(item.word) ?? item).reverse(),
    ...base.filter((item) => !mine.has(item.word)),
  ].filter(isShown)
}

export const scopeKey = 'hsk5-include-lower'

// 이전 혼합 설정은 해당 범위의 가장 높은 급수로 연다.
function scopeName(value) {
  if (value === 'all') return 'sixth'
  return Object.hasOwn(scopes, value) ? value : 'fifth'
}
export function readScope() {
  try { return scopeName(localStorage.getItem(scopeKey)) } catch { return 'fifth' }
}

// scope 는 고른 범위, slots 는 그 범위의 자리(지운 단어까지), words 는 그중 보이는 단어,
// allWords 는 모든 급수의 보이는 단어
export let scope = readScope()
export let slots
export let words
export let allWords
rebuild()

function rebuild() {
  slots = slotsOf(scope)
  words = slots.filter(isShown)
  allWords = wordsIn('all')
}

export function selectScope(value) {
  scope = scopeName(value)
  rebuild()
  try { localStorage.setItem(scopeKey, scope) } catch { /* 현재 창에서만 적용 */ }
}

// 메모장에 적힌 더한 단어와 지운 단어를 다시 읽는다(다른 창에서 바꿨거나, 기록을 가져왔을 때)
export function refreshWords() {
  added = readAdded()
  removed = readRemoved()
  rebuild()
}

function saveEdits() {
  saveList(ADDED, added)
  saveList(REMOVED, removed)
  rebuild()
}

// 단어를 더한다. 이미 있으면 false. 지웠던 words.json 의 단어면 다시 보이게만 한다
// item 은 { word, pinyin, meaning, level, at }. at 은 그 범위의 몇 번째 자리인지
export function addWord(item) {
  if (allWords.some((one) => one.word === item.word)) return false

  if (!official.has(item.word)) added = [...added.filter((one) => one.word !== item.word), item]
  removed = removed.filter((word) => word !== item.word)
  saveEdits()
  return true
}

export function removeWord(word) {
  removed = [...removed.filter((one) => one !== word), word]
  saveEdits()
}

// 마지막에 지운 단어부터 하나씩 되돌린다
export function restoreWord() {
  removed = removed.slice(0, -1)
  saveEdits()
}
