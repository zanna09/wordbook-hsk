// 그림 목록: 오늘로 돌아가기, 책갈피, 처음으로, 내려받기, 올리기
const ICONS = {
  back: ['M9 14L4 9l5-5', 'M4 9h10.5a5.5 5.5 0 0 1 0 11H11'],
  bookmark: ['M6.5 4h11v16L12 16l-5.5 4z'],
  reset: ['M4 5v5h5', 'M4.6 10a8 8 0 1 1-.4 4'],
  down: ['M12 4v11M7.5 10.5L12 15l4.5-4.5', 'M5 19.5h14'],
  up: ['M12 15V4M7.5 8.5L12 4l4.5 4.5', 'M5 19.5h14'],
}

// 블록(컴포넌트): 테두리 없이 그림과 짧은 글만 보이는 조용한 버튼
// 스티커(props): icon 은 그림 이름, name 은 버튼 이름, onClick 은 눌렀을 때 하는 일
function QuietButton({ icon, name, onClick }) {
  return (
    <button type="button" className="quiet-button" onClick={onClick}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {ICONS[icon].map((path) => (
          <path key={path} d={path} />
        ))}
      </svg>
      {name}
    </button>
  )
}

export default QuietButton
