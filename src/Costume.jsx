export default function Costume({ style, color }) {
  switch (style) {
    case 'flower':
      return <g transform="translate(47 57)">{[0,72,144,216,288].map(a =>
        <ellipse key={a} transform={`rotate(${a})`} cy="-10" rx="7" ry="10" fill={color}/>)}
        <circle r="6" fill="#ffe79a"/></g>
    case 'sailor':
      return <g fill={color}><path d="M53 120l37 17 37-17-10 30-27-10-27 10Z"/>
        <path d="M56 126l9 18 25-8 25 8 9-18" fill="none" stroke="#fff" strokeWidth="3"/>
        <path d="M90 133l-9 22 9 9 9-9Z" fill="#e36157"/></g>
    case 'leaf':
      return <path d="M64 49Q21 43 24 13Q58 11 64 49Q54 17 81 10Q92 37 64 49" fill={color}/>
    case 'scarf':
      return <g fill={color}><rect x="101" y="128" width="19" height="44" rx="6" transform="rotate(-14 101 128)"/>
        <path d="M49 124Q85 139 131 124" stroke={color} strokeWidth="17" strokeLinecap="round" fill="none"/>
        <path d="M59 126Q85 137 124 126M110 152l17-4" stroke="#ffe5bc" strokeWidth="3" fill="none"/></g>
    case 'berry':
      return <g transform="translate(49 54) rotate(-25)"><path fill={color} d="M0 21C-37-13-5-19 0-13C5-19 37-13 0 21"/>
        <path fill="#52995f" d="M0-20L5-14 17-17 7-7 0-12-9-7-18-16-6-14Z"/>
        <path stroke="#ffeeb5" strokeWidth="3" d="M-8-3v4M6-4v4M0 6v4"/></g>
    case 'wizard':
      return <g transform="rotate(-19 54 49)"><path fill={color} d="M29 48L56 2 78 48Z"/>
        <ellipse cx="53" cy="49" rx="36" ry="7" fill={color}/><path d="M36 37h36" stroke="#ffcc63" strokeWidth="7"/></g>
    case 'bee':
      return <g><ellipse cx="90" cy="151" rx="18" ry="14" fill="#ffc245"/>
        <path d="M84 139v24m12-24v24" stroke="#643d2f" strokeWidth="5"/>
        <path d="M90 140C55 141 75 109 90 140C105 109 125 141 90 140" fill="#fff" stroke="#b0dcdd" strokeWidth="2"/></g>
    case 'moon':
      return <path fill="#ffda77" d="M60 31A20 20 0 1 0 77 60A18 18 0 0 1 60 31"/>
    case 'choc':
      return <g transform="translate(31 39) rotate(-19)" fill={color} stroke="#61392f" strokeWidth="2">
        <rect width="32" height="27" rx="3"/><path d="M16 0v27M0 13h32" stroke="#dda785"/></g>
    case 'rain':
      return <g fill={color}><path d="M27 61Q45 13 65 54Z"/><ellipse cx="46" cy="58" rx="31" ry="6"/>
        <path d="M18 84q-13 20 0 20t0-20M155 57q-13 20 0 20t0-20" fill="#63b7ec"/></g>
    case 'glasses':
      return <g stroke={color} strokeWidth="4" fill="none" transform="rotate(-5 90 86)">
        <circle cx="65" cy="88" r="19"/><circle cx="115" cy="88" r="19"/><path d="M84 87q6-6 12 0"/></g>
    case 'cherry':
      return <g fill={color}><path d="M32 65Q50 54 54 35L59 63" stroke="#577a48" strokeWidth="4" fill="none"/>
        <circle cx="32" cy="65" r="10"/><circle cx="57" cy="64" r="10"/></g>
    case 'angel':
      return <g fill="white" stroke="#ffe19b" strokeWidth="3">
        <ellipse cx="90" cy="12" rx="37" ry="7" fill="none"/>
        <path d="M41 145Q2 147 7 110Q36 117 41 145M139 145Q178 147 173 110Q144 117 139 145"/></g>
    case 'heart':
      return <path d="M90 166C24 127 76 113 90 132C104 113 156 127 90 166" fill={color} stroke="#fff0df" strokeWidth="3"/>
    default: return null
  }
}
