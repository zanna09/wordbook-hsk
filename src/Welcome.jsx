import { scopes, wordsIn } from './words.js'

// 블록(컴포넌트): 처음 온 사람에게만 보이는 첫 화면. 급수를 누르면 바로 단어장이 열린다
// 스티커(props): onPick 은 고른 급수로 단어장을 여는 일
function Welcome({ onPick }) {
  return (
    <main className="wordbook quiz-screen welcome">
      <img src={import.meta.env.BASE_URL + 'plush/hello.png'} alt="" width="720" height="239" />
      <h1>단어를 외우고 인형을 뽑아봐요</h1>
      <p id="welcome-question">몇 급을 공부할까요?</p>
      <div className="welcome-levels" role="group" aria-labelledby="welcome-question">
        {Object.entries(scopes).map(([name, { label }]) => (
          <button key={name} type="button" onClick={() => onPick(name)}>
            <strong>{label}</strong>
            <span>{wordsIn(name).length.toLocaleString('ko-KR')}개</span>
          </button>
        ))}
      </div>
    </main>
  )
}

export default Welcome
