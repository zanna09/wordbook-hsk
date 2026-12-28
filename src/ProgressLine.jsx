// 블록(컴포넌트): 얼마나 외웠는지 보여 주는 가는 선과 숫자. 외운 만큼 갈색으로 찬다
// 스티커(props): done 은 외운 개수, total 은 전체 개수
function ProgressLine({ done, total }) {
  return (
    <div className="progress">
      <div
        className="progress-line"
        role="progressbar"
        aria-label="외운 단어"
        aria-valuenow={done}
        aria-valuemax={total}
        style={{ '--done': total === 0 ? 0 : done / total }}
      />
      <span role="status">
        {done === total && total > 0 ? '✓ 암기 완료' : `${done} / ${total}`}
      </span>
    </div>
  )
}

export default ProgressLine
