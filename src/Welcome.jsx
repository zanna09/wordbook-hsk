import { useRef, useState } from 'react'
import { CHOICES } from './days.js'
import QuietButton from './QuietButton.jsx'
import { scopes, wordsIn } from './words.js'

// 블록(컴포넌트): 처음 온 사람에게만 보이는 첫 화면. 급수를 누르고, 하루 개수를 누르면 바로 단어장이 열린다
// 스티커(props): onStart 는 고른 급수와 하루 개수로 단어장을 여는 일
function Welcome({ onStart }) {
  // 스위치(useState): 고른 급수. 아직 안 골랐으면 null
  const [picked, setPicked] = useState(null)
  const question = useRef(null)

  // 누른 버튼은 사라지니까, 키보드 위치를 새 질문으로 옮긴다. 화면을 읽어 주는 기기도 새 질문을 읽는다
  function pick(name) {
    setPicked(name)
    question.current.focus()
  }

  const total = picked ? wordsIn(picked).length : 0

  return (
    <main className="wordbook quiz-screen welcome">
      <img src={import.meta.env.BASE_URL + 'plush/hello.png'} alt="" width="720" height="239" />
      <h1>단어를 외우고 인형을 뽑아봐요</h1>
      <h2 id="welcome-question" ref={question} tabIndex={-1}>
        {picked ? `${scopes[picked].label}, 하루에 몇 개 외울까요?` : '몇 급을 공부할까요?'}
      </h2>

      {picked ? (
        <>
          <div className="welcome-picks is-counts" role="group" aria-labelledby="welcome-question">
            {CHOICES.map((count) => (
              <button key={count} type="button" onClick={() => onStart(picked, count)}>
                <strong>{count}개</strong>
                <span>{Math.ceil(total / count)}일 완성</span>
              </button>
            ))}
          </div>
          <QuietButton icon="back" name="급수 다시 고르기" onClick={() => pick(null)} />
        </>
      ) : (
        <div className="welcome-picks" role="group" aria-labelledby="welcome-question">
          {Object.entries(scopes).map(([name, { label }]) => (
            <button key={name} type="button" onClick={() => pick(name)}>
              <strong>{label}</strong>
              <span>{wordsIn(name).length.toLocaleString('ko-KR')}개</span>
            </button>
          ))}
        </div>
      )}
    </main>
  )
}

export default Welcome
