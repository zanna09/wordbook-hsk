import { useEffect, useRef, useState } from 'react'

// 한 번에 그리는 줄의 개수
const STEP = 100

// 블록(컴포넌트): 긴 목록. 처음에는 100줄만 그리고, 아래로 내리면 이어서 더 그린다
// 단어가 수천 개여도 휴대폰에서 느려지지 않는다
// 스티커(props): items 는 목록 전체, children 은 한 줄을 그리는 방법
function LongList({ items, children }) {
  const [limit, setLimit] = useState(STEP)
  const end = useRef(null)
  const hasMore = limit < items.length

  // 목록 끝이 화면에 가까워지면 100줄을 더 그린다
  useEffect(() => {
    if (!hasMore) return
    // 빨리 내리면 알림이 여러 개 한꺼번에 온다. 하나라도 가까워졌다고 하면 더 그린다
    const watcher = new IntersectionObserver(
      (notes) => notes.some((note) => note.isIntersecting) && setLimit((now) => now + STEP),
      { rootMargin: '1500px' },
    )
    watcher.observe(end.current)
    return () => watcher.disconnect()
  }, [hasMore, limit])

  return (
    <>
      {items.slice(0, limit).map(children)}
      {hasMore && <div ref={end} />}
    </>
  )
}

export default LongList
