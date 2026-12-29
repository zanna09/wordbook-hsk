import { useState } from 'react'
import { CHOICES } from './days.js'
import { scopes, wordsIn } from './words.js'

// 블록(컴포넌트): 처음 온 사람에게만 보이는 첫 화면. 급수와 하루 개수를 한 번에 고르고 시작을 누른다
// 스티커(props): onStart 는 고른 급수와 하루 개수로 단어장을 여는 일
function Welcome({ onStart }) {
  // 스위치(useState) 두 개: 고른 급수와 하루 개수. 처음에는 맨 앞의 것이 골라져 있다
  const [level, setLevel] = useState(Object.keys(scopes)[0])
  const [count, setCount] = useState(CHOICES[0])

  const total = wordsIn(level).length

  return (
    <main className="wordbook quiz-screen welcome">
      <img src={import.meta.env.BASE_URL + 'plush/hello.png'} alt="" width="720" height="239" />
      <h1>단어를 외우고 인형을 뽑아봐요</h1>

      <h2 id="welcome-level">몇 급을 공부할까요?</h2>
      <div className="welcome-picks" role="group" aria-labelledby="welcome-level">
        {Object.entries(scopes).map(([name, { label }]) => (
          <button key={name} type="button" aria-pressed={name === level} onClick={() => setLevel(name)}>
            <strong>{label}</strong>
            <span>{wordsIn(name).length.toLocaleString('ko-KR')}개</span>
          </button>
        ))}
      </div>

      <h2 id="welcome-count">하루에 몇 개 외울까요?</h2>
      <div className="welcome-picks is-counts" role="group" aria-labelledby="welcome-count">
        {CHOICES.map((choice) => (
          <button key={choice} type="button" aria-pressed={choice === count} onClick={() => setCount(choice)}>
            <strong>{choice}개</strong>
            <span>{Math.ceil(total / choice)}일 완성</span>
          </button>
        ))}
      </div>

      <button type="button" className="welcome-start" onClick={() => onStart(level, count)}>
        시작
      </button>
    </main>
  )
}

export default Welcome
