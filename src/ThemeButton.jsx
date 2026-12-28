import { useState } from 'react'

const key = 'hsk-theme'
function initialTheme() {
  try {
    return localStorage.getItem(key) === 'dark' ? 'dark' : 'light'
  } catch {
    return 'light'
  }
}
const root = document.documentElement
root.dataset.theme = initialTheme()

export default function ThemeButton() {
  const [dark, setDark] = useState(root.dataset.theme === 'dark')
  function toggle() {
    const next = dark ? 'light' : 'dark'
    root.dataset.theme = next
    setDark(!dark)
    try { localStorage.setItem(key, next) } catch { /* 현재 창에서만 유지 */ }
  }
  return (
    <button className="sound-button theme-button" aria-label="다크 모드" aria-pressed={dark}
      title={dark ? '밝은 화면으로' : '어두운 화면으로'} onClick={toggle}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {dark ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>
          : <path d="M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z"/>}
      </svg>
    </button>
  )
}
