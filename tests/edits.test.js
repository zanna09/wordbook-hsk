import test from 'node:test'
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import {
  ADDED, REMOVED, addWord, allWords, refreshWords, removed, removeWord, restoreWord, selectScope, words, wordsIn,
} from '../src/words.js'
import { checkToday, jumpTo, openedWords, tomorrowPlace, wordsOf } from '../src/days.js'
import { findWords } from '../src/search.js'
import { isFirstVisit } from '../src/record.js'

const base = JSON.parse(readFileSync(new URL('../src/words.json', import.meta.url), 'utf8'))
const memory = new Map()
Object.defineProperty(globalThis, 'localStorage', { value: {
  getItem: key => memory.get(key) ?? null, setItem: (key, value) => memory.set(key, value),
}})
const names = list => list.map(item => item.word)

function fresh(level = 'fifth') {
  memory.clear()
  refreshWords()
  selectScope(level)
}

test('words.json: 빠진 내용과 겹치는 단어가 없다', () => {
  for (const item of base) {
    assert.ok(item.word && item.pinyin && item.meaning, JSON.stringify(item))
    assert.ok([1, 2, 3, 4, 5, 6].includes(item.level), item.word)
    assert.equal(Boolean(item.example), Boolean(item.translation), item.word)
  }
  assert.equal(new Set(names(base)).size, base.length)
})

test('처음 온 사람에게 words.json의 단어가 모두 보인다', () => {
  memory.clear()
  refreshWords()
  assert.equal(isFirstVisit(), true)
  assert.deepEqual(names(findWords('', false, [])), names(base))
  assert.equal(['basic', 'fourth', 'fifth', 'sixth'].reduce((sum, name) => sum + wordsIn(name).length, 0), base.length)
  selectScope('basic')
  assert.equal(isFirstVisit(), false)
})

test('급수를 고른 적이 없어도, 공부한 흔적이 있으면 첫 화면을 건너뛴다', () => {
  memory.clear()
  memory.set('hsk5-wordbook', '{"day":1,"date":"2026-12-01","counts":[10]}')
  assert.equal(isFirstVisit(), true)
  memory.set('hsk5-wordbook', '{"day":3,"date":"2026-12-03","counts":[10,10,10]}')
  assert.equal(isFirstVisit(), false)
  memory.clear()
  memory.set('hsk5-wordbook-memorized', '["珍惜"]')
  assert.equal(isFirstVisit(), false)
})

test('즐겨찾기와 급수로 좁혀 찾는다', () => {
  fresh()
  assert.deepEqual(names(findWords('', true, ['珍惜'])), ['珍惜'])
  assert.deepEqual(findWords('', true, []), [])
  assert.ok(findWords('ai', false, [], 'basic').every(item => item.level <= 3))
})

test('단어를 지워도 다른 날의 단어가 밀리지 않고, 되돌릴 수 있다', () => {
  fresh()
  const counts = jumpTo(3, [10])
  const [day1, day2, day3] = [1, 2, 3].map(day => names(wordsOf(day, counts)))
  removeWord(day1[0])
  removeWord(day3[4])
  assert.deepEqual(names(wordsOf(1, counts)), day1.slice(1))
  assert.deepEqual(names(wordsOf(2, counts)), day2)
  assert.equal(wordsOf(3, counts).length, 9)
  assert.equal(openedWords(3, counts).length, 28)
  assert.equal(allWords.length, base.length - 2)
  restoreWord()
  assert.deepEqual(names(wordsOf(3, counts)), day3)
  restoreWord()
  assert.deepEqual(names(words), names(base.filter(item => item.level === 5)))
})

test('더한 단어는 내일 나오고, 지난 날의 단어는 그대로다', () => {
  fresh()
  const counts = jumpTo(2, [10])
  const past = names(openedWords(2, counts))
  const mine = { word: '奶茶', pinyin: 'nǎichá', meaning: '밀크티', level: 5, at: tomorrowPlace('fifth') }
  assert.equal(addWord(mine), true)
  assert.equal(addWord(mine), false)
  assert.equal(addWord({ ...mine, word: '珍惜' }), false)
  assert.deepEqual(names(openedWords(2, counts)), past)
  assert.equal(wordsOf(3, counts)[0].word, '奶茶')
  assert.equal(allWords[0].word, '奶茶')
  assert.equal(tomorrowPlace('basic'), 0) // 아직 시작하지 않은 범위

  // 다시 열어도 남아 있고, 지웠다가 다시 더할 수 있다
  refreshWords()
  assert.equal(allWords[0].word, '奶茶')
  removeWord('奶茶')
  assert.equal(allWords.some(item => item.word === '奶茶'), false)
  assert.equal(addWord({ ...mine, meaning: '우유를 넣은 차' }), true)
  assert.equal(allWords[0].meaning, '우유를 넣은 차')
  assert.deepEqual(removed, [])
})

test('전에 지운 words.json의 단어를 다시 더하면 원래 내용으로 돌아온다', () => {
  fresh()
  removeWord('珍惜')
  assert.equal(addWord({ word: '珍惜', pinyin: 'x', meaning: 'x', level: 5, at: 0 }), true)
  assert.equal(allWords.find(item => item.word === '珍惜').meaning, '소중히 여기다')
  assert.equal(allWords.length, base.length)
})

test('깨진 메모가 있어도 단어장은 열린다', () => {
  memory.clear()
  memory.set(ADDED, '[null, {"word":"a"}, {"word":"好","pinyin":"hǎo","meaning":"좋다","level":9,"at":0}, 3]')
  memory.set(REMOVED, '[1, null, "珍惜", "珍惜"]')
  refreshWords()
  assert.equal(allWords.length, base.length - 1)
  assert.equal(checkToday().length, 1)
})

test('words.json에 단어를 더해 다시 올리면, 전에 온 사람에게도 새 단어가 보인다', async () => {
  // 전에 온 사람: 3일째까지 외웠고, 한 단어를 지우고 한 단어를 더했다
  fresh()
  const counts = jumpTo(3, [10])
  removeWord('珍惜')
  addWord({ word: '奶茶', pinyin: 'nǎichá', meaning: '밀크티', level: 5, at: tomorrowPlace('fifth') })
  const before = [1, 2, 3, 4].map(day => names(wordsOf(day, counts)))
  const total = allWords.length

  // 새로 올린 단어장: 맨 끝에 세 단어가 늘었고, 하나는 이 사람이 이미 더한 단어다
  const folder = mkdtempSync(join(tmpdir(), 'hsk-'))
  try {
    cpSync(fileURLToPath(new URL('../src', import.meta.url)), folder, { recursive: true })
    writeFileSync(join(folder, 'package.json'), '{"type":"module"}')
    writeFileSync(join(folder, 'words.json'), JSON.stringify([...base,
      { level: 5, word: '自拍', pinyin: 'zìpāi', meaning: '셀카' },
      { level: 5, word: '奶茶', pinyin: 'nǎichá', meaning: '버블티' },
      { level: 1, word: '网红', pinyin: 'wǎnghóng', meaning: '인플루언서' },
    ]))
    const load = name => import(pathToFileURL(join(folder, name)).href)
    const next = await load('words.js')
    const days = await load('days.js')

    assert.equal(next.allWords.length, total + 2)
    for (const word of ['自拍', '网红', '奶茶']) {
      assert.equal(next.allWords.filter(item => item.word === word).length, 1, word)
    }
    assert.equal(next.allWords.some(item => item.word === '珍惜'), false) // 지운 단어는 지운 채로
    assert.equal(next.allWords.find(item => item.word === '奶茶').meaning, '버블티')
    assert.deepEqual([1, 2, 3, 4].map(day => names(days.wordsOf(day, counts))), before) // 날짜별 단어는 그대로
    assert.equal(next.words.at(-1).word, '自拍')
  } finally {
    rmSync(folder, { recursive: true })
  }
})
