// Custom inline SVG illustrations for Pokemon (12), Morning Routine (4), and Reading Tree (4 stages)

// Each detailed Pokemon illustration gets its own gradient/clip ids so several
// SVGs on one screen never collide.
let __pokemonSvgSeq = 0;

const POKEMON_LIST = [
  { id: 'pikachu', name: '피카츄', type: '전기', cost: 0, desc: '반짝반짝 에너지 넘치는 단짝!' },
  { id: 'eevee', name: '이브이', type: '노말', cost: 150, desc: '폭신한 목털이 귀여운 친구' },
  { id: 'bulbasaur', name: '이상해씨', type: '풀·독', cost: 180, desc: '등의 씨앗이 쑥쑥 자라요' },
  { id: 'charmander', name: '파이리', type: '불꽃', cost: 180, desc: '꼬리 불꽃이 활활 타올라요' },
  { id: 'squirtle', name: '꼬부기', type: '물', cost: 180, desc: '동글동글 물대포 명수' },
  { id: 'jigglypuff', name: '푸린', type: '노말·페어리', cost: 200, desc: '노래를 부르면 기분이 좋아져요' },
  { id: 'sprigatito', name: '나오하', type: '풀', cost: 220, desc: '향기로운 잎사귀 아기 고양이' },
  { id: 'sylveon', name: '님피아', type: '페어리', cost: 300, desc: '리본이 살랑살랑 다정한 친구' },
  { id: 'snorlax', name: '잠만보', type: '노말', cost: 320, desc: '밥 잘 먹고 푹 자는 든든한 친구' },
  { id: 'lucario', name: '루카리오', type: '격투·강철', cost: 380, desc: '정의롭고 멋진 파동의 전사' },
  { id: 'charizard', name: '리자몽', type: '불꽃·비행', cost: 450, desc: '하늘을 가르는 용감한 드래곤' },
  { id: 'mew', name: '뮤', type: '에스퍼', cost: 600, desc: '모든 포켓몬의 신비로운 친구' }
];

function renderPokemonSVG(id, size = 64) {
  const s = `width="${size}" height="${size}" viewBox="0 0 100 100"`;
  switch (id) {
    case 'pikachu': {
      // Detailed front-facing Pikachu. Unique id suffix per call keeps gradients/clips
      // (and multiple Pikachu on the same screen) safe.
      const uid = `pk${++__pokemonSvgSeq}`;
      const earD = 'M -7.6 2 C -8.8 -8 -6.6 -20 0 -35 C 6.6 -20 8.8 -8 7.6 2 Z';
      const tailD = 'M -5.5 1 L 5.5 1 L 5.5 -12 L 10 -14 L 10 -25 L 5 -27 L 5 -36 L 11 -38 L 11 -49 L -7 -42 L -7 -30 L -2 -28 L -2 -19 L -7 -17 L -7 -7 Z';
      const headD = 'M 50 20.5 C 69 20.5 80.5 31 80 46 C 79.8 53 82.5 58.5 78.5 65 C 74 72 63 74.5 50 74.5 C 37 74.5 26 72 21.5 65 C 17.5 58.5 20.2 53 20 46 C 19.5 31 31 20.5 50 20.5 Z';
      const ear = (tf) => `
        <g transform="${tf}">
          <path d="${earD}" fill="url(#${uid}-fur)" stroke="#4A3728" stroke-width="2.6" stroke-linejoin="round"/>
          <g clip-path="url(#${uid}-earclip)">
            <rect x="-12" y="-38" width="24" height="14" fill="#2A2420"/>
            <path d="M -8 -8 C -8.6 -15 -5.4 -23 -1.8 -29" fill="none" stroke="#FFF2A8" stroke-width="1.6" stroke-linecap="round" opacity="0.45"/>
          </g>
          <path d="${earD}" fill="none" stroke="#4A3728" stroke-width="2.6" stroke-linejoin="round"/>
        </g>`;
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-fur" x1="0.15" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#FFEA66"/>
            <stop offset="0.5" stop-color="#FFD637"/>
            <stop offset="1" stop-color="#F3B814"/>
          </linearGradient>
          <linearGradient id="${uid}-tail" x1="0.2" y1="0" x2="0.9" y2="1">
            <stop offset="0" stop-color="#FFE352"/>
            <stop offset="1" stop-color="#F2B413"/>
          </linearGradient>
          <radialGradient id="${uid}-cheek" cx="0.36" cy="0.34" r="0.78">
            <stop offset="0" stop-color="#FF7163"/>
            <stop offset="0.62" stop-color="#EF3D35"/>
            <stop offset="1" stop-color="#D51F1D"/>
          </radialGradient>
          <clipPath id="${uid}-earclip"><path d="${earD}"/></clipPath>
          <clipPath id="${uid}-tailclip"><path d="${tailD}"/></clipPath>
        </defs>

        <!-- lightning-bolt tail with brown root (behind the body) -->
        <g transform="translate(67 86) rotate(25)">
          <path d="${tailD}" fill="url(#${uid}-tail)"/>
          <g clip-path="url(#${uid}-tailclip)">
            <polygon points="-9,3 8,3 8,-17 2,-20 -9,-14" fill="#8A5A2B"/>
            <polygon points="-9,-10 8,-10 8,-13 -9,-12" fill="#6E4520" opacity="0.6"/>
          </g>
          <path d="${tailD}" fill="none" stroke="#4A3728" stroke-width="2.4" stroke-linejoin="round"/>
        </g>

        <!-- long pointed ears with black tips -->
        ${ear('translate(35 30) rotate(-36)')}
        ${ear('translate(65 30) rotate(36)')}

        <!-- chubby body + soft belly -->
        <ellipse cx="50" cy="81.5" rx="18.5" ry="13" fill="url(#${uid}-fur)" stroke="#4A3728" stroke-width="2.4"/>
        <ellipse cx="50" cy="85" rx="10.5" ry="7.6" fill="#FFF4B8" opacity="0.62"/>

        <!-- little arms with paw lines -->
        <g transform="rotate(-30 33.5 81)">
          <ellipse cx="33.5" cy="81" rx="7" ry="4.3" fill="url(#${uid}-fur)" stroke="#4A3728" stroke-width="2.2"/>
        </g>
        <path d="M 28.6 82.9 L 30.8 84.5 M 30.2 81.4 L 31.6 83.2" fill="none" stroke="#4A3728" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
        <g transform="rotate(30 66.5 81)">
          <ellipse cx="66.5" cy="81" rx="7" ry="4.3" fill="url(#${uid}-fur)" stroke="#4A3728" stroke-width="2.2"/>
        </g>
        <path d="M 71.4 82.9 L 69.2 84.5 M 69.8 81.4 L 68.4 83.2" fill="none" stroke="#4A3728" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>

        <!-- feet with toes -->
        <ellipse cx="38.5" cy="92.5" rx="8.3" ry="5.4" fill="url(#${uid}-fur)" stroke="#4A3728" stroke-width="2.2"/>
        <ellipse cx="61.5" cy="92.5" rx="8.3" ry="5.4" fill="url(#${uid}-fur)" stroke="#4A3728" stroke-width="2.2"/>
        <path d="M 35.4 90.7 L 35.4 94.4 M 38.5 90.2 L 38.5 95 M 41.6 90.7 L 41.6 94.4" fill="none" stroke="#4A3728" stroke-width="1.2" stroke-linecap="round" opacity="0.75"/>
        <path d="M 58.4 90.7 L 58.4 94.4 M 61.5 90.2 L 61.5 95 M 64.6 90.7 L 64.6 94.4" fill="none" stroke="#4A3728" stroke-width="1.2" stroke-linecap="round" opacity="0.75"/>

        <!-- round head with puffy cheeks -->
        <path d="${headD}" fill="url(#${uid}-fur)" stroke="#4A3728" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M 30.5 33.5 C 34.5 26.5 43.5 23 52.5 23.5" fill="none" stroke="#FFF7C2" stroke-width="3" stroke-linecap="round" opacity="0.55"/>

        <!-- red electric cheeks with soft highlight -->
        <circle cx="28.5" cy="60.5" r="6.7" fill="url(#${uid}-cheek)" stroke="#C82D29" stroke-width="0.9"/>
        <ellipse cx="26.1" cy="58.2" rx="2.1" ry="1.3" transform="rotate(-28 26.1 58.2)" fill="#FFD6CF" opacity="0.72"/>
        <circle cx="71.5" cy="60.5" r="6.7" fill="url(#${uid}-cheek)" stroke="#C82D29" stroke-width="0.9"/>
        <ellipse cx="69.1" cy="58.2" rx="2.1" ry="1.3" transform="rotate(-28 69.1 58.2)" fill="#FFD6CF" opacity="0.72"/>

        <!-- big glossy eyes -->
        <ellipse cx="38" cy="47" rx="5.4" ry="6.4" fill="#231C18"/>
        <circle cx="36.1" cy="44.6" r="2.15" fill="#FFFFFF"/>
        <circle cx="40.2" cy="49.5" r="1.05" fill="#FFFFFF" opacity="0.95"/>
        <ellipse cx="62" cy="47" rx="5.4" ry="6.4" fill="#231C18"/>
        <circle cx="60.1" cy="44.6" r="2.15" fill="#FFFFFF"/>
        <circle cx="64.2" cy="49.5" r="1.05" fill="#FFFFFF" opacity="0.95"/>

        <!-- tiny nose and 'ω' smile -->
        <path d="M 48.9 52.3 L 51.1 52.3 L 50 54.5 Z" fill="#2B211C" stroke="#2B211C" stroke-width="0.8" stroke-linejoin="round"/>
        <path d="M 43.2 56.2 Q 46.6 60.6 50 56.4 Q 53.4 60.6 56.8 56.2" fill="none" stroke="#2B211C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    case 'eevee':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <path d="M26 42 L15 12 L42 30 Z" fill="#C68B59" stroke="#4A3728" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M22 20 L35 30 L27 36 Z" fill="#5C3A21"/>
        <path d="M74 42 L85 12 L58 30 Z" fill="#C68B59" stroke="#4A3728" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M78 20 L65 30 L73 36 Z" fill="#5C3A21"/>
        <ellipse cx="50" cy="72" rx="26" ry="15" fill="#FFF4E0" stroke="#4A3728" stroke-width="2.2"/>
        <ellipse cx="50" cy="54" rx="26" ry="23" fill="#C68B59" stroke="#4A3728" stroke-width="2.5"/>
        <circle cx="39" cy="51" r="4.5" fill="#2D241E"/><circle cx="40.5" cy="49.5" r="1.6" fill="#FFF"/>
        <circle cx="61" cy="51" r="4.5" fill="#2D241E"/><circle cx="62.5" cy="49.5" r="1.6" fill="#FFF"/>
        <ellipse cx="50" cy="57" rx="2.5" ry="1.8" fill="#2D241E"/>
        <path d="M45 62 Q50 66 55 62" fill="none" stroke="#2D241E" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case 'bulbasaur':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <path d="M35 38 Q50 12 65 38 Z" fill="#4ADE80" stroke="#1E4620" stroke-width="2.5"/>
        <path d="M43 32 Q50 22 57 32" fill="none" stroke="#166534" stroke-width="2"/>
        <ellipse cx="50" cy="60" rx="30" ry="24" fill="#6EE7B7" stroke="#1E4620" stroke-width="2.5"/>
        <circle cx="31" cy="52" r="4" fill="#0F766E" opacity="0.45"/>
        <circle cx="69" cy="55" r="5" fill="#0F766E" opacity="0.45"/>
        <ellipse cx="38" cy="56" rx="4.5" ry="5.5" fill="#DC2626"/><circle cx="39" cy="54" r="1.8" fill="#FFF"/>
        <ellipse cx="62" cy="56" rx="4.5" ry="5.5" fill="#DC2626"/><circle cx="63" cy="54" r="1.8" fill="#FFF"/>
        <path d="M40 68 Q50 74 60 68" fill="none" stroke="#1E4620" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    case 'charmander':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <path d="M74 72 Q90 66 86 48" fill="none" stroke="#FB923C" stroke-width="6" stroke-linecap="round"/>
        <path d="M86 48 Q80 34 88 26 Q95 36 86 48 Z" fill="#FDE047" stroke="#EA580C" stroke-width="2"/>
        <ellipse cx="50" cy="57" rx="27" ry="26" fill="#FB923C" stroke="#7C2D12" stroke-width="2.5"/>
        <ellipse cx="50" cy="72" rx="16" ry="11" fill="#FEF08A"/>
        <circle cx="39" cy="50" r="4.5" fill="#1E293B"/><circle cx="40.5" cy="48.5" r="1.6" fill="#FFF"/>
        <circle cx="61" cy="50" r="4.5" fill="#1E293B"/><circle cx="62.5" cy="48.5" r="1.6" fill="#FFF"/>
        <path d="M42 61 Q50 67 58 61" fill="none" stroke="#7C2D12" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    case 'squirtle':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="50" cy="60" rx="31" ry="25" fill="#92400E" stroke="#451A03" stroke-width="2.5"/>
        <ellipse cx="50" cy="56" rx="26" ry="24" fill="#60A5FA" stroke="#1E3A8A" stroke-width="2.5"/>
        <ellipse cx="50" cy="72" rx="17" ry="11" fill="#FEF3C7"/>
        <circle cx="39" cy="50" r="4.5" fill="#7F1D1D"/><circle cx="40.5" cy="48.5" r="1.6" fill="#FFF"/>
        <circle cx="61" cy="50" r="4.5" fill="#7F1D1D"/><circle cx="62.5" cy="48.5" r="1.6" fill="#FFF"/>
        <path d="M42 60 Q50 66 58 60" fill="none" stroke="#1E3A8A" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    case 'jigglypuff':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <polygon points="22,36 18,16 38,26" fill="#F9A8D4" stroke="#831843" stroke-width="2.5"/>
        <polygon points="78,36 82,16 62,26" fill="#F9A8D4" stroke="#831843" stroke-width="2.5"/>
        <circle cx="50" cy="56" r="30" fill="#FBCFE8" stroke="#831843" stroke-width="2.5"/>
        <path d="M46 28 Q56 26 54 37 Q47 40 46 33" fill="#F9A8D4" stroke="#831843" stroke-width="2"/>
        <circle cx="37" cy="55" r="8" fill="#FFF" stroke="#831843" stroke-width="1.5"/>
        <circle cx="37" cy="55" r="5" fill="#10B981"/><circle cx="39" cy="53" r="2" fill="#FFF"/>
        <circle cx="63" cy="55" r="8" fill="#FFF" stroke="#831843" stroke-width="1.5"/>
        <circle cx="63" cy="55" r="5" fill="#10B981"/><circle cx="65" cy="53" r="2" fill="#FFF"/>
        <path d="M46 66 Q50 70 54 66" fill="none" stroke="#831843" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case 'snorlax':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <polygon points="24,36 20,18 38,26" fill="#1E3A5F" stroke="#0F172A" stroke-width="2.5"/>
        <polygon points="76,36 80,18 62,26" fill="#1E3A5F" stroke="#0F172A" stroke-width="2.5"/>
        <ellipse cx="50" cy="58" rx="33" ry="29" fill="#1E3A5F" stroke="#0F172A" stroke-width="2.5"/>
        <ellipse cx="50" cy="60" rx="24" ry="21" fill="#FEF3C7"/>
        <path d="M35 48 Q40 45 45 48" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M55 48 Q60 45 65 48" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M44 58 Q50 61 56 58" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    case 'mew':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <path d="M68 72 Q88 60 80 38 Q74 26 84 22" fill="none" stroke="#F472B6" stroke-width="4" stroke-linecap="round"/>
        <polygon points="28,40 24,20 42,30" fill="#FBCFE8" stroke="#9D174D" stroke-width="2.2"/>
        <polygon points="72,40 76,20 58,30" fill="#FBCFE8" stroke="#9D174D" stroke-width="2.2"/>
        <ellipse cx="50" cy="55" rx="25" ry="23" fill="#FCE7F3" stroke="#9D174D" stroke-width="2.4"/>
        <ellipse cx="39" cy="53" rx="4.5" ry="6" fill="#3B82F6"/><circle cx="40.5" cy="51" r="1.8" fill="#FFF"/>
        <ellipse cx="61" cy="53" rx="4.5" ry="6" fill="#3B82F6"/><circle cx="62.5" cy="51" r="1.8" fill="#FFF"/>
        <path d="M46 64 Q50 67 54 64" fill="none" stroke="#9D174D" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case 'charizard':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <path d="M26 52 L6 24 L30 32 Z" fill="#0D9488" stroke="#7C2D12" stroke-width="2.2"/>
        <path d="M74 52 L94 24 L70 32 Z" fill="#0D9488" stroke="#7C2D12" stroke-width="2.2"/>
        <polygon points="34,34 26,14 44,28" fill="#F97316" stroke="#7C2D12" stroke-width="2.2"/>
        <polygon points="66,34 74,14 56,28" fill="#F97316" stroke="#7C2D12" stroke-width="2.2"/>
        <ellipse cx="50" cy="57" rx="26" ry="25" fill="#F97316" stroke="#7C2D12" stroke-width="2.5"/>
        <ellipse cx="50" cy="70" rx="16" ry="12" fill="#FEF08A"/>
        <polygon points="36,47 44,50 38,53" fill="#FFF"/>
        <polygon points="64,47 56,50 62,53" fill="#FFF"/>
        <path d="M42 61 Q50 66 58 61" fill="none" stroke="#7C2D12" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    case 'lucario':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <polygon points="32,38 26,12 44,28" fill="#2563EB" stroke="#1E293B" stroke-width="2.4"/>
        <polygon points="68,38 74,12 56,28" fill="#2563EB" stroke="#1E293B" stroke-width="2.4"/>
        <ellipse cx="50" cy="56" rx="25" ry="24" fill="#3B82F6" stroke="#1E293B" stroke-width="2.5"/>
        <path d="M28 50 Q50 42 72 50 L68 58 Q50 52 32 58 Z" fill="#1E293B"/>
        <ellipse cx="39" cy="52" rx="4" ry="3" fill="#EF4444"/><circle cx="40" cy="51.5" r="1.2" fill="#FFF"/>
        <ellipse cx="61" cy="52" rx="4" ry="3" fill="#EF4444"/><circle cx="62" cy="51.5" r="1.2" fill="#FFF"/>
        <ellipse cx="50" cy="72" rx="14" ry="10" fill="#FEF3C7"/>
        <polygon points="50,64 47,70 53,70" fill="#CBD5E1" stroke="#475569" stroke-width="1.2"/>
      </svg>`;
    case 'sylveon':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <path d="M30 38 L16 14 L42 30 Z" fill="#F9A8D4" stroke="#9D174D" stroke-width="2.2"/>
        <path d="M70 38 L84 14 L58 30 Z" fill="#F9A8D4" stroke="#9D174D" stroke-width="2.2"/>
        <path d="M24 68 Q12 58 18 46" fill="none" stroke="#F472B6" stroke-width="5" stroke-linecap="round"/>
        <path d="M76 68 Q88 58 82 46" fill="none" stroke="#60A5FA" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="50" cy="56" rx="26" ry="23" fill="#FFF1F2" stroke="#9D174D" stroke-width="2.4"/>
        <circle cx="39" cy="53" r="4.5" fill="#3B82F6"/><circle cx="40.5" cy="51.5" r="1.6" fill="#FFF"/>
        <circle cx="61" cy="53" r="4.5" fill="#3B82F6"/><circle cx="62.5" cy="51.5" r="1.6" fill="#FFF"/>
        <circle cx="50" cy="70" r="5" fill="#F472B6" stroke="#9D174D" stroke-width="1.5"/>
        <path d="M45 61 Q50 65 55 61" fill="none" stroke="#9D174D" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    case 'sprigatito':
    default:
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <polygon points="26,42 18,16 42,30" fill="#86EFAC" stroke="#14532D" stroke-width="2.4"/>
        <polygon points="74,42 82,16 58,30" fill="#86EFAC" stroke="#14532D" stroke-width="2.4"/>
        <ellipse cx="50" cy="57" rx="27" ry="24" fill="#BBF7D0" stroke="#14532D" stroke-width="2.5"/>
        <path d="M50 42 Q38 48 40 58 Q50 54 50 54 Q50 54 60 58 Q62 48 50 42 Z" fill="#22C55E"/>
        <ellipse cx="38" cy="54" rx="4.5" ry="5" fill="#EC4899"/><circle cx="39.5" cy="52" r="1.6" fill="#FFF"/>
        <ellipse cx="62" cy="54" rx="4.5" ry="5" fill="#EC4899"/><circle cx="63.5" cy="52" r="1.6" fill="#FFF"/>
        <path d="M45 64 Q50 68 55 64" fill="none" stroke="#14532D" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
  }
}

function renderMorningCardSVG(step) {
  const s = `width="64" height="64" viewBox="0 0 80 80"`;
  switch (step) {
    case 'wake':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <circle cx="58" cy="22" r="12" fill="#FDE047" stroke="#F59E0B" stroke-width="2"/>
        <path d="M58 6 V2 M58 42 V38 M42 22 H38 M78 22 H74" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="12" y="42" width="56" height="24" rx="6" fill="#93C5FD" stroke="#2563EB" stroke-width="2"/>
        <rect x="16" y="34" width="18" height="10" rx="4" fill="#FFF" stroke="#2563EB" stroke-width="2"/>
        <path d="M12 52 H68" stroke="#60A5FA" stroke-width="2"/>
      </svg>`;
    case 'wash':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <circle cx="26" cy="24" r="7" fill="#BAE6FD" stroke="#0284C7" stroke-width="2"/>
        <circle cx="54" cy="20" r="5" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
        <circle cx="42" cy="30" r="4" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.8"/>
        <rect x="18" y="46" width="44" height="10" rx="5" fill="#67E8F9" stroke="#0E7490" stroke-width="2"/>
        <rect x="46" y="38" width="14" height="8" rx="2" fill="#FFF" stroke="#0E7490" stroke-width="2"/>
        <path d="M49 38 V46 M53 38 V46 M57 38 V46" stroke="#94A3B8" stroke-width="1.5"/>
      </svg>`;
    case 'meal':
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="20" width="60" height="44" rx="10" fill="#FDE68A" stroke="#D97706" stroke-width="2.2"/>
        <circle cx="28" cy="46" r="12" fill="#FFF" stroke="#D97706" stroke-width="2"/>
        <circle cx="54" cy="46" r="10" fill="#FCA5A5" stroke="#DC2626" stroke-width="2"/>
        <rect x="18" y="26" width="20" height="10" rx="4" fill="#A7F3D0" stroke="#059669" stroke-width="1.8"/>
        <rect x="44" y="26" width="18" height="10" rx="4" fill="#FED7AA" stroke="#EA580C" stroke-width="1.8"/>
      </svg>`;
    case 'school':
    default:
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="24" width="40" height="42" rx="10" fill="#FCA5A5" stroke="#DC2626" stroke-width="2.2"/>
        <path d="M30 24 V16 Q40 10 50 16 V24" fill="none" stroke="#DC2626" stroke-width="3"/>
        <rect x="28" y="40" width="24" height="16" rx="4" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.8"/>
        <circle cx="40" cy="34" r="3" fill="#FACC15"/>
      </svg>`;
  }
}

function renderTreeSVG(books) {
  const stage = books >= 10 ? 4 : books >= 5 ? 3 : books >= 2 ? 2 : 1;
  const s = `width="130" height="120" viewBox="0 0 140 130"`;
  if (stage === 1) {
    return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="70" cy="112" rx="44" ry="10" fill="#D6B89C"/>
      <path d="M70 110 Q70 86 70 76" stroke="#65A30D" stroke-width="5" stroke-linecap="round"/>
      <path d="M70 88 Q52 72 48 80 Q56 92 70 88 Z" fill="#84CC16" stroke="#3F6212" stroke-width="1.8"/>
      <path d="M70 82 Q88 66 92 74 Q84 86 70 82 Z" fill="#A3E635" stroke="#3F6212" stroke-width="1.8"/>
    </svg>`;
  }
  if (stage === 2) {
    return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="70" cy="114" rx="46" ry="10" fill="#D6B89C"/>
      <rect x="65" y="72" width="10" height="42" rx="4" fill="#92400E"/>
      <circle cx="70" cy="56" r="24" fill="#86EFAC" stroke="#16A34A" stroke-width="2"/>
      <circle cx="54" cy="64" r="15" fill="#4ADE80" stroke="#16A34A" stroke-width="2"/>
      <circle cx="86" cy="64" r="15" fill="#4ADE80" stroke="#16A34A" stroke-width="2"/>
    </svg>`;
  }
  if (stage === 3) {
    return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="70" cy="115" rx="50" ry="10" fill="#D6B89C"/>
      <path d="M62 115 L64 68 L76 68 L78 115 Z" fill="#92400E"/>
      <circle cx="70" cy="46" r="30" fill="#4ADE80" stroke="#15803D" stroke-width="2.2"/>
      <circle cx="46" cy="58" r="22" fill="#22C55E" stroke="#15803D" stroke-width="2.2"/>
      <circle cx="94" cy="58" r="22" fill="#22C55E" stroke="#15803D" stroke-width="2.2"/>
      <circle cx="56" cy="42" r="4" fill="#F9A8D4"/>
      <circle cx="82" cy="50" r="4" fill="#F9A8D4"/>
      <circle cx="68" cy="62" r="4" fill="#FDE047"/>
    </svg>`;
  }
  return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="70" cy="116" rx="52" ry="10" fill="#D6B89C"/>
    <path d="M60 116 L63 62 L77 62 L80 116 Z" fill="#78350F"/>
    <circle cx="70" cy="42" r="34" fill="#22C55E" stroke="#166534" stroke-width="2.4"/>
    <circle cx="42" cy="56" r="24" fill="#4ADE80" stroke="#166534" stroke-width="2.4"/>
    <circle cx="98" cy="56" r="24" fill="#4ADE80" stroke="#166534" stroke-width="2.4"/>
    <circle cx="52" cy="36" r="5.5" fill="#F87171" stroke="#B91C1C" stroke-width="1.2"/>
    <circle cx="84" cy="34" r="5.5" fill="#FACC15" stroke="#CA8A04" stroke-width="1.2"/>
    <circle cx="40" cy="58" r="5" fill="#FACC15" stroke="#CA8A04" stroke-width="1.2"/>
    <circle cx="70" cy="52" r="5.5" fill="#F87171" stroke="#B91C1C" stroke-width="1.2"/>
    <circle cx="96" cy="56" r="5" fill="#F472B6" stroke="#BE185D" stroke-width="1.2"/>
  </svg>`;
}
