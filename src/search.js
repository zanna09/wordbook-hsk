import { wordsIn } from './words.js'

function normalize(text) {
  return text.toLowerCase().replace(/[üǖǘǚǜ]/g, 'v').normalize('NFD')
    .replace(/[\u0300-\u036f\s]/g, '')
}

// level 은 찾을 범위. 'all' 이면 모든 급수
export function findWords(query, saved, favorites, level = 'all') {
  const key = normalize(query)
  return wordsIn(level).filter(item => (!saved || favorites.includes(item.word)) &&
    (!key || [item.word, item.meaning, item.pinyin].some(value => normalize(value).includes(key))))
}
