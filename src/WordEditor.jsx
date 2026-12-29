import { useRef, useState } from 'react'
import { scopes } from './words.js'

const EMPTY = { word: '', pinyin: '', meaning: '' }

// 입력 칸 세 개: 이름, 최대 글자 수, 칸에 적는 언어
const FIELDS = [
  { name: 'word', label: '단어', max: 20, lang: 'zh-CN' },
  { name: 'pinyin', label: '병음', max: 60 },
  { name: 'meaning', label: '뜻', max: 60 },
]

// 블록(컴포넌트): 단어를 더하는 칸
// 스티커(props): first 는 처음에 골라져 있는 급수, onAdd 는 단어를 더하는 일(이미 있으면 false 를 돌려준다)
function WordEditor({ first, onAdd }) {
  // 스위치(useState) 세 개: draft 는 적고 있는 글, range 는 고른 급수, note 는 더한 뒤에 알려 줄 말
  const [draft, setDraft] = useState(EMPTY)
  const [range, setRange] = useState(first)
  const [note, setNote] = useState('')
  const wordInput = useRef(null)

  function submit(event) {
    event.preventDefault()
    const item = Object.fromEntries(Object.entries(draft).map(([name, text]) => [name, text.trim()]))
    if (!onAdd({ ...item, range })) {
      setNote('이미 있는 단어입니다')
      return
    }
    setDraft(EMPTY)
    setNote(`${item.word} 추가했습니다`)
    wordInput.current.focus() // 이어서 바로 다음 단어를 적을 수 있게
  }

  return (
    <form className="library word-editor" onSubmit={submit}>
      {FIELDS.map(({ name, label, max, lang }) => (
        <input
          key={name}
          ref={name === 'word' ? wordInput : null}
          aria-label={label}
          placeholder={label}
          lang={lang}
          autoComplete="off"
          required
          pattern=".*\S.*" // 빈칸만 적으면 더하지 않는다
          maxLength={max}
          value={draft[name]}
          onChange={(event) => {
            setDraft({ ...draft, [name]: event.target.value })
            setNote('')
          }}
        />
      ))}
      <select className="scope-picker" aria-label="급수" value={range} onChange={(event) => setRange(event.target.value)}>
        {Object.entries(scopes).map(([name, { label }]) => <option key={name} value={name}>{label}</option>)}
      </select>
      <button className="line-button main-button">추가</button>
      <small role="status">{note}</small>
    </form>
  )
}

export default WordEditor
