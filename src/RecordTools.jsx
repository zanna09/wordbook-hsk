import { useRef, useState } from 'react'
import AskBox from './AskBox.jsx'
import QuietButton from './QuietButton.jsx'
import { exportRecord, readRecord } from './record.js'

// 블록(컴포넌트): 공부 기록을 파일로 내보내고, 가져오고, 처음부터 다시 시작하는 줄
// 스티커(props): memorizedCount 는 외운 단어의 개수, canReset 은 지울 기록이 있는지,
//               onImport 는 가져온 기록으로 바꾸는 일, onReset 은 처음부터 다시 시작하는 일
function RecordTools({ memorizedCount, canReset, onImport, onReset }) {
  // 스위치(useState) 두 개: asking 은 물어보는 중인 일('import', 'reset', 아니면 null),
  // notes 는 파일에서 꺼낸 기록(못 읽었으면 null, 아직 안 골랐으면 undefined)
  const [asking, setAsking] = useState(null)
  const [notes, setNotes] = useState(undefined)
  const picker = useRef(null)

  async function pickFile(event) {
    const file = event.target.files[0]
    event.target.value = '' // 같은 파일을 다시 골라도 알아차리게
    if (!file) return

    const next = await readRecord(file)
    setNotes(next)
    setAsking(next ? 'import' : null)
  }

  function close() {
    setAsking(null)
    setNotes(undefined)
  }

  return (
    <>
      <div className="setting">
        <span>기록</span>
        <div className="setting-tools">
          <QuietButton icon="down" name="내보내기" onClick={exportRecord} />
          <QuietButton icon="up" name="가져오기" onClick={() => picker.current.click()} />
          {canReset && (
            <QuietButton
              icon="reset"
              name="리셋"
              onClick={() => {
                close()
                setAsking('reset')
              }}
            />
          )}
          <input ref={picker} type="file" accept=".json,application/json" hidden onChange={pickFile} />
        </div>
      </div>

      {notes === null && <p role="alert">이 단어장의 기록 파일이 아닙니다</p>}

      {asking === 'import' && (
        <AskBox
          question="이 기록으로 바꿀까요?"
          detail="지금 기록은 사라지며, 되돌릴 수 없습니다"
          yes="바꾸기"
          onYes={() => {
            onImport(notes)
            close()
          }}
          onNo={close}
        />
      )}

      {asking === 'reset' && (
        <AskBox
          question="처음부터 다시 시작할까요?"
          detail={`암기 기록 ${memorizedCount}개와 오답노트, 인형 도감이 지워지며, 되돌릴 수 없습니다`}
          yes="리셋"
          onYes={() => {
            onReset()
            close()
          }}
          onNo={close}
        />
      )}
    </>
  )
}

export default RecordTools
