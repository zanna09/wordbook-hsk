import { words } from './words.js'

function normalize(text) {
  return text.toLowerCase().replace(/[üǖǘǚǜ]/g, 'v').normalize('NFD')
    .replace(/[\u0300-\u036f\s]/g, '')
}

export function findWords(query, saved, favorites) {
  const key = normalize(query)
  return words.filter(item => (!saved || favorites.includes(item.word)) &&
    [item.word, item.meaning, item.pinyin].some(value => normalize(value).includes(key)))
}
