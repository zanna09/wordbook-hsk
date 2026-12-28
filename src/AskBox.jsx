// 블록(컴포넌트): 기록이 크게 바뀌기 전에, 정말 할지 한 번 더 물어보는 칸
// 스티커(props): question 은 물어볼 말, detail 은 하고 나면 어떻게 되는지,
//               yes 는 "저장"처럼 정말 하는 버튼의 이름, onYes 는 하는 일, onNo 는 칸을 닫는 일
function AskBox({ question, detail, yes, onYes, onNo }) {
  return (
    <section className="ask-box" aria-label={question}>
      <h2>{question}</h2>
      <p>{detail}</p>
      <div className="quiz-buttons">
        <button type="button" className="line-button main-button" onClick={onYes}>
          {yes}
        </button>
        {/* 실수로 누르지 않게, 키보드 위치는 "취소"에서 시작한다 */}
        <button type="button" className="line-button" autoFocus onClick={onNo}>
          취소
        </button>
      </div>
    </section>
  )
}

export default AskBox
