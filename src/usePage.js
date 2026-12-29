import { useEffect, useState } from 'react'

// 맨 처음 화면의 주소. 이 주소일 때는 단어장 대신 급수를 고르는 화면이 나온다
export const HOME = '#home'

// 화면 이름: 오늘의 단어, 오답노트, 한 단어씩 외우기, 시험
// 주소 끝에 #wrong 처럼 붙는다. # 뒤는 서버로 가지 않아서, 깃허브에 올려도 새로고침이 된다
const PAGES = ['day', 'library', 'wrong', 'study', 'quiz']

// 주소를 보고 어느 화면인지 읽는다. 모르는 이름이면 오늘의 단어
function readPage() {
  const name = window.location.hash.slice(1)
  return PAGES.includes(name) ? name : 'day'
}

// 처음 열 때의 화면. 주소에 화면 이름이 없으면 #day 를 붙인다
// 외우던 것과 시험지는 새로고침하면 사라지니까, 그 주소로 열어도 오늘의 단어를 보여 준다
function firstPage() {
  const name = readPage()
  const first = ['library', 'wrong'].includes(name) ? name : 'day'
  window.history.replaceState(null, '', `#${first}`)
  return first
}

// 스위치(useState)와 비슷하지만, 화면을 바꾸면 주소도 함께 바뀐다
export function usePage() {
  const [page, setPage] = useState(firstPage)

  // 뒤로 가기, 앞으로 가기를 누르면 주소가 바뀐다. 그때 화면도 따라간다
  useEffect(() => {
    function followAddress() {
      setPage(readPage())
    }

    window.addEventListener('hashchange', followAddress)
    return () => window.removeEventListener('hashchange', followAddress)
  }, [])

  // 다른 화면으로 간다. 뒤로 가기를 누르면 지금 화면으로 돌아온다
  function goTo(name) {
    if (name === page) return
    window.location.hash = name
    setPage(name)
  }

  // 지금 화면을 다른 화면으로 바꿔 끼운다. 뒤로 가기를 눌러도 지금 화면은 나오지 않는다
  function swapTo(name) {
    window.location.replace(`#${name}`)
    setPage(name)
  }

  return { page, goTo, swapTo }
}
