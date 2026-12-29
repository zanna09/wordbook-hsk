import Gacha from './Gacha.jsx'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { reward } from './feedback.js'
import { readList, saveList } from './lists.js'
import { drawBatch, PIN, SHELF, toys, firstSpecial, albums, coinCount, DISPLAY, COST, WISH, wishLeft } from './toys.js'
import Plush from './Plush.jsx'
import './toys.css'

function ToyIcon({ index }) {
  if (index !== undefined) return <Plush index={index} />
  return <svg className="plush" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="39" fill="var(--light)" stroke="var(--line)" strokeWidth="3" />
    <text x="50" y="68" textAnchor="middle" fontSize="52" fontWeight="700" fill="currentColor">?</text>
  </svg>
}

function mysteryName(i) {
  return '비밀 인형 #' + (i + 1)
}

function collection() {
  return [...new Set(readList(SHELF).filter(i => Number.isInteger(i) && toys[i]))]
}

function displaySettings() {
  const [target, backdrop] = readList(DISPLAY)
  const valid = i => Number.isInteger(i) && albums[i] ? i : -1
  return { target: valid(target), backdrop: valid(backdrop) }
}

function Scene({ album }) {
  if (!album) return null
  return <div className="toy-scene" aria-hidden="true"
    style={{'--tint': album.tint, '--accent': album.accent}}>
    {[0,1,2,3,4,5].map(i => <i key={i}>{album.motif}</i>)}
  </div>
}

// 블록(컴포넌트): 코인 지갑과 가챠 창
// 스티커(props): earned 는 지금까지 외운 개수, streak 은 며칠째 이어서 공부했는지,
//               coinSpot 은 제목 옆에서 코인이 놓일 자리, hasPanel 은 큰 인형 칸도 보여 줄지,
//               isGift 는 처음 온 사람이라 선물 뽑기부터 열지, onGift 는 열었다고 알리는 일
export default function ToyBox({ earned, streak, coinSpot, hasPanel, isGift, onGift }) {
  const dialog = useRef(null)
  const [owned, setOwned] = useState(collection)
  const [pin, setPin] = useState(() => readList(PIN)[0])
  const [results, setResults] = useState([])
  const fresh = results.at(-1) ?? null
  const [mine, setMine] = useState(false)
  const [settings, setSettings] = useState(displaySettings)
  const { target, backdrop } = settings
  const [group, setGroup] = useState(() => target < 0 ? firstSpecial : target)
  const [[wanted, start], setWish] = useState(() => readList(WISH))
  const wish = Number.isInteger(wanted) && toys[wanted] && !owned.includes(wanted) ? wanted : null
  const [wonWish, setWonWish] = useState(false)
  const [preview, setPreview] = useState(null)
  function configure(nextTarget, nextBackdrop) {
    setSettings({target: nextTarget, backdrop: nextBackdrop})
    saveList(DISPLAY, [nextTarget, nextBackdrop])
  }
  const [limit, setLimit] = useState(18)
  const [opening, setOpening] = useState(false)
  const [gift, setGift] = useState(isGift) // 선물 뽑기 중에는 기계만 보인다. 창을 닫으면 끝난다

  useEffect(() => {
    if (!opening) return
    const timer = setTimeout(() => {
      setOpening(false)
      reward(true)
    }, 2100)
    return () => clearTimeout(timer)
  }, [opening])

  function toggleWish() {
    const next = preview === wish ? [] : [preview, owned.length]
    saveList(WISH, next)
    setWish(next)
    if (next.length) configure(group, backdrop)
  }

  function open(showMine) {
    setWish(readList(WISH))
    setWonWish(false)
    setResults([])
    setOwned(collection())
    setPin(readList(PIN)[0])
    setPreview(null)
    const saved = displaySettings()
    setSettings(saved)
    if (saved.target >= 0) setGroup(saved.target)
    setLimit(18)
    setMine(showMine)
    dialog.current.showModal()
    dialog.current.scrollTop = 0
  }

  // 처음 시작하면 선물 뽑기를 저절로 한 번 연다
  useEffect(() => {
    if (!isGift) return
    onGift()
    if (coinCount(earned) > 0 && !dialog.current.open) {
      dialog.current.showModal()
      dialog.current.querySelector('.draw').focus()
    }
  }, [isGift, onGift, earned])

  const current = owned.includes(pin) ? pin : owned.at(-1)
  const balance = Math.max(0, coinCount(earned) - owned.length)
  const available = target < 0 ? toys.length - owned.length : albums[target].ids.filter(id => !owned.includes(id)).length
  const full = owned.length === toys.length
  const untilNext = COST - earned % COST
  const remaining = toys.length - coinCount(earned)
  const hint = remaining === 0 ? '남은 인형을 모두 뽑을 수 있어요!' :
    remaining === 1 ? '완주하면 마지막 1코인!' : '새 단어 ' + untilNext + '개 더 외우면 +1코인'

  const collected = new Set(owned)
  if (opening) results.forEach(id => collected.delete(id))
  const counts = albums.map(album => album.ids.filter(i => collected.has(i)).length)
  const complete = i => counts[i] === albums[i].ids.length
  const unlocked = albums.filter((_, i) => complete(i))
  const album = albums[group]
  const left = album.ids.length - counts[group]
  const background = backdrop >= 0 && complete(backdrop) ? albums[backdrop] : null

  function selectGroup(i) {
    setGroup(i)
    setPreview(null)
    setResults([])
    configure(i === target ? target : -1, backdrop)
  }

  function choose(i) {
    setPin(i)
    saveList(PIN, [i])
  }

  function pick(count) {
    if (opening || count > balance || count > available) return
    const latest = collection()
    const batch = drawBatch(latest, count, earned, target, wish, start)
    if (!batch.length) {
      setOwned(latest)
      return
    }
    const next = [...latest, ...batch]
    saveList(SHELF, next)
    setOwned(next)
    setWonWish(batch.includes(wish))
    if (batch.includes(wish)) {
      saveList(WISH, [])
      setWish([])
    }
    setResults(batch)
    const last = batch.at(-1)
    setGroup(toys[last][7] ?? 0)
    const completed = batch.map(id => toys[id][7] ?? 0)
      .findLast(i => albums[i].ids.every(id => next.includes(id)))
    if (completed !== undefined) configure(-1, completed)
    choose(last)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) reward(true)
    else setOpening(true)
  }

  const machine = preview === null && !mine && (opening || (fresh === null && !full))
  const members = album.ids
  const visible = mine ? [...owned].reverse().slice(0, limit) : members
  return <>
    {/* 제목 옆의 코인. 자리는 멀어도 같은 코인을 세도록 여기서 만들어 보낸다(createPortal) */}
    {coinSpot && createPortal(
      <button className="coin-button" aria-haspopup="dialog" aria-label={`가챠 열기, 코인 ${balance}개`} onClick={() => open(false)}>
        <span className="gold-coin" aria-hidden="true">★</span>
        <strong>{balance}</strong>
      </button>, coinSpot)}
    {hasPanel && <section className="overview" aria-label="인형과 코인">
      <div>
        <small>{streak}일 연속 학습</small>
        <div className="reward-wallet">
          <div className="wallet-title">
            <span className="gold-coin" aria-hidden="true">★</span>
            가챠 코인 <strong>{balance}개</strong>
          </div>
          {!full && <>
            {remaining > 1 && <progress max={COST} value={earned % COST} aria-label="다음 코인까지 학습 진도"/>}
            <span>{hint}</span>
          </>}
        </div>
        <button className="my-toys" aria-haspopup="dialog" onClick={() => open(true)}>
          내 인형함　{owned.length} / {toys.length}　›
          {target >= 0 && <small className="toy-goal">{albums[target].name} · 완성까지 {albums[target].ids.length - counts[target]}종</small>}
        </button>
        {wish !== null && <button className="wish-card" onClick={() => {
          open(false)
          setGroup(toys[wish][7] ?? 0)
          setPreview(wish)
        }}>
          <ToyIcon />
          <span>♥ {mysteryName(wish)}<small>해당 시리즈 {wishLeft(owned, wish, start)}회 안에 확정</small></span>
        </button>}
        <button className="toy-open" aria-haspopup="dialog" onClick={() => open(false)}>
          <Scene album={background} />
          <svg className="prize-claw" aria-hidden="true" viewBox="0 0 100 54">
            <g stroke="#574264" strokeWidth="4" strokeLinejoin="round">
              <path fill="#e5ddff" d="M46-4h8v24h-8zM43 17L18 32l6 18-15-15 2-8 28-15zm14 0 25 15-6 18 15-15-2-8-28-15z"/>
              <rect x="34" y="9" width="32" height="16" rx="7" fill="#ffa6c5"/>
            </g>
            <path stroke="white" strokeWidth="3" strokeLinecap="round" d="M41 15h8"/>
          </svg>
          {opening || current === undefined
            ? <span className="gold-coin hero-coin" aria-hidden="true">★</span>
            : <ToyIcon index={current} />}
          {!full && <span>1코인으로 1회</span>}
          <strong>{full ? '완성한 도감' : '가챠 열기'} ›</strong>
        </button>
      </div>
    </section>}
    <dialog className="toy-box" ref={dialog} aria-label="인형 가챠와 내 인형함"
      onClose={() => { setOpening(false); setGift(false) }}>
      <header><strong>봉제인형 컬렉션　{owned.length} / {toys.length}</strong>
        <button aria-label="닫기" onClick={() => dialog.current.close()}>×</button>
      </header>
      {!gift && <div className="toy-tabs">
        <button aria-pressed={!mine} disabled={opening} onClick={() => { setPreview(null); setResults([]); setMine(false) }}>가챠 · 전체 도감</button>
        <button aria-pressed={mine} disabled={opening} onClick={() => { setResults([]); setPreview(null); setMine(true) }}>내 인형함</button>
      </div>}
      {mine && unlocked.length > 0 && <label className="toy-series">획득한 배경
        <select value={background ? backdrop : -1} onChange={e => configure(target, Number(e.target.value))}>
          <option value={-1}>기본</option>
          {unlocked.map(a => <option key={a.name} value={albums.indexOf(a)}>{a.name}</option>)}
        </select>
      </label>}
      <div className="toy-stage" aria-live="polite" aria-atomic="true">
        {preview !== null ? <>
          <Scene album={album} />
          <ToyIcon />
          <strong>{mysteryName(preview)}</strong>
          <button className="wish-toggle" aria-pressed={wish === preview} onClick={toggleWish}>
            {wish === preview ? '♥ 찜 해제' : wish === null ? '♡ 이 인형 찜하기' : '♡ 이 인형으로 찜 변경'}
          </button>
          <small>{wish === preview ? '이 시리즈 '+wishLeft(owned, wish, start)+'회 안에 확정' :
            '찜하면 이 시리즈 5회 안에 확정! 변경하면 횟수가 초기화돼요.'}</small>
        </> : machine ? <>
          <Gacha opening={opening} canPick={balance >= 1 && available >= 1} onPick={() => pick(1)} />
          {gift && <strong>{opening ? '어떤 친구가 나올까요?' : '첫 인형은 선물이에요'}</strong>}
          {/* 버튼을 누를 수 없는 까닭만 알려 준다 */}
          {!gift && !opening && balance === 0 && <strong>코인을 모아 인형을 뽑아요</strong>}
          {!gift && target >= 0 && <small>{albums[target].name} 시리즈에서만 뽑아요</small>}
        </> : results.length === 10 ? <>
          <strong>{wonWish ? '♥ 찜한 친구 포함! ' : ''}새 인형 10개를 뽑았어요!</strong>
          <div className="batch-results">
            {results.map(id => <button key={id} onClick={() => choose(id)} aria-pressed={current === id}>
              <Plush index={id} />{toys[id][0]}
              <small>{current === id ? '♥ 대표' : toys[id][5]}</small>
            </button>)}
          </div>
        </> : <>
          <Scene album={background} />
          <ToyIcon key={current} index={current} />
          {fresh !== null && <div className="toy-sparks" aria-hidden="true">✦ ˚ ✧　　　✧ ˚ ✦</div>}
          <strong>{current === undefined ? (mine ? '아직 모은 인형이 없어요' : '첫 인형은 누가 나올까요?') :
            (fresh === current ? (wonWish ? '♥ 찜한 친구가 왔어요!　' : '새 친구!　') : '대표 인형　') + toys[current][0] + ' · ' + toys[current][5]}</strong>
        </>}
        {full && <small>인형 도감 완성!</small>}
        {/* 선물을 뽑고 나면, 이제 무엇을 하면 되는지 알려 준다 */}
        {gift && fresh !== null && !opening && <div className="gift-note">
          <b>단어 외우고 코인 모아서<br />다음 친구도 데려오자!</b>
          <span>단어 {COST}개 → <i className="gold-coin" aria-hidden="true">★</i> 코인 1개 → 인형 1개</span>
        </div>}
      </div>
      {gift && <button className="line-button main-button draw" disabled={opening}
        onClick={() => fresh === null ? pick(1) : dialog.current.close()}>
        {opening ? '돌리는 중…' : fresh === null ? '선물 뽑기' : '단어 외우러 가기'}
      </button>}
      {/* 여기부터는 선물 뽑기 때는 숨긴다 */}
      {!gift && <>
      {mine && !full && <button className="line-button draw" onClick={() => { setResults([]); setMine(false) }}>가챠로 가기</button>}
      {machine && <>
        <div className="gacha-controls">
          {[1, 10].map(count => <button key={count}
            className={'line-button' + (count === 1 ? ' main-button' : '')}
            disabled={opening || balance < count || available < count}
            onClick={() => pick(count)}>
            {opening && results.length === count ? '돌리는 중…' : count + '회 돌리기'}
            <span>{count === 1 ? `보유 코인 ${balance}개` : `${count}코인`}</span>
          </button>)}
        </div>
        {!opening && available < 10 && <p>{target < 0 ? '남은 인형이 10개 미만이라 1회씩 뽑을 수 있어요.' :
          '이 시리즈에 남은 인형이 10개 미만이에요. 집중 뽑기를 해제하면 전체에서 뽑아요.'}</p>}
      </>}
      {preview !== null && <button className="line-button main-button draw" onClick={() => {
        configure(group, backdrop)
        setPreview(null)
        setResults([])
      }}>{album.name} 시리즈로 가챠 준비</button>}
      {preview === null && !mine && !machine && !full && <button className="line-button main-button draw"
        onClick={() => setResults([])}>가챠로 돌아가기</button>}
      {!mine && fresh !== null && !opening && left === 0 &&
        <p className="album-win" role="status">✦ {album.name} 시리즈 완성! 내 인형함에서 전용 배경을 쓸 수 있어요.</p>}
      {mine ? owned.length > 0 && <p>최근에 만난 순서예요. 인형을 누르면 첫 화면의 대표 인형이 바뀌어요.</p> :
        <p>새 단어 10개, 복습 정답 10개마다 각각 1코인! 하루 목표 달성 시 1코인, 완주하면 남은 인형 수만큼 코인을 채워 드려요.</p>}
      {/* 인형 종류 고르기는 기계 아래, 그 종류의 도감 바로 위에 */}
      {!mine && <section className="album-panel">
        <div className="special-albums" aria-label="새 인형 시리즈">
          {albums.slice(firstSpecial).map((a, offset) => {
            const i = firstSpecial + offset
            return <button key={a.name} disabled={opening} aria-pressed={group === i}
              onClick={() => selectGroup(i)}>
              <ToyIcon index={a.ids.find(id => collected.has(id))} />{a.name}
            </button>
          })}
        </div>
        <label className="toy-series">시리즈
          <select disabled={opening} value={group} onChange={e => selectGroup(Number(e.target.value))}>
            {albums.map((a, i) => <option key={a.name} value={i}>
              {complete(i) ? '✓ ' : ''}{a.name} · {counts[i]}/{a.ids.length}
            </option>)}
          </select>
        </label>
        <div className="album-meter" aria-hidden="true">
          {members.map((id, i) => <i key={id} data-filled={i < counts[group]} />)}
        </div>
        {!opening && <div className="album-reward">
          <span>{left ? `${left}종 더 모으면 ‘${album.name}’ 배경 획득` : `✦ ${album.name} 완성! 배경 획득`}</span>
          {left > 0 ? <button aria-pressed={target === group}
            onClick={() => configure(target === group ? -1 : group, backdrop)}>
            {target === group ? '✓ 집중 뽑기' : '이 시리즈만 뽑기'}
          </button> : <button aria-pressed={backdrop === group} onClick={() => configure(-1, backdrop === group ? -1 : group)}>
            {backdrop === group ? '배경 해제' : '배경 적용'}
          </button>}
        </div>}
      </section>}
      {!mine && <p className="album-hint">물음표를 눌러 비밀 인형을 찜할 수 있어요. 이미 모은 인형은 다시 나오지 않아요.</p>}
      <div className="toy-grid">
        {visible.map(i => {
          const found = collected.has(i)
          return <button key={i} disabled={opening} data-owned={found} data-grade={found ? toys[i][5] : undefined}
            aria-pressed={found ? !opening && current === i : preview === i} onClick={() => {
              if (found) { choose(i); setResults([]); setPreview(null); setMine(true) }
              else setPreview(i)
              dialog.current.scrollTop = 0
            }}>
            <ToyIcon index={found ? i : undefined} />{found ? toys[i][0] : mysteryName(i)}
            <small>{found ? current === i ? '♥ 대표' : '✓ 보유' : i === wish ? '♥ 찜한 인형' : '미보유'}</small>
          </button>
        })}
      </div>
      {mine && limit < owned.length && <button className="line-button draw" onClick={() => setLimit(limit+18)}>더 보기</button>}
      </>}
    </dialog>
  </>
}
