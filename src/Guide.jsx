import { useRef, useState } from 'react'

// 사용법. 줄을 더하거나 고치면 화면에도 그대로 나온다
const GUIDE = [
  { name: '단어 구성', text: 'HSK 2.0 단어를 1~3급, 4급, 5급, 6급으로 나눠 공부할 수 있어요. 빈칸 시험은 예문이 있는 5급 300개에서 출제합니다' },
  { name: '가챠 코인', text: '처음 시작하면 선물로 1코인을 받아요. 새 단어 10개와 복습일이 된 단어 정답 10개마다 각각 1코인, 오늘 목표를 달성하면 하루 한 번 1코인을 받아요. 마지막 코인은 완주 보상이에요. 현재 범위를 모두 한 번씩 외우면 남은 인형을 전부 뽑는 데 부족한 만큼 지급해요. 코인 1개로 인형을 한 번 뽑을 수 있어요. ‘가챠 열기’를 누르고 ‘1회 돌리기’ 또는 ‘10회 돌리기’를 선택하세요. 10회는 코인 10개로 서로 다른 인형 10개를 한 번에 뽑아요' },
  { name: '단어 편집', text: '단어 찾기에서 "편집"을 누르면 단어를 더하거나 지울 수 있습니다. 더한 단어는 그 급수의 다음 날 단어에 나옵니다. 이 브라우저에만 저장됩니다' },
  { name: '화면', text: '메뉴 오른쪽 달이나 해를 누르면 밝기가 바뀝니다' },
  { name: '뜻 보기', text: '뜻을 떠올린 뒤 눌러서 확인합니다' },
  { name: '네모 칸', text: '외운 단어를 표시합니다' },
  { name: '암기', text: '전에 외운 단어도 때맞춰 섞여 나옵니다' },
  { name: '한 번 더', text: '세 단어 뒤에 다시 나옵니다' },
  { name: '시험', text: '맞히면 외운 단어가 되고, 틀리면 오답노트에 담깁니다' },
  { name: '오답노트', text: '외우지 못하고 지나간 단어도 모입니다. 외우면 사라집니다' },
  { name: '진도 저장', text: '앞선 날에서 "여기까지 저장"을 누르면 그날이 오늘이 됩니다' },
  { name: '키보드', text: '스페이스 열어 보기, ← → 단어 넘기기, 1 한 번 더, 2 암기 완료' },
]

// 블록(컴포넌트): 제목 옆의 작은 물음표. 누르면 설정과 사용법이 펼쳐지고, 다시 누르거나 X 를 누르면 접힌다
// 스티커(props): children 은 사용법 위에 놓을 설정(하루 개수, 기록)
function Guide({ children }) {
  // 스위치(useState): 펼쳐져 있으면 true, 숨으면 false
  const [isOpen, setIsOpen] = useState(false)

  // 이름표(useRef): 물음표 버튼이 화면 어디에 있는지 가리킨다
  const helpButton = useRef(null)

  // X 를 누르면 접고, 물음표가 있는 맨 위로 돌아간다. 한참 내려가서 닫아도 길을 잃지 않는다
  function close() {
    helpButton.current.focus()
    setIsOpen(false)
  }

  return (
    <>
      <button
        ref={helpButton}
        type="button"
        className="guide-button"
        aria-label="설정과 사용법"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M9 9.4a3 3 0 1 1 4.4 2.7c-.9.5-1.4 1-1.4 2.1M12 17.4v.01" />
        </svg>
      </button>

      {isOpen && (
        <div className="guide">
          <div className="guide-top">
            <button type="button" className="guide-close" aria-label="닫기" onClick={close}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          {children}
          <dl>
            {GUIDE.map((item) => (
              <div key={item.name}>
                <dt>{item.name}</dt>
                <dd>{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </>
  )
}

export default Guide
