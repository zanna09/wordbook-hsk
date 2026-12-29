import { coinCount, giveFirstCoin, progress, EARNED, SHELF, PIN, DISPLAY, CREDIT, REWARDS, WISH } from './toys.js'
import { reward } from './feedback.js'
import { useEffect, useState } from 'react'
import AskBox from './AskBox.jsx'
import CountPicker from './CountPicker.jsx'
import DayNav from './DayNav.jsx'
import Goal from './Goal.jsx'
import Guide from './Guide.jsx'
import Menu from './Menu.jsx'
import ProgressLine from './ProgressLine.jsx'
import Quiz from './Quiz.jsx'
import QuizPick from './QuizPick.jsx'
import RecordTools from './RecordTools.jsx'
import Study from './Study.jsx'
import WordCard from './WordCard.jsx'
import {
  checkToday,
  dateText,
  chooseCount,
  hasNewWords,
  jumpTo,
  openedWords,
  restart,
  tomorrowPlace,
  wordsOf,
} from './days.js'
import { findVoice } from './listen.js'
import { ACTIVITY, FAVORITES, MEMORIZED, ROUND, WRONG, readList, saveList } from './lists.js'
import LongList from './LongList.jsx'
import { eligible, shuffle } from './quiz.js'
import { applyRecord, isFirstVisit } from './record.js'
import { REVIEW_SIZE, dueWords, readReview, saveReview, schedule } from './review.js'
import { HOME, usePage } from './usePage.js'
import {
  addWord,
  allWords,
  refreshWords,
  removed,
  removeWord,
  restoreWord,
  scope,
  scopes,
  readScope,
  selectScope,
  words,
} from './words.js'
import Welcome from './Welcome.jsx'
import WordEditor from './WordEditor.jsx'
import Overview from './Overview.jsx'
import './App.css'
import './journal.css'
import './arcade.css'

import { findWords } from './search.js'
import { Compare, Library, Insights } from './Library.jsx'

// 단어장: 그날의 단어를 하나씩 꺼내 줄로 만들고, 스티커(props)를 붙인다
// 스티커(props): isGift 는 처음 온 사람이라 선물 뽑기부터 열지, onGift 는 선물 뽑기를 열었다고 알리는 일
function Wordbook({ isGift, onGift }) {
  // 스위치(useState) 여섯 개: counts 는 날마다 몇 개였는지 적은 목록, day 는 지금 보고 있는 날,
  // canListen 은 중국어 목소리가 있어서 들을 수 있는지, memorized 는 외운 단어 목록,
  // wrong 은 시험에서 틀린 단어 목록, session 은 마지막으로 시작한 외우기나 시험(아직 없으면 null)
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState(false)

  // 단어 찾기의 스위치 두 개: level 은 찾을 급수(처음에는 전체), isEditing 은 단어를 더하거나 지우는 중인지
  const [level, setLevel] = useState('all')
  const [isEditing, setIsEditing] = useState(false)

  // 단어를 더하거나 지우면 숫자가 하나 오른다. 단어는 words.js 에 있어서, 화면을 다시 그리라고 알려 준다
  const [, setEdits] = useState(0)
  const redraw = () => setEdits((now) => now + 1)

  const [favorites, setFavorites] = useState(() => readList(FAVORITES))
  function toggleFavorite(word) {
    const next = favorites.includes(word) ? favorites.filter(w => w !== word) : [...favorites, word]
    setFavorites(next)
    saveList(FAVORITES, next)
  }
  const [dates, setDates] = useState(() => readList(ACTIVITY))
  const [counts, setCounts] = useState(checkToday)
  const today = counts.length // 목록의 길이가 곧 며칠째인지다
  const [day, setDay] = useState(today)
  const [coinSpot, setCoinSpot] = useState(null) // 제목 옆에서 코인이 놓일 자리
  const [canListen, setCanListen] = useState(() => findVoice() !== null)
  const [memorized, setMemorized] = useState(() => readList(MEMORIZED))
  const [earned, setEarned] = useState(() => progress(memorized, words))
  const [bonus, setBonus] = useState(null)
  function updateCoins(next, dueWord, goalDay = today) {
    const goal = wordsOf(goalDay, counts)
    const reached = goal.some(item => !memorized.includes(item.word)) &&
      goal.every(item => next.includes(item.word))
    const total = progress([...memorized, ...next], words, dueWord, reached ? dateText() : null)
    const gain = coinCount(total) - coinCount(earned)
    if (gain > 0) setBonus({ gain })
    setEarned(total)
  }
  useEffect(() => {
    if (!bonus) return
    const timer = setTimeout(() => setBonus(null), 2600)
    return () => clearTimeout(timer)
  }, [bonus])
  const notice = bonus && <div className="coin-notice" role="status">
    <span className="gold-coin" aria-hidden="true">★</span> 가챠 코인 {bonus.gain}개 획득!
  </div>
  const [wrong, setWrong] = useState(() => readList(WRONG))
  const [session, setSession] = useState(null)

  // 스위치 두 개 더: review 는 외운 단어를 다시 볼 날, tested 는 이번 바퀴에 이미 시험 본 단어
  const [review, setReview] = useState(readReview)
  const [tested, setTested] = useState(() => readList(ROUND))

  // 마지막 스위치: savingDay 는 "여기까지 저장"을 눌러서 물어보는 중인 날(아니면 null)
  const [savingDay, setSavingDay] = useState(null)

  // page 는 주소에 적힌 화면(day 오늘의 단어, wrong 오답노트, study 외우기, quiz 시험),
  // view 는 그중에서 표에 보여 줄 목록
  const { page, goTo, swapTo } = usePage()
  const title = `HSK ${scopes[scope].label} 단어장`
  useEffect(() => { document.title = title }, [title])
  const view = ['library', 'wrong'].includes(page) ? page : 'day'

  // 하루 개수를 고르면: 오늘 단어가 그만큼으로 바뀌고, 오늘로 간다
  function switchScope(value) {
    selectScope(value)
    setEarned(progress(memorized, words))
    const next = checkToday(counts.at(-1))
    setCounts(next)
    setDay(next.length)
    setSavingDay(null)
    setSession(null)
  }

  function pickCount(count) {
    const next = chooseCount(count)
    setSavingDay(null)
    setCounts(next)
    setDay(next.length)
  }

  // 보고 있는 날까지 모두 외운 것으로 저장한다. 그날이 오늘이 된다
  function saveUpToHere() {
    const added = openedWords(day, counts)
      .map((item) => item.word)
      .filter((word) => !memorized.includes(word))
    const next = [...memorized, ...added]
    setCounts(jumpTo(day, counts))
    setSavingDay(null)
    setMemorized(next)
    saveList(MEMORIZED, next)
    updateCoins(next, null, day)

    // 새로 외운 것으로 친 단어도 내일부터 복습에 나온다
    const nextReview = added.reduce((all, word) => schedule(all, word, true), review)
    setReview(nextReview)
    saveReview(nextReview)
  }

  // 리셋: 외움 체크와 오답노트, 복습할 날을 모두 지우고 1일째로 돌아간다
  function resetAll() {
    for (const key of [EARNED, SHELF, PIN, DISPLAY, CREDIT, REWARDS, WISH]) saveList(key, [])
    setEarned(progress([], words))
    setDates([])
    saveList(ACTIVITY, [])
    setCounts(restart(counts))
    setDay(1)
    setMemorized([])
    saveList(MEMORIZED, [])
    setWrong([])
    saveList(WRONG, [])
    setReview({})
    saveReview({})
    setTested([])
    saveList(ROUND, [])
    goTo('day') // 오답노트에서 리셋해도 1일째 단어로 간다
    window.scrollTo(0, 0)
  }

  // 메모장에 적힌 것을 모두 다시 읽어서 화면에 옮긴다. 오늘이 며칠째인지 돌려준다
  function readAgain() {
    refreshWords()
    setFavorites(readList(FAVORITES))
    setDates(readList(ACTIVITY))
    const now = checkToday()
    setCounts(now)
    setMemorized(readList(MEMORIZED))
    setEarned(progress(readList(MEMORIZED), words))
    setWrong(readList(WRONG))
    setReview(readReview())
    setTested(readList(ROUND))
    return now.length
  }

  // 파일에서 가져온 기록으로 바꾼다
  function importNotes(notes) {
    applyRecord(notes)
    selectScope(readScope())
    setDay(readAgain())
  }

  // 단어를 더한다. 그 급수의 내일 단어로 나온다. 이미 있는 단어면 false
  function addNewWord({ range, ...item }) {
    const isAdded = addWord({ ...item, level: scopes[range].levels.at(-1), at: tomorrowPlace(range) })
    if (isAdded) {
      // 더한 단어가 목록 맨 위에 바로 보이게, 찾던 것을 비운다
      setQuery('')
      setSaved(false)
      setLevel('all')
      redraw()
    }
    return isAdded
  }

  // 외웠는지 적는다. 외웠으면(true) 외운 단어 목록에 넣고 다시 볼 날을 정한다. 아니면(false) 뺀다
  function markMemorized(word, isKnown) {
    if (isKnown || page === 'study' || page === 'quiz') {
      const date = dateText()
      if (!dates.includes(date)) {
        const updated = [...new Set([...readList(ACTIVITY), date])]
        saveList(ACTIVITY, updated)
        setDates(updated)
      }
    }
    const next = memorized.filter((one) => one !== word)
    if (isKnown) next.push(word)
    setMemorized(next)
    saveList(MEMORIZED, next)
    const dueWord = isKnown && review[word]?.due <= dateText() ? word : null
    updateCoins(next, dueWord)

    const nextReview = schedule(review, word, isKnown)
    setReview(nextReview)
    saveReview(nextReview)
  }

  // 한 문제를 채점한다. 맞으면 외운 단어가 되고, 틀리면 오답노트에 들어간다
  function grade(word, isRight) {
    markMemorized(word, isRight)

    const next = wrong.filter((one) => one !== word)
    if (!isRight) next.push(word)
    setWrong(next)
    saveList(WRONG, next)

    // 시험 본 단어로 적어 둔다. 지금까지의 단어를 모두 한 번씩 봤으면 새 바퀴를 시작한다
    const nextTested = [...new Set([...tested, word])]
    const isRoundOver = learned.every((item) => nextTested.includes(item.word))
    setTested(isRoundOver ? [] : nextTested)
    saveList(ROUND, isRoundOver ? [] : nextTested)
  }

  // 외우기(study)나 시험(quiz)을 시작한다. round 는 몇 번째인지. 바뀌면 처음부터 새로 한다
  // items 가 null 이면 어떤 단어로 시험 볼지 아직 안 고른 것이다
  // kind 는 'today'(오늘의 암기) 나 'all'(지금까지의 단어 시험). 끝난 뒤에 이어서 할 것이 있는지 볼 때 쓴다
  function start(name, items, kind = null, mode = 'mixed') {
    setSession({ items, kind, mode, round: (session?.round ?? 0) + 1 })
    // 외우기를 끝내고 바로 시험을 보면, 뒤로 가기를 눌렀을 때 단어장으로 가게 바꿔 끼운다
    if (page === 'study') swapTo(name)
    else goTo(name)
  }

  // 지금까지의 단어 시험: 이번 바퀴에 아직 안 본 단어에서 무작위로 고른다
  function startAllQuiz(mode) {
    start('quiz', shuffle(eligible(untested, mode)).slice(0, REVIEW_SIZE), 'all', mode)
  }

  // 오늘 복습할 단어에서 무작위로 고른다
  function pickReviews() {
    return shuffle(due).slice(0, REVIEW_SIZE)
  }

  // 암기: 아직 못 외운 단어와, 오늘이면 복습할 단어까지 섞는다. 할 것이 없으면 보고 있는 단어를 다시 본다
  function startStudy() {
    const items = view === 'library' ? lists.library : hasReview ? [...notYet, ...pickReviews()] : notYet
    start('study', shuffle(items.length > 0 ? items : lists[view]), isToday ? 'today' : null)
  }

  // 창을 켜 둔 채 날이 바뀌었으면, 창으로 돌아왔을 때 새 단어로 넘어간다
  useEffect(() => {
    function checkAgain() {
      // 다른 창에서 고른 개수, 체크한 것, 오답노트도 가져온다
      const now = readAgain()
      if (now !== today) setDay(now)
    }

    window.addEventListener('focus', checkAgain)
    document.addEventListener('visibilitychange', checkAgain)
    return () => {
      window.removeEventListener('focus', checkAgain)
      document.removeEventListener('visibilitychange', checkAgain)
    }
  }, [today])

  // 중국어 목소리는 화면보다 늦게 준비된다. 0.5초마다 다시 찾고, 5초가 지나면 그만둔다
  useEffect(() => {
    if (canListen) return

    let tries = 0
    const timer = setInterval(() => {
      tries += 1
      if (findVoice()) setCanListen(true)
      if (tries === 10) clearInterval(timer)
    }, 500)
    return () => clearInterval(timer)
  }, [canListen])

  // 오답노트: 시험에서 틀렸거나, 어제까지 나왔는데 못 외우고 넘어간 단어. 외우면 저절로 빠진다
  const passed = openedWords(today - 1, counts)
  const known = new Set(memorized)
  const activeKnown = words.filter(item => known.has(item.word))
  const missed = new Set([...wrong, ...passed.map((item) => item.word)])
  const note = allWords.filter((item) => missed.has(item.word) && !known.has(item.word))

  // 목록 세 가지. 지금 고른 것(view)만 화면에 나온다
  const lists = {
    day: wordsOf(day, counts),
    wrong: note,
    library: view === 'library' ? findWords(query, saved, favorites, level) : [],
  }

  // 지금까지의 단어: 오늘까지 나온 단어와, 미리 당겨서 외운 단어
  const opened = openedWords(today, counts)
  const learned = words.filter((item) => opened.includes(item) || known.has(item.word))

  // 그중에서 이번 바퀴에 아직 시험 안 본 단어. 다 봤으면 처음부터
  const left = learned.filter((item) => !tested.includes(item.word))
  const untested = left.length > 0 ? left : learned

  // 아직 못 외운 단어는 위로, 외운 단어는 그 바로 아래로 모은다
  const notYet = lists[view].filter((item) => !known.has(item.word))
  const done = lists[view].filter((item) => known.has(item.word))
  const sortedWords = view === 'library' ? lists.library : [...notYet, ...done]

  // 오늘 복습할 단어. 오늘의 단어를 암기할 때만 섞여 나온다
  const isToday = view === 'day' && day === today
  const due = dueWords(activeKnown, review, passed)
  const hasReview = isToday && due.length > 0
  const hasStudy = notYet.length > 0 || hasReview

  // 여기까지 저장은 오늘보다 앞선 날을 볼 때만 할 수 있다. 진도가 그날로 옮겨진다
  const isAhead = view === 'day' && day > today
  const isSaving = isAhead && savingDay === day

  // 보고 있는 날까지의 단어 중에 아직 체크하지 않은 것의 개수
  const unchecked = openedWords(day, counts).filter((item) => !memorized.includes(item.word)).length

  if (page === 'study' && session) {
    return (
      <main className="wordbook quiz-screen study-screen">
        <Study
          key={session.round}
          items={session.items}
          canListen={canListen}
          favorites={favorites}
          onFavorite={toggleFavorite}
          onMark={markMemorized}
          onMore={
            session.kind === 'today' && due.length > 0
              ? () => start('study', pickReviews(), 'today')
              : null
          }
          onQuiz={() => start('quiz', session.items, 'pick')}
          onClose={() => window.history.back()}
        />
        {notice}
      </main>
    )
  }

  if (page === 'quiz' && session && (session.items === null || session.kind === 'pick')) {
    return (
      <main className="wordbook quiz-screen">
        <QuizPick
          canListen={canListen}
          custom={!!session.items}
          dayName={session.items ? '선택한 단어' : day === today ? '오늘의 단어' : `${day}일째의 단어`}
          dayWords={session.items ?? lists.day}
          learned={learned}
          untested={untested}
          onPickDay={(mode, selected) => start('quiz', selected, null, mode)}
          onPickAll={startAllQuiz}
          onClose={() => window.history.back()}
        />
        {notice}
      </main>
    )
  }

  if (page === 'quiz' && session) {
    return (
      <main className="wordbook quiz-screen">
        <Quiz
          key={session.round}
          items={session.items}
          mode={session.mode}
          pool={[...new Set([...session.items, ...openedWords(Math.max(day, today), counts)])]}
          onGrade={grade}
          // 바퀴가 끝나면 tested 가 비어서, 더 이어서 풀 것이 없다
          onRetry={(items) => start('quiz', items, tested.length > 0 ? session.kind : null, session.mode)}
          onNext={session.kind === 'all' && tested.length > 0 && eligible(untested, session.mode).length > 0 ? () => startAllQuiz(session.mode) : null}
          onNote={() => swapTo('wrong')}
          onClose={() => window.history.back()} // 시험을 시작한 목록으로 돌아간다
        />
        {notice}
      </main>
    )
  }

  return (
    <>
      {/* 제목과 코인은 어느 화면에서나 맨 위에 있다. 가끔 쓰는 설정은 물음표 안에 있다 */}
      <header className="site-top">
        <h1>{title}</h1>
        <Guide>
          <label className="setting">
            <span>학습 범위</span>
            <select className="scope-picker" value={scope} onChange={event => switchScope(event.target.value)}>
              {Object.entries(scopes).map(([id, option]) =>
                <option key={id} value={id}>{option.label}</option>)}
            </select>
          </label>
          <p className="scope-note">{scopes[scope].label} · {words.length.toLocaleString('ko-KR')}개 · 진도는 범위마다 따로, 암기 기록은 함께 저장됩니다</p>
          <CountPicker key={scope + counts.at(-1)} count={counts.at(-1)} onPick={pickCount} />
          <RecordTools
            memorizedCount={memorized.length}
            canReset={earned > 0 || today > 1 || memorized.length > 0 || wrong.length > 0}
            onImport={importNotes}
            onReset={resetAll}
          />
        </Guide>
        <span className="coin-spot" ref={setCoinSpot} />
      </header>

      <Menu view={view} noteCount={note.length} onToday={() => setDay(today)} />

      <main className="wordbook">
        {view === 'library' && <Library query={query} setQuery={setQuery} level={level} setLevel={setLevel}
          saved={saved} setSaved={setSaved} isEditing={isEditing} setIsEditing={setIsEditing}
          count={lists.library.length} />}
        {view === 'library' && isEditing && <WordEditor first={scope} onAdd={addNewWord} />}
        {view === 'library' && ['all', 'fifth'].includes(level) && <Compare />}
        {view === 'library' && !lists.library.length && <p className="empty">
          {saved && !favorites.length ? '별을 누른 단어가 여기에 모입니다' : '검색 결과가 없습니다'}
        </p>}
        <div className="view-top">
          {view === 'day' && (
            <DayNav
              day={day}
              today={today}
              canGoNext={day < today || hasNewWords(day + 1, counts)}
              onMove={(next) => {
                setDay(next)
                setSavingDay(null) // 날을 넘기면 물어보던 칸은 닫는다
              }}
              onSave={isAhead && !isSaving ? () => setSavingDay(day) : null}
            >
              <Goal counts={counts} memorized={memorized} />
            </DayNav>
          )}

          {isSaving && (
            <AskBox
              question={`${day}일째까지 저장할까요?`}
              detail={
                unchecked > 0
                  ? `오늘이 ${day}일째로 바뀌고, 남은 단어 ${unchecked}개도 외운 단어로 표시됩니다`
                  : `오늘이 ${day}일째로 바뀝니다`
              }
              yes="저장"
              onYes={saveUpToHere}
              onNo={() => setSavingDay(null)}
            />
          )}

          {/* 다음에 할 일이 짙은 초록으로 찬다: 외울 것이나 복습할 것이 있으면 암기, 없으면 시험 */}
          {lists[view].length > 0 && (
            <div className="start-buttons">
              <button
                type="button"
                className={hasStudy ? 'line-button main-button study-start' : 'line-button study-start'}
                onClick={startStudy}
              >
                {notYet.length === 0 && hasReview ? '복습 시작' : '암기 시작'}
              </button>
              <button
                type="button"
                className={hasStudy ? 'line-button quiz-start' : 'line-button main-button quiz-start'}
                onClick={() => start('quiz', view === 'day' ? null : lists[view], 'pick')}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 4.5H5V20h14v-7.5" />
                  <path d="M9.5 14.5l.8-3.2 8.2-8.2 2.4 2.4-8.2 8.2z" />
                </svg>
                시험
              </button>
            </div>
          )}
        </div>

        {/* 단어가 먼저 보이도록, 목록 위에는 외운 만큼 차는 선만 둔다 */}
        {view === 'day' && <ProgressLine done={done.length} total={lists.day.length} />}

        {view !== 'library' && lists[view].length === 0 && <p className="empty">비어 있습니다</p>}

        <section className="table" hidden={sortedWords.length === 0}>
          <LongList key={`${scope}-${view}`} items={sortedWords}>{(item) => (
            <WordCard
              key={`${scope}-${view}-${day}-${item.word}`}
              word={item.word}
              pinyin={item.pinyin}
              meaning={item.meaning}
              example={item.example}
              translation={item.translation}
              canListen={canListen}
              isMemorized={known.has(item.word)}
              favorite={favorites.includes(item.word)}
              onFavorite={() => toggleFavorite(item.word)}
              onRemove={view === 'library' && isEditing ? () => {
                removeWord(item.word)
                redraw()
              } : null}
              onCheck={() => {
                const known = !memorized.includes(item.word)
                if (known) reward(notYet.length === 1)
                markMemorized(item.word, known)
              }}
            />
          )}</LongList>
        </section>

        {/* 인형과 학습 기록은 단어 아래에. 제목 옆의 코인은 어느 화면에서나 가챠를 연다 */}
        <Overview key={earned} earned={earned} dates={dates} coinSpot={coinSpot} hasPanel={isToday}
          isGift={isGift} onGift={onGift} />
        {isToday && <Insights dates={dates} review={review} memorized={activeKnown.map(item => item.word)} due={due.length}
          onReview={() => start('study', pickReviews(), 'today')} />}

        {/* 잘못 지웠을 때: 마지막에 지운 단어부터 하나씩 되돌린다. 목록을 내려도 화면 아래에 붙어 있다 */}
        {view === 'library' && isEditing && removed.length > 0 && (
          <div className="undo">
            <span role="status">지운 단어 {removed.length}개</span>
            <button type="button" className="line-button" onClick={() => {
              restoreWord()
              redraw()
            }}>
              <span lang="zh-CN" translate="no">{removed.at(-1)}</span> 되돌리기
            </button>
          </div>
        )}
        {notice}
      </main>
    </>
  )
}

// 맨 처음 온 사람에게는 급수와 하루 개수를 고르는 화면을, 기록이 있는 사람에게는 쓰던 단어장을 바로 보여 준다
// 쓰던 사람도 홈 버튼을 누르면 처음 화면을 볼 수 있다
function App() {
  const [isNew, setIsNew] = useState(isFirstVisit)
  const [isHome, setIsHome] = useState(window.location.hash === HOME)
  const [isGift, setIsGift] = useState(false) // 방금 시작해서, 선물 뽑기를 열 차례인지

  // 홈 버튼이나 뒤로 가기로 주소가 바뀌면 화면도 따라간다
  useEffect(() => {
    const followAddress = () => setIsHome(window.location.hash === HOME)
    window.addEventListener('hashchange', followAddress)
    return () => window.removeEventListener('hashchange', followAddress)
  }, [])

  if (!isNew && !isHome) return <Wordbook isGift={isGift} onGift={() => setIsGift(false)} />
  return (
    <Welcome
      isNew={isNew}
      onStart={(name, count) => {
        selectScope(name)
        chooseCount(count) // 개수가 그대로면 진도도 그대로다
        if (isNew) {
          giveFirstCoin()
          setIsGift(true)
          setIsNew(false)
        }
        if (isHome) window.location.hash = 'day'
        setIsHome(false)
        window.scrollTo(0, 0)
      }}
    />
  )
}

export default App
