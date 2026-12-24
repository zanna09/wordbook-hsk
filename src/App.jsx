import { useEffect, useState } from 'react'
import DayNav from './DayNav.jsx'
import WordCard from './WordCard.jsx'
import { checkToday, wordsOf } from './days.js'
import { findVoice } from './listen.js'
import './App.css'

// 첫 화면: 그날의 단어 10개를 하나씩 꺼내 줄로 만들고, 스티커(props)를 붙인다
function App() {
  // 스위치(useState) 세 개: today 는 오늘이 며칠째인지, day 는 지금 보고 있는 날,
  // canListen 은 중국어 목소리가 있어서 들을 수 있는지
  const [today, setToday] = useState(checkToday)
  const [day, setDay] = useState(today)
  const [canListen, setCanListen] = useState(() => findVoice() !== null)

  // 창을 켜 둔 채 날이 바뀌었으면, 창으로 돌아왔을 때 새 단어로 넘어간다
  useEffect(() => {
    function checkAgain() {
      const now = checkToday()
      if (now !== today) {
        setToday(now)
        setDay(now)
      }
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

  return (
    <main className="wordbook">
      <header className="wordbook-top">
        <div>
          <h1>HSK 5급 단어장</h1>
          <p>발음과 뜻을 먼저 떠올린 다음, 줄을 눌러 확인하세요</p>
        </div>
        <DayNav day={day} today={today} onMove={setDay} />
      </header>

      <section className="table">
        <div className="table-head" aria-hidden="true">
          <span>단어</span>
          <span>발음과 뜻</span>
          <span>예문</span>
        </div>
        {wordsOf(day).map((item) => (
          <WordCard
            key={`${day}-${item.word}`}
            word={item.word}
            pinyin={item.pinyin}
            meaning={item.meaning}
            example={item.example}
            translation={item.translation}
            canListen={canListen}
          />
        ))}
      </section>
    </main>
  )
}

export default App
