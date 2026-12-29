import { specials } from './specials.js'
import { readList, saveList } from './lists.js'

export const EARNED = 'hsk-earned-words'
export const SHELF = 'hsk-plushies'
export const PIN = 'hsk-pinned-toy'

// 이름, 모양, 털색, 그림자, 리본, 등급
export const toys = [
  ['딸기 찹쌀이', 'bunny', '#fff6ea', '#e5bca6', '#ed7784', '일반'],
  ['꿀밤이', 'bear', '#eab77c', '#ad6b47', '#669b89', '일반'],
  ['우유 푸딩', 'cat', '#fff4d6', '#ddb789', '#f09b53', '일반'],
  ['말차 콩이', 'frog', '#b7df96', '#76a771', '#f69a80', '일반'],
  ['흑임자 모찌', 'panda', '#fff9ee', '#d8c4b2', '#74a58a', '일반'],
  ['복숭아 뽀뽀', 'pig', '#ffc4c1', '#dc8589', '#da596d', '일반'],
  ['구름 솜이', 'lamb', '#fff8ec', '#d6bca1', '#87bce0', '일반'],
  ['라벤더 루루', 'bunny', '#e1d2ff', '#af91cc', '#9874c9', '희귀'],
  ['눈꽃 설이', 'fox', '#e0f5ff', '#91b4d1', '#638ab3', '희귀'],
  ['귤빛 꼬미', 'fox', '#ffbd7f', '#cf7850', '#93ad70', '희귀'],
  ['별사탕 미미', 'cat', '#ffcfec', '#d28abc', '#b16fb8', '전설'],
  ['달빛 뭉치', 'bear', '#a2b7ef', '#666da7', '#e7a04f', '전설'],
]

export const CREDIT = 'hsk-coin-credit-v2'
export const WISH = 'hsk-toy-wish'
export const COST = 10
export const REWARDS = 'hsk-gacha-rewards-v3'

// 처음 온 사람에게 선물로 1코인을 준다. 한 번만 준다
// 외워서 번 코인과 따로 적어 두어서, 선물로 뽑아도 다음에 벌 코인이 줄지 않는다
export function giveFirstCoin() {
  const [saved] = readList(REWARDS)
  if (saved?.gift) return
  saveList(REWARDS, [{ reviews: 0, daily: 0, ...saved, coins: (saved?.coins ?? 0) + 1, gift: 1 }])
}

// 새 단어와 복습은 따로 10개씩 세고, 하루 목표는 날짜당 한 번만 지급한다.
export function progress(known, pool, dueWord, goalDate) {
  const seen = new Set(readList(EARNED))
  const reviewed = dueWord && seen.has(dueWord)
  known.forEach(word => seen.add(word))
  const [saved] = readList(REWARDS)
  const [legacy] = readList(CREDIT)
  const oldCoins = Number.isSafeInteger(legacy) ? Math.floor((seen.size + legacy) / 20) : 0
  const previous = saved?.coins ?? Math.max(oldCoins, new Set(readList(SHELF)).size)
  const reviews = (saved?.reviews ?? 0) + Number(Boolean(reviewed))
  const daily = (saved?.daily ?? 0) + Number(Boolean(goalDate && goalDate !== saved?.date))
  const completed = pool.length > 0 && pool.every(item => seen.has(item.word))
  const gift = saved?.gift ?? 0
  const base = Math.floor(seen.size / COST) + Math.floor(reviews / COST) + daily + gift
  // 마지막 한 번은 완주 때 지급하고, 범위를 바꿔도 이미 얻은 코인은 유지한다.
  const coins = Math.min(toys.length, Math.max(previous, completed ? toys.length : Math.min(base, toys.length - 1)))
  saveList(REWARDS, [{ coins, reviews, daily, gift, date: goalDate || saved?.date }])
  saveList(EARNED, [...seen])
  return coins * COST + (coins >= toys.length - 1 ? 0 : seen.size % COST)
}

export function wishLeft(owned, wish, start) {
  const group = toys[wish][7] ?? 0
  const ids = albums[group].ids
  const misses = owned.slice(start).filter(i => ids.includes(i)).length
  return Math.min(Math.max(1, 5 - misses), ids.filter(i => !owned.includes(i)).length)
}

export function draw(owned, group = -1, wish = null, start = 0) {
  const guaranteed = wish !== null && !owned.includes(wish) && wishLeft(owned, wish, start) === 1
  const weights = toys.map((toy, i) => owned.includes(i) || (group !== -1 && (toy[7] ?? 0) !== group) ? 0 :
    ({ 일반: 10, 희귀: 4, 전설: 1 })[toy[5]])
  let roll = Math.random() * weights.reduce((sum, weight) => sum + weight, 0)
  const selected = weights.findIndex(weight => (roll -= weight) < 0)
  if (selected >= 0 && guaranteed && (toys[selected][7] ?? 0) === (toys[wish][7] ?? 0)) return wish
  return selected
}

export function drawBatch(owned, count, earned, group, wish, start) {
  if (![1, 10].includes(count) || owned.length + count > coinCount(earned)) return []
  const next = [...owned]
  for (let n = 0; n < count; n++) {
    const id = draw(next, group, wish, start)
    if (id < 0) return []
    next.push(id)
  }
  return next.slice(owned.length)
}

// 저장된 인덱스를 유지하기 위해 기존 도감 뒤에만 새 시리즈를 추가한다.
const friends = [
  ['토끼','bunny'], ['곰돌이','bear'], ['냥이','cat'], ['개굴이','frog'],
  ['판다','panda'], ['꿀꿀이','pig'], ['양이','lamb'], ['여우','fox'],
  ['멍이','puppy'], ['병아리','chick'], ['펭귄','penguin'], ['코알라','koala'],
  ['사슴','deer'], ['다람이','squirrel'], ['햄찌','hamster'], ['물범','seal'], ['생쥐','mouse'],
]

const themes = [
  ['벚꽃','#ffd8df','#dc859b','#dc5276','flower'],
  ['바다','#bef1f1','#6ca5c2','#276e9c','sailor'],
  ['새싹','#d8edaa','#91b568','#548b47','leaf'],
  ['겨울밤','#d2defd','#879bc8','#c94a50','scarf'],
  ['딸기','#fff2dd','#e6b68e','#ed565a','berry'],
  ['꼬마 마법사','#d0bdf0','#876da9','#553887','wizard'],
  ['꿀단지','#ffe4a2','#cd9147','#975822','bee'],
  ['별빛','#c2c9ff','#817db5','#484e98','moon'],
  ['민트초코','#b7ebd7','#72ae96','#825442','choc'],
  ['비 오는 날','#ffe9ab','#dfad51','#e3942d','rain'],
  ['숲속 탐정','#ebceac','#b78e6d','#864832','glasses'],
  ['체리','#ffd7cb','#de9683','#bb3659','cherry'],
  ['구름 천사','#f6faff','#a1cbe0','#85aece','angel'],
  ['하트','#f3cde7','#c78ab6','#c4497e','heart'],
]

export const series = ['첫 만남', ...themes.map(([name]) => name)]
themes.forEach(([theme, fur, shade, ribbon, style], set) => {
  friends.forEach(([name, kind], n) => {
    const rank = (n + set * 5) % friends.length
    const grade = rank < 2 ? '전설' : rank < 7 ? '희귀' : '일반'
    toys.push([theme + ' ' + name, kind, fur, shade, ribbon, grade, style, set + 1])
  })
})

export const firstSpecial = series.length
for (const [name, , accent, , designs] of specials) {
  const group = series.length
  series.push(name)
  designs.forEach(([title, kind, fur, shade, x, y], n) => {
    const grade = ['일반', '일반', '희귀', '일반', '희귀', '전설'][n]
    toys.push([title, kind, fur, shade, accent, grade, 'special', group, [x,y]])
  })
}

export function coinCount(points) {
  return Math.min(toys.length, Math.floor(points / COST))
}

export const DISPLAY = 'hsk-toy-display'
export const albums = series.map((name, index) => ({
  name,
  ids: toys.flatMap((toy, i) => (toy[7] ?? 0) === index ? [i] : []),
  tint: index >= firstSpecial ? specials[index-firstSpecial][1] : index ? themes[index-1][1] : '#ffedb7',
  accent: index >= firstSpecial ? specials[index-firstSpecial][2] : index ? themes[index-1][3] : '#c98046',
  motif: index >= firstSpecial ? specials[index-firstSpecial][3] : ['✦','✿','≈','❧','❄','❀','✧','⬡','☾','◆','☂','⌕','♬','☁','♥'][index],
}))
