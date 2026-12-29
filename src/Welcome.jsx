import { useState } from 'react'
import { CHOICES, readMemo } from './days.js'
import { MEMORIZED, readList } from './lists.js'
import { scope, scopes, wordsIn } from './words.js'

// 블록(컴포넌트): 맨 처음 화면. 급수와 하루 개수를 한 번에 고르고 시작을 누른다
// 쓰던 사람이 홈 버튼으로 오면 지금 급수와 개수가 골라져 있어서, 누르면 그대로 이어진다
// 스티커(props): isNew 는 처음 온 사람인지, onStart 는 고른 급수와 하루 개수로 단어장을 여는 일
function Welcome({ isNew, onStart }) {
  // 스위치(useState) 두 개: 고른 급수와, 직접 고른 하루 개수(아직 안 골랐으면 null)
  const [level, setLevel] = useState(isNew ? Object.keys(scopes)[0] : scope)
  const [picked, setPicked] = useState(null)

  // 그 급수를 하던 중이면 전에 고른 개수에서 시작한다. 직접 적은 개수(예: 15개)도 버튼으로 보여 준다
  const memo = isNew ? null : readMemo(level)
  const before = memo?.counts.at(-1) ?? CHOICES[0]
  const count = picked ?? before
  const choices = [...new Set([...CHOICES, before])].sort((a, b) => a - b)

  // 아직 못 외운 단어로 며칠이 걸리는지 센다
  const known = new Set(readList(MEMORIZED))
  const left = wordsIn(level).filter((item) => !known.has(item.word)).length

  return (
    <main className="wordbook quiz-screen welcome">
      <img src={import.meta.env.BASE_URL + 'plush/hello.png'} alt="" width="720" height="239" />
      <h1>단어 외우고 인형 뽑자!</h1>

      <h2 id="welcome-level">몇 급을 공부할까요?</h2>
      <div className="welcome-picks" role="group" aria-labelledby="welcome-level">
        {Object.entries(scopes).map(([name, { label }]) => (
          <button
            key={name}
            type="button"
            aria-pressed={name === level}
            onClick={() => {
              setLevel(name)
              if (!isNew) setPicked(null) // 급수마다 하던 개수가 다르다
            }}
          >
            <strong>{label}</strong>
            <span>{wordsIn(name).length.toLocaleString('ko-KR')}개</span>
          </button>
        ))}
      </div>

      <h2 id="welcome-count">하루에 몇 개 외울까요?</h2>
      <div className="welcome-picks is-counts" role="group" aria-labelledby="welcome-count">
        {choices.map((choice) => (
          <button key={choice} type="button" aria-pressed={choice === count} onClick={() => setPicked(choice)}>
            <strong>{choice}개</strong>
            <span>{left > 0 ? `${Math.ceil(left / choice)}일 완성` : '완주'}</span>
          </button>
        ))}
      </div>

      <button type="button" className="welcome-start" onClick={() => onStart(level, count)}>
        {memo ? '이어서 하기' : '시작'}
      </button>
    </main>
  )
}

export default Welcome
