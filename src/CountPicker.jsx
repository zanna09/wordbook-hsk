import { useState } from 'react'
import { CHOICES, validCount } from './days.js'
import { words } from './words.js'

export default function CountPicker({ count, onPick }) {
  const [draft, setDraft] = useState(String(count))
  const value = Number(draft)
  const valid = /^\d+$/.test(draft) && validCount(value)

  function apply(next) {
    setDraft(String(next))
    onPick(next)
  }

  return (
    <div className="setting daily-setting">
      <span>하루 목표</span>
      <div>
        <div className="count-picker" role="group" aria-label="목표 빠른 선택">
          {CHOICES.map(choice => (
            <button key={choice} type="button" aria-pressed={choice === count}
              onClick={() => apply(choice)}>{choice}개</button>
          ))}
        </div>
        <form className="custom-count" onSubmit={event => {
          event.preventDefault()
          if (valid) apply(value)
        }}>
          <input aria-label="하루에 외울 개수" aria-describedby="goal-info"
            inputMode="numeric" value={draft} aria-invalid={!valid}
            onChange={event => setDraft(event.target.value)} />
          <span>개</span>
          <button className="line-button main-button" disabled={!valid || value === count}>적용</button>
        </form>
        <small id="goal-info" role="status">
          {valid ? `현재 하루 ${count}개 · 오늘부터 적용돼요` :
            `1~${words.length.toLocaleString('ko-KR')} 사이의 정수를 입력하세요.`}
        </small>
      </div>
    </div>
  )
}
