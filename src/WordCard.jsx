import { useState } from 'react'
import { speak } from './listen.js'

// 블록(컴포넌트): 단어 한 줄
// 스티커(props): word 는 단어, pinyin 은 발음, meaning 은 뜻,
//               example 은 예문, translation 은 예문 해석, canListen 은 들을 수 있는지,
//               isMemorized 는 외웠는지, onCheck 는 체크 칸을 눌렀을 때 하는 일,
//               favorite 는 별을 눌러 두었는지, onFavorite 는 별을 눌렀을 때 하는 일,
//               onRemove 는 단어를 지우는 일. 편집 중일 때만 있고, 그때는 별 자리에 X 가 나온다
function WordCard({ word, pinyin, meaning, example, translation, canListen, isMemorized, onCheck, favorite, onFavorite, onRemove }) {
  // 스위치(useState) 두 개: 뜻과 예문을 따로 연다. 보이면 true, 숨으면 false. 처음에는 둘 다 숨김
  const [showMeaning, setShowMeaning] = useState(false)
  const [showExample, setShowExample] = useState(false)

  return (
    <div className={isMemorized ? 'word-card is-done' : 'word-card'}>
      {/* 외운 단어에 체크하는 칸. 다시 누르면 지워진다 */}
      <button
        type="button"
        className="check"
        aria-pressed={isMemorized}
        aria-label={`${word} 암기 완료`}
        onClick={onCheck}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          {isMemorized && <path d="M7.5 12.4l3.2 3.2 6-6.6" />}
        </svg>
      </button>

      {/* 뜻과 예문: 늘 자리에 있지만 투명하다가, 자기 스위치가 켜지면 스르륵 나타난다 */}
      <div className={word.length > 3 ? 'row is-long' : 'row'}>
        <button
          type="button"
          className="word-button"
          aria-expanded={showMeaning}
          onClick={() => setShowMeaning(!showMeaning)}
        >
          {/* translate="no": 브라우저 자동 번역이 중국어를 바꾸지 못하게 */}
          <span className="word" lang="zh-CN" translate="no">{word}</span>
          <span className="answer">
            <span className="meaning" aria-hidden={!showMeaning}>
              <span className="pinyin" translate="no">{pinyin}</span>
              <span>{meaning}</span>
            </span>
          </span>
        </button>

        {/* 단어만 중국어로 읽어 준다 */}
        {canListen && (
          <button
            type="button"
            className="listen"
            style={{ '--letters': word.length }} // 글자 수만큼 떨어져서 단어 바로 뒤에 붙는다
            aria-label={`${word} 발음 듣기`}
            onClick={() => speak(word)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
              <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" />
            </svg>
          </button>
        )}

        {example && <button
          type="button"
          className="example-button"
          aria-expanded={showExample}
          onClick={() => setShowExample(!showExample)}
        >
          <span className="tip-label" aria-hidden={showExample}>예문</span>
          <span className="tip" aria-hidden={!showExample}>
            <span className="example" lang="zh-CN" translate="no">{example}</span>
            <span>{translation}</span>
          </span>
        </button>}

        {/* 즐겨찾기 별은 줄의 오른쪽 끝에 */}
        {onRemove ? (
          <button type="button" className="star remove" aria-label={`${word} 지우기`} onClick={onRemove}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        ) : (
          <button
            type="button"
            className="star"
            aria-label={`${word} 즐겨찾기`}
            aria-pressed={favorite}
            onClick={onFavorite}
          >
            {favorite ? '★' : '☆'}
          </button>
        )}
      </div>
    </div>
  )
}

export default WordCard
