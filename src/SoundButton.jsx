import { useState } from 'react'
import { setSound, soundEnabled } from './feedback.js'

export default function SoundButton() {
  const [enabled, setEnabled] = useState(soundEnabled)
  return (
    <button
      type="button"
      className="sound-button"
      aria-label="학습 효과음"
      aria-pressed={enabled}
      title={enabled ? '효과음 끄기' : '효과음 켜기'}
      onClick={() => {
        setSound(!enabled)
        setEnabled(!enabled)
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 9h4l5-4v14l-5-4H3z" />
        <path d={enabled ? 'M15.5 9q3 3 0 6M18 6q6 6 0 12' : 'M16 10l5 5m0-5-5 5'} />
      </svg>
    </button>
  )
}
