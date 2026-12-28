import SoundButton from './SoundButton.jsx'
import { reward } from './feedback.js'
import { useEffect, useRef, useState } from 'react'
import Peek from './Peek.jsx'
import ProgressLine from './ProgressLine.jsx'
import { speak } from './listen.js'
import { readIsSplit, saveIsSplit } from './lists.js'

// "한 번 더"를 누른 단어는 이만큼 다른 단어를 본 뒤에 다시 나온다. 크게 하면 더 늦게 나온다
const COME_BACK = 3

// 한 단어에서 확인할 것 네 가지: 성조, 뜻, 예문, 예문 해석
const ALL = ['pinyin', 'meaning', 'example', 'translation']

// 블록(컴포넌트): 한 단어씩 외우는 화면. 떠올리고, 눌러서 확인하고, 외웠는지 고른다
// 스티커(props): items 는 외울 단어, canListen 은 들을 수 있는지, onMark 는 외웠는지 적는 일,
//               onMore 는 남은 복습을 이어서 하는 일(없으면 null), onQuiz 는 시험을 시작하는 일, onClose 는 단어장으로 돌아가는 일
function Study({ favorites, onFavorite, items, canListen, onMark, onMore, onQuiz, onClose }) {
  // queue 는 남은 단어, index 는 보고 있는 위치, opened 는 눌러서 연 것,
  // isSplit 은 따로 보기인지(아니면 전체 보기), turn 은 몇 번째 카드인지. 바뀌면 카드를 새로 만들어서 다음 단어의 뜻이 미리 비치지 않는다
  const [queue, setQueue] = useState(items)
  const [index, setIndex] = useState(0)
  const [opened, setOpened] = useState([])
  const [isSplit, setIsSplit] = useState(readIsSplit)
  const [turn, setTurn] = useState(0)
  const focusSpot = useRef(null)

  // 카드가 바뀌거나 칸을 열면, 키보드 위치를 아직 안 연 첫 칸으로 옮긴다. 다 열었으면 카드에 둔다
  // 그래서 스페이스만 눌러도 차례로 열린다
  useEffect(() => {
    const spot = focusSpot.current
    const next = spot?.querySelector('.peek') ?? spot
    next?.focus({ preventScroll: true })
  }, [turn, index, opened, isSplit])

  // 줄이 비었으면 다 외운 것이다
  if (queue.length === 0) {
    return (
      <section className="quiz finished">
        <h1 ref={focusSpot} tabIndex={-1}>
          단어 {items.length}개를 모두 외웠습니다
        </h1>
        <p>총 {turn}회 학습 · 다시 본 횟수 {turn - items.length}회</p>
        <div className="quiz-buttons">
          {onMore && (
            <button type="button" className="line-button main-button" onClick={onMore}>
              이어서 복습
            </button>
          )}
          <button
            type="button"
            className={onMore ? 'line-button' : 'line-button main-button'}
            onClick={onQuiz}
          >
            시험
          </button>
          <button type="button" className="line-button" onClick={onClose}>
            단어장으로
          </button>
        </div>
      </section>
    )
  }

  const now = queue[index]

  function moveTo(next) {
    setIndex(next)
    setOpened([])
  }

  const done = items.length - queue.length

  // 지금 보이는 것. 전체 보기에서는 하나만 열어도 모두 보인다
  const seen = !isSplit && opened.length > 0 ? ALL : opened

  function see(names) {
    setOpened([...opened, ...names])
  }

  function chooseView(next) {
    setIsSplit(next)
    saveIsSplit(next)
  }

  // 외웠으면 줄에서 빠지고, 아니면 몇 칸 뒤에 다시 선다
  function answer(isKnown) {
    // 건너뛴 단어는 뒤로 보내고 현재 단어 다음부터 이어 간다.
    const rest = [...queue.slice(index + 1), ...queue.slice(0, index)]
    if (isKnown) reward(rest.length === 0)
    onMark(now.word, isKnown)
    setQueue(isKnown ? rest : [...rest.slice(0, COME_BACK), now, ...rest.slice(COME_BACK)])
    moveTo(0)
    setTurn(turn + 1)
  }

  // 키보드: 화살표는 화면의 화살표처럼 단어만 넘긴다. 기록은 바뀌지 않는다
  // 하나라도 연 다음 1은 "한 번 더", 2는 "암기 완료". 버튼이 놓인 순서와 같다
  function pressKey(event) {
    if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) return
    if (event.key === 'ArrowLeft' && index > 0) moveTo(index - 1)
    if (event.key === 'ArrowRight' && index < queue.length - 1) moveTo(index + 1)

    if (seen.length === 0) return
    if (event.key === '1') answer(false)
    if (event.key === '2') answer(true)
  }

  return (
    <section className="study" onKeyDown={pressKey}>
      <div className="quiz-top">
        <SoundButton />
        <ProgressLine done={done} total={items.length} />
        <button type="button" className="line-button" onClick={onClose}>
          마치기
        </button>
      </div>

      <div className="study-card" key={`${turn}-${index}`} ref={focusSpot} tabIndex={-1}>
        <div className="study-word">
          <button className="star" aria-label="즐겨찾기" aria-pressed={favorites.includes(now.word)}
            onClick={() => onFavorite(now.word)}>{favorites.includes(now.word) ? '★' : '☆'}</button>
          <h1 lang="zh-CN" translate="no">{now.word}</h1>
          {canListen && (
            <button
              type="button"
              className="listen"
              aria-label={`${now.word} 발음 듣기`}
              onClick={() => speak(now.word)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" />
                <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" />
              </svg>
            </button>
          )}
        </div>

        {/* 빈칸: 누르면 바랜 황토색으로 차면서 성조와 뜻이 나타난다 */}
        <Peek
          className="peek-word"
          big={isSplit ? '성조와 뜻' : '뜻 보기'}
          bigOpens={['pinyin', 'meaning']}
          parts={[
            {
              name: 'pinyin',
              label: '성조',
              content: <span className="pinyin" translate="no">{now.pinyin}</span>,
            },
            { name: 'meaning', label: '뜻', content: <span>{now.meaning}</span> },
          ]}
          hasSmall={isSplit}
          seen={seen}
          onSee={see}
        />

        {/* 예문은 중국어부터, 그다음 해석. 해석이 먼저 보이면 뜻을 알려 주는 셈이다
            전체 보기에서는 뜻과 함께 열리니까 자리만 비워 둔다 */}
        {now.example && <Peek
          className="peek-example"
          big={isSplit ? '예문' : null}
          bigOpens={['example']}
          parts={[
            {
              name: 'example',
              label: '예문',
              content: <span className="example" lang="zh-CN" translate="no">{now.example}</span>,
            },
            { name: 'translation', label: '해석', content: <span>{now.translation}</span> },
          ]}
          hasSmall={false}
          seen={seen}
          onSee={see}
        />}
      </div>

      {/* 하나라도 보기 전에는 숨겨 둔다. 자리는 그대로라 화면이 흔들리지 않는다 */}
      <div className={seen.length > 0 ? 'study-buttons' : 'study-buttons is-hidden'}>
        <button type="button" className="line-button" onClick={() => answer(false)}>
          한 번 더
        </button>
        <button type="button" className="line-button main-button" onClick={() => answer(true)}>
          암기 완료
        </button>
      </div>

      <nav className="study-nav" aria-label="남은 단어 이동">
        <button type="button" aria-label="이전 단어" disabled={index === 0}
          onClick={() => moveTo(index - 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7" /></svg>
        </button>
        <span aria-live="polite">{index + 1} / {queue.length}</span>
        <button type="button" aria-label="다음 단어" disabled={index === queue.length - 1}
          onClick={() => moveTo(index + 1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7" /></svg>
        </button>
      </nav>

      {/* 보기 방식. 고른 것은 다음에도 그대로다 */}
      <div className="study-view" role="group" aria-label="보기 방식">
        <button type="button" aria-pressed={!isSplit} onClick={() => chooseView(false)}>
          전체 보기
        </button>
        <button type="button" aria-pressed={isSplit} onClick={() => chooseView(true)}>
          따로 보기
        </button>
      </div>
    </section>
  )
}

export default Study
