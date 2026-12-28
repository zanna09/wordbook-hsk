import { CHOICES } from './days.js'

// 블록(컴포넌트): 하루에 외울 개수를 고르는 줄
// 스티커(props): count 는 지금 고른 개수, onPick 은 개수를 바꾸는 일
function CountPicker({ count, onPick }) {
  return (
    <div className="setting">
      <span>하루</span>
      <div className="count-picker" role="group" aria-label="하루에 외울 개수">
        {CHOICES.map((choice) => (
          <button
            key={choice}
            type="button"
            aria-pressed={choice === count}
            onClick={() => onPick(choice)}
          >
            {choice}개
          </button>
        ))}
      </div>
    </div>
  )
}

export default CountPicker
