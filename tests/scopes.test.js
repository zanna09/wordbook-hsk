import test from 'node:test'
import assert from 'node:assert/strict'
import { words, selectScope, readScope, scopeKey } from '../src/words.js'
import { checkToday, jumpTo, wordsOf } from '../src/days.js'
import { eligible, makeQuiz } from '../src/quiz.js'
import { coinCount, progress, toys } from '../src/toys.js'

const memory = new Map()
Object.defineProperty(globalThis, 'localStorage', { value: {
  getItem: key => memory.get(key), setItem: (key, value) => memory.set(key, value),
}})

test('이전 설정과 범위별 진도를 보존한다', () => {
  memory.set(scopeKey, 'true')
  assert.equal(readScope(), 'fifth')
  memory.set(scopeKey, 'all')
  assert.equal(readScope(), 'sixth')
  memory.set(scopeKey, 'false')
  assert.equal(readScope(), 'fifth')
  const sizes = { basic: 595, fourth: 598, fifth: 1298, sixth: 2500 }
  let day = 1
  for (const [key, size] of Object.entries(sizes)) {
    selectScope(key)
    assert.equal(words.length, size)
    assert.equal(new Set(words.map(item => item.word)).size, size)
    assert.equal(checkToday().length, 1)
    jumpTo(day++, [10])
  }
  day = 1
  for (const key of Object.keys(sizes)) {
    selectScope(key)
    assert.equal(readScope(), key)
    assert.equal(checkToday().length, day++)
  }
})

test('6급 병음과 뜻, 시험과 완주 보상을 확인한다', () => {
  selectScope('sixth')
  assert.ok(words.every(item => item.word && item.meaning && item.pinyin && !item.pinyin.includes(':')))
  const day = wordsOf(1, [10])
  assert.equal(eligible(day, 'blank').length, 0)
  for (const mode of ['mixed', 'pinyin', 'audio']) {
    assert.ok(makeQuiz(day, day, mode).every(question => question.choices.length === 4))
  }
  assert.equal(coinCount(progress(words.map(item => item.word), words)), toys.length)
})

test('직접 입력한 하루 목표를 저장하고 지난 날짜의 단어는 유지한다', async () => {
  const { chooseCount, daysLeft } = await import('../src/days.js')
  memory.clear()
  selectScope('sixth')
  jumpTo(2, [10])
  const counts = chooseCount(17)
  assert.deepEqual(checkToday(), [10, 17])
  assert.deepEqual(wordsOf(1, counts), words.slice(0, 10))
  assert.deepEqual(wordsOf(2, counts), words.slice(10, 27))
  assert.deepEqual(wordsOf(3, counts), words.slice(27, 44))
  assert.equal(daysLeft(counts, []), Math.ceil((2500 - 27) / 17))
  for (const invalid of [0, -1, 2.5, 2501]) assert.deepEqual(chooseCount(invalid), counts)
  assert.equal(chooseCount(1).at(-1), 1)
  assert.equal(chooseCount(2500).at(-1), 2500)
})
