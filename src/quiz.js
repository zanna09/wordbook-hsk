// 한 문제에 나오는 보기의 개수
const CHOICE_COUNT = 4

// 뜻이 거의 같아서 보기에 함께 나오면 헷갈리는 단어들. 헷갈리는 짝을 찾으면 여기에 더한다
export const ALIKE = [
  ['立即', '立刻'],
  ['导致', '造成'],
  ['合作', '配合'],
  ['承担', '担任'],
  ['总之', '反正', '毕竟'],
  ['改善', '改进', '改革'],
  ['彻底', '完美', '完整'],
  ['运气', '命运', '幸运'],
  ['辞职', '失业', '退休'],
  ['依然', '始终', '至今'],
  ['提问', '咨询'],
  ['劝', '说服'],
  ['设施', '设备'],
  ['措施', '方案'],
]

// 순서를 무작위로 섞는다. 뒤에서부터 하나씩, 앞쪽의 아무 자리와 바꾼다
export function shuffle(list) {
  const mixed = [...list]
  for (let i = mixed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[mixed[i], mixed[j]] = [mixed[j], mixed[i]]
  }
  return mixed
}

// 뜻이 비슷한지 본다. 뜻의 첫 두 글자가 같거나(등록하다, 등록하다), 위 목록에 함께 있으면 비슷하다
export function isAlike(a, b) {
  const heads = (item) => item.meaning.split(',').map((part) => part.trim().slice(0, 2))
  return (
    heads(a).some((head) => heads(b).includes(head)) ||
    ALIKE.some((group) => group.includes(a.word) && group.includes(b.word))
  )
}

// 틀린 보기를 count 개 고른다. 목록을 섞어 가며 앞에서부터 보고, 다 모이면 멈춘다
// 끝까지 보지 않아서 단어가 수천 개여도 금방 끝난다
function pickOthers(item, mixed, count) {
  const seen = new Set([item.pinyin])
  const others = []
  for (let i = 0; i < mixed.length && others.length < count; i++) {
    const j = i + Math.floor(Math.random() * (mixed.length - i))
    ;[mixed[i], mixed[j]] = [mixed[j], mixed[i]]
    const other = mixed[i]
    if (seen.has(other.pinyin) || isAlike(other, item)) continue
    seen.add(other.pinyin)
    others.push(other)
  }
  return others
}

// 시험지를 만든다. items 의 단어가 모두 한 번씩, 무작위 순서로 나온다
// 틀린 보기는 pool(지금까지 나온 단어)에서 고른다
export function eligible(items, mode) {
  return mode === 'blank' ? items.filter(item => item.example?.includes(item.word)) : items
}

export function makeQuiz(items, pool, mode = 'mixed') {
  // 단어 보고 뜻 고르기(true)와 뜻 보고 단어 고르기(false)를 반반 섞는다
  const start = Math.random() < 0.5 ? 0 : 1
  const kinds = shuffle(items.map((_, i) => (i + start) % 2 === 0))

  const mixed = [...pool]

  return shuffle(items).map((item, i) => ({
    item,
    asksMeaning: mode === 'audio' || (mode === 'mixed' && kinds[i]),
    choices: shuffle([item, ...pickOthers(item, mixed, CHOICE_COUNT - 1)]),
  }))
}
