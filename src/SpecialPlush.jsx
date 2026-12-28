import { useId } from 'react'

const vanilla = '#fff3db'
const pink = '#ff879a'
const mint = '#70af86'
const chocolate = '#744438'

function Body({ kind, wool, shade }) {
  switch (kind) {
    case 'whale': return <>
      <path d="M61 59Q27 9 21 38Q24 49 61 59Q85 2 102 26Q111 39 61 59" fill="#6dcbe2"/>
      <path d="M15 105C16 42 106 39 123 99Q144 117 148 86Q119 70 140 51L153 65Q169 45 176 58Q182 78 159 89Q159 161 69 158Q12 158 15 105" fill={wool}/>
      <path d="M18 124Q60 144 134 128Q110 158 62 154Q30 152 18 124" fill={vanilla}/>
      <ellipse cx="109" cy="129" rx="12" ry="22" transform="rotate(-40 109 129)" fill={wool}/>
    </>
    case 'octopus': return <>
      {[29,59,90,121,151].map(x=><ellipse key={x} cx={x} cy={145-Math.abs(x-90)*.15} rx="19" ry="23" fill={wool}/>)}
      <ellipse cx="90" cy="88" rx="66" ry="60" fill={wool}/>
      <path d="M55 50l6-4m7-2 6-2" stroke={vanilla} strokeWidth="5"/>
    </>
    case 'shell': return <>
      <path d="M90 148Q-8 109 21 75Q3 42 46 43Q53 12 78 31Q101 3 121 36Q155 23 154 61Q202 83 90 148" fill={wool}/>
      <path d="M28 71L90 141 48 44M78 33l12 108 32-104M154 62L90 141" stroke={vanilla} strokeWidth="5" fill="none"/>
      <ellipse cx="90" cy="145" rx="68" ry="20" fill={wool}/>
      <circle cx="90" cy="114" r="39" fill="#fff9f2" stroke="#ead9db" strokeWidth="4"/>
    </>
    case 'crab': return <>
      {[-1,1].map(s=><g key={s} transform={`translate(90 0) scale(${s} 1)`}>
        <path d="M45 109Q70 104 66 72M45 119l29 6M46 131l26 13M35 141l18 16" fill="none" stroke={shade} strokeWidth="10"/>
        <path d="M62 83Q26 72 46 32L65 54 79 29Q103 77 62 83" fill={wool}/>
      </g>)}
      <ellipse cx="90" cy="112" rx="61" ry="42" fill={wool}/>
    </>
    case 'jelly': return <>
      {[40,65,90,115,140].map((x,i)=><path key={x} d={`M${x} 97q-14 19 0 32t-3 ${i%2?38:24}`} fill="none" stroke={i%2?pink:shade} strokeWidth="13"/>)}
      <path d="M18 98C16 3 164 3 162 98Q151 129 126 108Q112 129 90 108Q68 129 54 108Q24 129 18 98" fill={wool}/>
      <path d="M43 68q4-14 21-19" stroke={vanilla} strokeWidth="7" fill="none"/>
    </>
    case 'starfish': return <>
      <path fill={wool} d="M73 42Q90-8 107 42L117 66 155 70Q188 76 143 108L129 119Q157 198 100 151L90 145Q23 190 49 125L51 119Q-19 69 33 69L63 66Z"/>
      <path d="M90 40v16M33 84l14 5m84 0 14-5M68 132l-7 10m51-10 7 10" stroke="#fff2d4" strokeWidth="6" strokeDasharray="1 9"/>
    </>
    case 'fish': return <>
      <path d="M44 61Q76 11 105 61M47 139Q89 184 110 137M106 91Q176 28 166 80L157 100Q191 177 109 117" fill={wool}/>
      <ellipse cx="74" cy="100" rx="65" ry="50" fill={wool}/>
      <path d="M84 56Q107 102 84 144M100 70q19 9 0 19q19 10 0 20q19 9 0 19M117 85q14 9 0 19q14 9 0 17" stroke={shade} strokeWidth="4" fill="none"/>
    </>
    case 'rice': return <>
      <path d="M60 44Q90 5 120 44L164 124Q181 165 134 163H46Q-1 165 16 124Z" fill={wool}/>
      <rect x="63" y="130" width="54" height="34" rx="6" fill="#34554c"/>
      <path d="M68 67l-5 6M90 47l6 4M115 68l4 5" stroke="#8a7061" strokeWidth="5"/>
    </>
    case 'roll': return <>
      <rect x="21" y="60" width="138" height="105" rx="48" fill={wool}/>
      <path d="M131 136C167 60 30 47 42 118Q49 159 110 143" fill={vanilla} stroke={vanilla} strokeWidth="11"/>
      <path d="M89 68Q31 22 89 30Q145 21 89 68" fill="#ef5161"/>
      <path d="M73 20l16 9 16-9" fill="none" stroke={mint} strokeWidth="9"/>
    </>
    case 'bao': return <>
      <path d="M19 120Q6 80 56 54Q85 42 78 24Q165 64 161 119C151 176 29 176 19 120" fill={wool}/>
      <path d="M41 79Q77 63 80 35M76 73Q95 59 85 37M111 73Q107 54 90 37M138 83Q124 56 96 40" stroke={shade} strokeWidth="4" fill="none"/>
    </>
    case 'tea': return <>
      <path d="M107 69l18-54" stroke="#9772af" strokeWidth="15"/>
      <path d="M32 61H148L135 156Q133 172 90 172T45 156Z" fill={wool} stroke={vanilla} strokeWidth="6"/>
      <rect x="23" y="49" width="134" height="23" rx="11" fill="#fff4e1"/>
      {[60,81,101,121].map((x,i)=><circle key={x} cx={x} cy={i%2?140:151} r="9" fill={chocolate}/>)}
    </>
    case 'flan': return <>
      <ellipse cx="90" cy="155" rx="81" ry="16" fill="#afdbd5"/>
      <path d="M42 64H138L154 143Q90 174 26 143Z" fill={wool}/>
      <path d="M38 77Q33 38 90 42T142 77Q132 97 120 78Q100 67 84 82T62 76Q44 100 38 77" fill="#a75a36"/>
      <path d="M90 41Q90 16 108 11" stroke={mint} strokeWidth="5" fill="none"/>
      <circle cx="89" cy="39" r="15" fill="#e0495a"/>
    </>
    case 'mushroom': return <>
      <path d="M56 75Q-2 175 90 169Q182 175 124 75" fill={vanilla} stroke="#dfc29b" strokeWidth="4"/>
      <path d="M14 78C43-3 137-3 166 78Q176 108 90 101T14 78" fill={wool}/>
      <g fill={vanilla}><circle cx="89" cy="45" r="16"/><circle cx="48" cy="70" r="11"/><circle cx="132" cy="72" r="14"/></g>
    </>
    case 'acorn': return <>
      <path d="M37 63Q28 147 90 171Q152 147 143 63" fill={wool}/>
      <path d="M89 42Q91 20 104 15" stroke={chocolate} strokeWidth="12" fill="none"/>
      <path d="M28 79C20 12 160 12 152 79Q146 95 28 79" fill={chocolate}/>
      <path d="M53 55l14 13 17-14 15 15 19-13" stroke="#bf8664" strokeWidth="5" fill="none"/>
    </>
    case 'snail': return <>
      <circle cx="112" cy="101" r="55" fill="#efa98c"/>
      <path d="M113 104q18-16 5-24C92 64 69 105 100 122Q143 144 148 89" stroke={vanilla} strokeWidth="9" fill="none"/>
      <path d="M37 89L26 49M67 89L77 49" stroke={shade} strokeWidth="7"/>
      <circle cx="25" cy="48" r="10" fill={wool}/><circle cx="78" cy="48" r="10" fill={wool}/>
      <path d="M15 110C15 55 101 60 91 114Q88 147 165 139Q178 168 51 162Q13 161 15 110" fill={wool}/>
    </>
    case 'carrot': return <>
      <path d="M90 70Q15 18 59 19L83 45Q65-26 101 24L97 46Q158-6 128 42Z" fill={mint}/>
      <path d="M38 95Q22 47 90 47T143 95Q90 251 38 95" fill={wool}/>
      <path d="M58 131h25m17 14h14m-3-75h24" stroke={shade} strokeWidth="5"/>
    </>
    case 'daisy': return <>
      {Array.from({length:10},(_,i)=><ellipse key={i} cx="90" cy="38" rx="21" ry="31" fill={wool} transform={`rotate(${i*36} 90 90)`}/>)}
      <circle cx="90" cy="90" r="43" fill="#ffca52"/>
    </>
    case 'caterpillar': return <>
      {[149,122,96,68].map((x,i)=><g key={x}>
        <circle cx={x} cy="151" r="11" fill={shade}/>
        <circle cx={x} cy={127-i*4} r={23+i*3} fill={wool}/>
      </g>)}
      <path d="M47 55L35 24M74 55L87 24" stroke={shade} strokeWidth="6"/>
      <circle cx="34" cy="23" r="10" fill={pink}/><circle cx="87" cy="23" r="10" fill={pink}/>
      <circle cx="60" cy="86" r="49" fill={wool}/>
    </>
    case 'ghost': return <>
      <path d="M28 83C28 2 148 2 148 83Q143 111 166 145Q171 171 128 153Q102 178 78 150Q52 179 36 148Q2 166 17 135Z" fill={wool}/>
      <path d="M40 109q25-7 21 15t-25 2M134 109q-25-7-21 15t25 2" fill={vanilla} stroke={shade} strokeWidth="3"/>
    </>
    case 'cloud': return <>
      <path d="M28 135Q-11 90 35 77Q34 50 62 58Q95-7 128 60Q163 56 155 88Q190 130 140 141H47Z" fill={wool}/>
      <path d="M50 152l-4 10m48-10-4 10m47-10-4 10" stroke="#8bc4f3" strokeWidth="9"/>
    </>
    case 'ufo': return <>
      <path d="M90 68V21" stroke={shade} strokeWidth="6"/><circle cx="90" cy="21" r="11" fill={pink}/>
      <ellipse cx="90" cy="92" rx="56" ry="53" fill="#a6eadc" stroke="#78babb" strokeWidth="6"/>
      <ellipse cx="90" cy="133" rx="55" ry="31" fill={shade}/>
      <ellipse cx="90" cy="123" rx="81" ry="24" fill={wool}/>
      {[34,70,110,146].map(x=><circle key={x} cx={x} cy={Math.abs(x-90)>40?120:128} r="8" fill="#ffef99"/>)}
    </>
    case 'moon': return <>
      <path d="M84 21C-18 38-4 169 94 169Q146 168 161 113Q52 149 84 21" fill={wool}/>
      <path d="M126 34l10 18 21 4-15 16 2 21-18-10-19 10 3-21-15-16 21-4Z" fill="#ffb5a9"/>
    </>
    case 'imp': return <>
      <path d="M44 63Q20 48 27 14L65 45M136 63Q160 48 153 14L115 45" fill="#ffd676"/>
      <path d="M24 86Q24 29 90 36T156 86L165 141Q153 181 90 158Q27 181 15 141Z" fill={wool}/>
      <path d="M64 48Q76 15 92 42T120 47" stroke={shade} strokeWidth="14" fill="none"/>
      <path d="M76 110l5 14 6-13m6 0 6 13 5-14" fill={vanilla}/>
    </>
    case 'dino': return <>
      <path d="M43 50L51 20 75 41 96 14 106 46 137 37 130 68 158 75 137 102" fill="#ffad75"/>
      <path d="M20 89C12 28 123 15 132 76Q134 130 169 114Q157 170 84 159Q17 153 20 89" fill={wool}/>
      <path d="M25 110l21 14 19-13 21 16 21-21 20 20 17-12Q147 173 83 173T25 110" fill={vanilla} stroke="#e5c9a4" strokeWidth="3"/>
      <path d="M52 145l4 4m48-6 8-5" stroke="#d2ad81" strokeWidth="8"/>
    </>
  }
}

export default function SpecialPlush({ toy }) {
  const id = useId()
  const [,kind,fur,shade,,,,,[x,y]] = toy
  const scale = ['moon','fish','snail'].includes(kind) ? .73 : 1
  return <svg className="plush" viewBox="0 0 180 192" aria-hidden="true">
    <defs>
      <radialGradient id={id} cx=".4" cy=".33" r=".72">
        <stop stopColor={fur}/><stop offset=".58" stopColor={fur}/><stop offset="1" stopColor={shade}/>
      </radialGradient>
      <filter id={id+'-fabric'}>
        <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" result="fleece"/>
        <feDisplacementMap in="SourceGraphic" in2="fleece" scale="3"/>
      </filter>
    </defs>
    <ellipse cx="90" cy="176" rx="56" ry="7" fill="#75432b" opacity=".12"/>
    <g strokeLinecap="round" strokeLinejoin="round" filter={'url(#'+id+'-fabric)'}>
      <Body kind={kind} wool={'url(#'+id+')'} shade={shade}/>
    </g>
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill="#422e31">
      {[-1,1].map(s=><g key={s}>
        <ellipse cx={s*26} cy="9" rx="8" ry="5" fill={pink} opacity=".75"/>
        {['cloud','moon'].includes(kind) ?
          <path d={`M${s*18-6} 0q6 7 12 0`} fill="none" stroke="#422e31" strokeWidth="3.5" strokeLinecap="round"/> :
          <><ellipse cx={s*18} rx="5" ry="6"/><circle cx={s*18-1} cy="-2" r="1.8" fill="white"/></>}
      </g>)}
      <path d="M-6 6q6 9 12 0" stroke="#422e31" strokeWidth="3" strokeLinecap="round" fill="none"/>
    </g>
  </svg>
}
