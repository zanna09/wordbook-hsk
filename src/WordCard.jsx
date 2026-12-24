import { useState } from 'react'
import { speak } from './listen.js'

// 블록(컴포넌트): 단어 한 줄
// 스티커(props): word 는 단어, pinyin 은 발음, meaning 은 뜻,
//               example 은 예문, translation 은 예문 해석, canListen 은 들을 수 있는지
function WordCard({ word, pinyin, meaning, example, translation, canListen }) {
  // 스위치(useState): 뜻이 보이면 true, 숨으면 false. 처음에는 숨김
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="word-card">
      <button
        type="button"
        className="word-button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="row">
          {/* translate="no": 브라우저 자동 번역이 중국어를 바꾸지 못하게 */}
          <span className="word" lang="zh-CN" translate="no">{word}</span>

          {/* 뜻과 예문: 늘 자리에 있지만 투명하다가, 스위치가 켜지면 스르륵 나타난다 */}
          <span className="answer">
            <span className="meaning" aria-hidden={!isOpen}>
              <span className="pinyin" translate="no">{pinyin}</span>
              <span>{meaning}</span>
            </span>
          </span>
          <span className="tip" aria-hidden={!isOpen}>
            <span className="example" lang="zh-CN" translate="no">{example}</span>
            <span>{translation}</span>
          </span>
        </span>
      </button>

      {/* 줄이 닫혀 있으면 단어만, 열려 있으면 예문까지 읽어 준다 */}
      {canListen && (
        <button
          type="button"
          className="listen"
          aria-label={isOpen ? `${word} 예문까지 듣기` : `${word} 발음 듣기`}
          onClick={() => speak(isOpen ? `${word}。${example}` : word)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
            <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" />
          </svg>
        </button>
      )}
    </div>
  )
}

export default WordCard
