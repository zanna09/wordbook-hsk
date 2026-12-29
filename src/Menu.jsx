import ThemeButton from './ThemeButton.jsx'
import SoundButton from './SoundButton.jsx'
import { HOME } from './usePage.js'

// 블록(컴포넌트): 제목 바로 아래의 메뉴. 누르면 주소가 바뀌고, 주소를 따라 화면이 바뀐다
// 스티커(props): view 는 지금 보고 있는 화면, noteCount 는 오답노트의 단어 개수,
//               onToday 는 오늘로 돌아가는 일
function Menu({ view, noteCount, onToday }) {
  const links = [
    { name: 'day', label: '오늘의 단어' },
    { name: 'library', label: '단어 찾기' },
    { name: 'wrong', label: noteCount > 0 ? `오답노트 ${noteCount}` : '오답노트' },
  ]

  return (
    <nav className="menu" aria-label="메뉴">
      <div className="menu-links">
        <a className="home-link" href={HOME} aria-label="홈" title="처음 화면" onClick={() => window.scrollTo(0, 0)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3.5 11.5L12 4l8.5 7.5M6 9.5V20h12V9.5M10 20v-5.5h4V20" />
          </svg>
        </a>
        {links.map((link) => (
          <a
            key={link.name}
            href={`#${link.name}`}
            aria-current={link.name === view ? 'page' : undefined}
            onClick={() => {
              if (link.name === 'day') onToday() // 다른 날을 보고 있었어도 오늘을 보여 준다
              window.scrollTo(0, 0) // 새 화면은 맨 위부터 보여 준다
            }}
          >
            {link.label}
          </a>
        ))}
        <ThemeButton />
        <SoundButton />
      </div>
    </nav>
  )
}

export default Menu
