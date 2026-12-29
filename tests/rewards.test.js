import test from 'node:test'
import assert from 'node:assert/strict'
import { words, selectScope } from '../src/words.js'
import { progress, coinCount, giveFirstCoin, toys, drawBatch, EARNED, CREDIT, SHELF } from '../src/toys.js'

const memory = new Map()
Object.defineProperty(globalThis, 'localStorage', { value: {
  getItem: key => memory.get(key), setItem: (key, value) => memory.set(key, value),
}})

for (const level of ['basic', 'fourth', 'fifth', 'sixth']) {
  test(level + ' 완주', () => {
    memory.clear()
    selectScope(level)
    const all = words.map(item => item.word)
    const owned = [0, 1, 2, 3, 4, 5]
    memory.set(EARNED, JSON.stringify(all))
    memory.set(SHELF, JSON.stringify(owned))
    memory.set(CREDIT, '[0]')
    const points = progress([], words)
    assert.equal(coinCount(points), toys.length)
    assert.equal(progress(all, words, all[0], '2026-12-28'), points)
    while (owned.length < toys.length) {
      const count = toys.length - owned.length >= 10 ? 10 : 1
      const batch = drawBatch(owned, count, points, -1, null, 0)
      assert.equal(batch.length, count)
      owned.push(...batch)
    }
    assert.equal(new Set(owned).size, toys.length)
    assert.equal(coinCount(points) - owned.length, 0)
    assert.deepEqual(drawBatch(owned, 1, points, -1, null, 0), [])
  })
}

test('하루 한 번 보상, 복습 10개, 완주 전 상한과 마지막 코인', () => {
  memory.clear()
  selectScope('sixth')
  const known = words.slice(0, 10).map(item => item.word)
  const date = '2026-12-28'
  assert.equal(coinCount(progress(known, words, null, date)), 2)
  for (const word of known) progress(known, words, word, date)
  assert.equal(coinCount(progress(known, words)), 3)
  const all = words.map(item => item.word)
  for (let i = 0; i < 30; i++) progress(all.slice(0, -1), words, null, String(i))
  assert.equal(coinCount(progress([], words)), toys.length - 1)
  assert.equal(coinCount(progress(all, words)), toys.length)
})

test('처음 선물 1코인: 한 번만 주고, 그걸로 뽑아도 다음에 벌 코인이 줄지 않는다', () => {
  memory.clear()
  selectScope('fifth')
  giveFirstCoin()
  giveFirstCoin()
  const points = progress([], words)
  assert.equal(coinCount(points), 1)
  assert.equal(coinCount(progress([], words)), 1)

  const owned = drawBatch([], 1, points, -1, null, 0)
  assert.equal(owned.length, 1)
  assert.deepEqual(drawBatch(owned, 1, points, -1, null, 0), [])

  const all = words.map(item => item.word)
  assert.equal(coinCount(progress(all.slice(0, 9), words)) - owned.length, 0)
  assert.equal(coinCount(progress(all.slice(0, 10), words)) - owned.length, 1)
  assert.equal(coinCount(progress(all, words)), toys.length)
})
