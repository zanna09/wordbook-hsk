// 브라우저에 들어 있는 중국어 목소리를 찾는다. 없으면 null
export function findVoice() {
  if (!('speechSynthesis' in window)) return null

  const all = window.speechSynthesis.getVoices()
  const voices = all
    .filter((voice) => /^zh[-_]CN/i.test(voice.lang))
    .filter((voice) => voice.localService || navigator.onLine) // 인터넷이 끊기면 컴퓨터에 깔린 목소리만
  const tingting = voices.find((voice) => /ting-?ting/i.test(voice.name))

  // 사파리와 아이폰에는 구글 목소리가 없다. 애플 목소리 중에서는 Tingting 이 가장 자연스럽다
  const isChrome = all.some((voice) => voice.name.startsWith('Google'))
  if (!isChrome) return tingting ?? voices[0] ?? null

  // 크롬에서는 구글 목소리가 읽는다. Tingting 은 크롬에서 고르면
  // 한국어 목소리가 대신 나와 한자를 한국어로 읽어서, 다른 목소리가 없을 때만 쓴다
  return (
    voices.find((voice) => voice.name.startsWith('Google')) ??
    voices.find((voice) => voice !== tingting) ??
    tingting ??
    null
  )
}

// 중국어를 소리 내어 읽는다
export function speak(text) {
  const sound = new SpeechSynthesisUtterance(text)
  sound.voice = findVoice()
  sound.lang = 'zh-CN'
  sound.rate = 0.8 // 읽는 속도. 1이 보통이고, 작을수록 천천히 읽는다

  window.speechSynthesis.cancel() // 앞에서 읽던 것은 멈춘다
  window.speechSynthesis.speak(sound)
}
