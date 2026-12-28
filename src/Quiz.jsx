import { speak } from './listen.js'
import SoundButton from './SoundButton.jsx'
import { reward } from './feedback.js'
import { useEffect, useRef, useState } from 'react'
import { makeQuiz } from './quiz.js'

// 블록(컴포넌트): 시험 화면. 문제를 하나씩 보여 주고, 끝나면 결과를 보여 준다
// 스티커(props): items 는 시험 볼 단어, pool 은 틀린 보기로 쓸 단어, onGrade 는 한 문제를 채점하는 일,
//               onRetry 는 틀린 것만 다시 푸는 일, onNext 는 다음 단어로 이어서 푸는 일(없으면 null),
//               onNote 는 오답노트로 가는 일, onClose 는 단어장으로 돌아가는 일
function Quiz({ mode, items, pool, onGrade, onRetry, onNext, onNote, onClose }) {
  // 스위치(useState) 네 개: questions 는 시험지(시작할 때 한 번만 만든다), index 는 몇 번째 문제인지,
  // picked 는 고른 단어(아직 안 골랐으면 null), wrong 은 틀린 단어 목록
  const [questions] = useState(() => makeQuiz(items, pool, mode))
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [streak, setStreak] = useState(0)
  const [wrong, setWrong] = useState([])
  const heading = useRef(null)

  // 문제가 바뀌면 키보드 위치를 새 문제로 옮긴다
  useEffect(() => {
    heading.current?.focus()
  }, [index])

  // 끝까지 풀었으면 결과를 보여 준다
  if (index === questions.length) {
    const right = questions.length - wrong.length
    return (
      <section className="quiz finished">
        <h1 ref={heading} tabIndex={-1}>
          {wrong.length === 0 ? `${right}문항 모두 정답` : `${questions.length}문항 중 ${right}문항 정답`}
        </h1>

        {wrong.length > 0 && (
          <ul className="wrong-list">
            {wrong.map((item) => (
              <li key={item.word}>
                <span className="word" lang="zh-CN" translate="no">{item.word}</span>
                <span className="pinyin" translate="no">{item.pinyin}</span>
                <span>{item.meaning}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="quiz-buttons">
          {wrong.length > 0 && (
            <>
              <button type="button" className="line-button main-button" onClick={() => onRetry(wrong)}>
                오답 다시 풀기
              </button>
              <button type="button" className="line-button" onClick={onNote}>
                오답노트
              </button>
            </>
          )}
          {onNext && (
            <button
              type="button"
              className={wrong.length > 0 ? 'line-button' : 'line-button main-button'}
              onClick={onNext}
            >
              이어서 풀기
            </button>
          )}
          <button type="button" className="line-button" onClick={onClose}>
            단어장으로
          </button>
        </div>
      </section>
    )
  }

  const { item, asksMeaning, choices } = questions[index]

  function pick(word) {
    const isRight = word === item.word
    setStreak(isRight ? streak + 1 : 0)
    if (isRight) reward(false, streak)
    setPicked(word)
    if (!isRight) setWrong([...wrong, item])
    onGrade(item.word, isRight)
  }

  function goNext() {
    if (index + 1 === questions.length) reward(true)
    setPicked(null)
    setIndex(index + 1)
  }

  // 고른 뒤에 보기마다 붙는 이름표: 정답은 right, 잘못 고른 것은 wrong
  function markOf(word) {
    if (picked === null) return undefined
    if (word === item.word) return 'right'
    return word === picked ? 'wrong' : 'other'
  }

  return (
    <section className="quiz">
      <div className="quiz-top">
        <SoundButton />
        <p>
          {index + 1} / {questions.length}
        </p>
        <button type="button" className="line-button" onClick={onClose}>
          마치기
        </button>
      </div>

      <h1 className="question" ref={heading} tabIndex={-1}>
        {mode === 'audio' ? (
          <button className="line-button main-button" onClick={() => speak(item.word)}>▶ 발음 듣기</button>
        ) : mode === 'blank' ? (
          <span className="sentence" lang="zh-CN">{item.example.replaceAll(item.word, '＿＿')}</span>
        ) : mode === 'pinyin' ? (
          <span className="ask-word" lang="zh-CN">{item.word}</span>
        ) : asksMeaning ? (
          <span className="ask-word" lang="zh-CN" translate="no">{item.word}</span>
        ) : (
          <span className="ask-meaning">{item.meaning}</span>
        )}
      </h1>

      <div className="choices" role="group" aria-label={mode === 'pinyin' ? '병음 고르기' : asksMeaning ? '뜻 고르기' : '단어 고르기'}>
        {choices.map((choice) => (
          <button
            key={choice.word}
            type="button"
            className={asksMeaning || mode === 'pinyin' ? 'choice' : 'choice choice-word'}
            data-mark={markOf(choice.word)}
            disabled={picked !== null}
            onClick={() => pick(choice.word)}
          >
            {mode === 'pinyin' ? <span className="pinyin">{choice.pinyin}</span> : asksMeaning ? choice.meaning : <span lang="zh-CN" translate="no">{choice.word}</span>}
          </button>
        ))}
      </div>

      <div className="quiz-result">
        {/* 고른 다음에 나오는 풀이: 정답 한 줄, 예문, 예문 해석 */}
        <div className="explain" aria-live="polite">
          {picked !== null && (
            <>
              <p className="verdict">
                <span>{picked === item.word ? (streak > 1 ? `${streak}문항 연속 정답` : '맞았습니다') : '틀렸습니다'}</span>
                <span className="example" lang="zh-CN" translate="no">{item.word}</span>
                <span className="pinyin" translate="no">{item.pinyin}</span>
                <span>{item.meaning}</span>
              </p>
              {item.example && <p className="example" lang="zh-CN" translate="no">{item.example}</p>}
              {item.translation && <p className="example-meaning">{item.translation}</p>}
            </>
          )}
        </div>
        {picked !== null && (
          <button type="button" className="line-button main-button" autoFocus onClick={goNext}>
            {index + 1 === questions.length ? '결과' : '다음'}
          </button>
        )}
      </div>
    </section>
  )
}

export default Quiz
