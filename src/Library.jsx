import { useState } from 'react'
import { ALIKE } from './quiz.js'
import { allWords, scopes, words } from './words.js'
import { dateText } from './days.js'

// 블록(컴포넌트): 단어 찾기. 찾을 글, 급수, 즐겨찾기를 고르고, 편집을 누르면 단어를 더하거나 지울 수 있다
// 스티커(props): level 은 고른 급수('all' 이면 전체), isEditing 은 편집 중인지, count 는 찾은 단어 개수
export function Library({ query, setQuery, level, setLevel, saved, setSaved, isEditing, setIsEditing, count }) {
  return (
    <section className="library">
      <input type="search" aria-label="단어 검색" placeholder="한자, 병음, 한국어 뜻 검색"
        value={query} onChange={event => setQuery(event.target.value)} />
      <select className="scope-picker" aria-label="찾을 급수" value={level} onChange={event => setLevel(event.target.value)}>
        <option value="all">전체</option>
        {Object.entries(scopes).map(([name, { label }]) => <option key={name} value={name}>{label}</option>)}
      </select>
      <button className="line-button" aria-pressed={saved} onClick={() => setSaved(!saved)}>
        {saved ? '★' : '☆'} 즐겨찾기
      </button>
      <button className="line-button" aria-pressed={isEditing} onClick={() => setIsEditing(!isEditing)}>편집</button>
      <small role="status">{count.toLocaleString('ko-KR')}개</small>
    </section>
  )
}

export function Compare() {
  const [group, setGroup] = useState(0)
  return (
    <details className="insights">
      <summary>헷갈리는 단어 비교 · {ALIKE.length}묶음</summary>
      <select aria-label="비교할 단어" value={group} onChange={event => setGroup(Number(event.target.value))}>
        {ALIKE.map((list, index) => <option key={list[0]} value={index}>{list.join(' · ')}</option>)}
      </select>
      <div className="compare">
        {ALIKE[group].map(name => {
          const item = allWords.find(entry => entry.word === name)
          return item && <article key={name}>
            <span className="word" lang="zh-CN">{name}</span> <span className="pinyin">{item.pinyin}</span>
            <p>{item.meaning}</p>
            <p lang="zh-CN">{item.example}</p>
            {item.translation}
          </article>
        })}
      </div>
    </details>
  )
}

export function Insights({ dates, review, memorized, due, onReview }) {
  const stages = [0, 0, 0]
  for (const word of memorized) {
    const step = review[word]?.step ?? 0
    stages[step >= 3 ? 2 : step >= 1 ? 1 : 0]++
  }
  return (
    <details className="insights">
      <summary>학습 기록　·　누적 암기 {memorized.length} / {words.length}　·　복습 {due}개</summary>
      <h3>최근 14일</h3>
      <div className="calendar">
        {Array.from({length: 14}, (_, i) => {
          const day = dateText(i - 13)
          const active = dates.includes(day)
          return <span key={day} data-active={active} aria-label={day + (active ? ' 학습함' : ' 기록 없음')}>
            {day.slice(5).replace('-', '/')}<br />{active ? '✓' : '·'}
          </span>
        })}
      </div>
      <h3>복습 간격별 단어 수</h3>
      <p>첫 암기 {stages[0]}개　·　3~7일 {stages[1]}개　·　14~30일 {stages[2]}개</p>
      {due > 0 && <button className="line-button main-button" onClick={onReview}>복습만 시작</button>}
    </details>
  )
}
