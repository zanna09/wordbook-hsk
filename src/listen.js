// 브라우저에 들어 있는 중국어 목소리를 찾는다. 없으면 null
export function findVoice() {
  if (!('speechSynthesis' in window)) return null

  const voices = window.speechSynthesis
    .getVoices()
    .filter((voice) => /^zh[-_]CN/i.test(voice.lang))

  // 맥에서는 Tingting 목소리가 가장 또렷하다. 없으면 컴퓨터에 깔린 목소리부터 고른다
  return (
    voices.find((voice) => /ting-?ting/i.test(voice.name)) ??
    voices.find((voice) => voice.localService) ??
    voices[0] ??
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
