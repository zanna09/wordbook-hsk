import { useEffect, useRef, useState } from 'react'
import { eligible } from './quiz.js'
import { REVIEW_SIZE } from './review.js'

// 블록(컴포넌트): 시험을 시작하기 전에 어떤 단어로 볼지 고르는 화면
// 스티커(props): dayName 은 "오늘의 단어" 같은 이름, dayWords 는 그날 단어, learned 는 지금까지의 단어,
//               untested 는 그중에서 이번 바퀴에 아직 시험 안 본 단어,
//               onPickDay 와 onPickAll 은 고른 범위로 시험을 시작하는 일, onClose 는 단어장으로 돌아가는 일
function QuizPick({ custom, canListen, dayName, dayWords, learned, untested, onPickDay, onPickAll, onClose }) {
  const [mode, setMode] = useState('mixed')
  const heading = useRef(null)

  // 화면이 열리면 키보드 위치를 제목으로 옮긴다
  useEffect(() => {
    heading.current?.focus()
  }, [])

  // 첫날처럼 배운 단어가 그날 단어뿐이면, 두 시험이 똑같아서 하나는 잠가 둔다
  const isSame = learned.every((item) => dayWords.includes(item))

  const selected = eligible(dayWords, mode)
  const remaining = eligible(untested, mode)
  let allText = `${remaining.length}문항`
  if (remaining.length > REVIEW_SIZE) allText = `${REVIEW_SIZE}문항, 남은 단어 ${remaining.length}개`
  if (isSame) allText = '내일부터 열립니다'

  return (
    <section className="quiz">
      <h1 ref={heading} tabIndex={-1}>
        시험 설정
      </h1>

      <div className="modes" role="group" aria-label="시험 유형">
        {Object.entries({mixed: '단어·뜻', pinyin: '병음', blank: '예문 빈칸', audio: '듣기'}).map(([key, label]) =>
          <button key={key} className="line-button" aria-pressed={mode === key}
            disabled={(key === 'audio' && !canListen) || (key === 'blank' && !eligible(custom ? dayWords : learned, 'blank').length)} onClick={() => setMode(key)}>{label}</button>)}
      </div>
      {!canListen && <small>듣기 시험에는 기기의 중국어 음성이 필요합니다</small>}
      {mode === 'blank' && <small>예문이 있는 5급 300개에서만 출제합니다</small>}
      <p>범위를 선택하면 시작합니다</p>
      <div className="choices">
        <button type="button" className="choice pick" disabled={!selected.length} onClick={() => onPickDay(mode, selected)}>
          <span className="pick-name">{dayName}</span>
          <span>{selected.length ? selected.length + '문항' : '예문 없음'}</span>
        </button>
        {!custom && <button type="button" className="choice pick" disabled={isSame || !remaining.length} onClick={() => onPickAll(mode)}>
          <span className="pick-name">지금까지의 단어</span>
          <span>{allText}</span>
        </button>}
      </div>

      <div className="quiz-buttons">
        <button type="button" className="line-button" onClick={onClose}>
          단어장으로
        </button>
      </div>
    </section>
  )
}

export default QuizPick
