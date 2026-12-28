const key = 'hsk-feedback'
let context
let enabled = true
try {
  enabled = localStorage.getItem(key) !== 'off'
} catch {
  // 저장할 수 없을 때는 이 창에서만 설정을 유지한다.
}

export function soundEnabled() {
  return enabled
}

export function setSound(value) {
  enabled = value
  try {
    localStorage.setItem(key, value ? 'on' : 'off')
  } catch {
    // 브라우저가 저장을 차단해도 소리는 끌 수 있다.
  }
  if (value) reward()
}

// 클릭이나 키 입력 때만 오디오를 열고 짧게 울린다.
export function reward(complete = false, streak = 0) {
  if (!enabled || !window.AudioContext) return
  try {
    context ??= new AudioContext()
    if (context.state === 'suspended') context.resume().catch(() => {})
    const start = context.currentTime
    const scale = [523, 587, 659, 784, 880, 1047]
    const tones = complete ? [659, 784, 1047] : [scale[Math.min(streak, scale.length - 1)]]
    tones.forEach((frequency, index) => {
      const time = start + index * 0.12
      // 짧은 배음을 더해 나무 건반을 두드리는 질감을 낸다.
      for (const [ratio, volume, duration] of [[1, 0.085, 0.42], [3.98, 0.012, 0.08]]) {
        const oscillator = context.createOscillator()
        const gain = context.createGain()
        const end = time + duration
        oscillator.frequency.value = frequency * ratio
        gain.gain.setValueAtTime(0, time)
        gain.gain.linearRampToValueAtTime(volume, time + 0.005)
        gain.gain.exponentialRampToValueAtTime(0.0001, end)
        oscillator.connect(gain).connect(context.destination)
        oscillator.start(time)
        oscillator.stop(end)
      }
    })
  } catch {
    // 오디오 장치가 없어도 학습을 계속한다.
  }
}
