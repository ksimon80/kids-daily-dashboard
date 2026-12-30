// Custom inline SVG illustrations for Pokemon (22), Pokeballs (4), Morning Routine (4), and Reading Tree (4 stages)

// Each detailed illustration gets its own gradient/clip ids so several
// SVGs on one screen never collide.
let __pokemonSvgSeq = 0;
function __pkUid(prefix) { return prefix + (++__pokemonSvgSeq); }

// 🏡 포켓몬 마을 도감 (기존 12종 · 마을에서 보석으로 데려오는 친구들) — 기존 데이터 유지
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

// ==================== 🏭 포켓몬볼 공장: 볼 4종 자체 제작 SVG ====================
function renderPokeballSVG(ballId, size = 64) {
  const s = `width="${size}" height="${size}" viewBox="0 0 100 100"`;
  const uid = __pkUid('ball');
  const palettes = {
    monster: { top: '#FF7B72', top2: '#DC2626', band: '#1F2937', pattern: '' },
    super: {
      top: '#7DB8FF', top2: '#2563EB', band: '#1E3A8A',
      pattern: `<path d="M 18 10 L 33 10 L 21 50 L 8 50 Z" fill="#EF4444" opacity="0.95"/>
        <path d="M 70 10 L 85 10 L 97 50 L 82 50 Z" fill="#EF4444" opacity="0.95"/>
        <path d="M 15 30 L 29 14" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.55"/>`
    },
    hyper: {
      top: '#6B7280', top2: '#111827', band: '#0F172A',
      pattern: `<path d="M 24 8 L 37 8 L 29 50 L 16 50 Z" fill="#FACC15"/>
        <path d="M 63 8 L 76 8 L 84 50 L 71 50 Z" fill="#FACC15"/>
        <circle cx="50" cy="22" r="5.5" fill="none" stroke="#FACC15" stroke-width="3.4"/>`
    },
    master: {
      top: '#C4B5FD', top2: '#6D28D9', band: '#3B0764',
      pattern: `<path d="M 37 40 L 37 22 L 43 31 L 50 22 L 50 40" fill="none" stroke="#FBCFE8" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="16" cy="40" r="6.5" fill="#F9A8D4" stroke="#7E22CE" stroke-width="2"/>
        <circle cx="84" cy="40" r="6.5" fill="#F9A8D4" stroke="#7E22CE" stroke-width="2"/>
        <circle cx="14" cy="50" r="5" fill="#FDE68A" stroke="#A16207" stroke-width="1.6"/>
        <circle cx="86" cy="50" r="5" fill="#FDE68A" stroke="#A16207" stroke-width="1.6"/>`
    }
  };
  const p = palettes[ballId] || palettes.monster;
  return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${uid}-top" x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0" stop-color="${p.top}"/><stop offset="1" stop-color="${p.top2}"/>
      </linearGradient>
      <linearGradient id="${uid}-bot" x1="0.2" y1="0" x2="0.8" y2="1">
        <stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E2E8F0"/>
      </linearGradient>
      <clipPath id="${uid}-ball"><circle cx="50" cy="50" r="41"/></clipPath>
      <clipPath id="${uid}-upper"><path d="M 9 50 L 9 50 A 41 41 0 0 1 91 50 Z"/></clipPath>
    </defs>
    <circle cx="50" cy="50" r="41" fill="url(#${uid}-bot)"/>
    <g clip-path="url(#${uid}-upper)">
      <rect x="9" y="9" width="82" height="41" fill="url(#${uid}-top)"/>
      ${p.pattern}
    </g>
    <g clip-path="url(#${uid}-ball)">
      <rect x="9" y="45.5" width="82" height="9" fill="${p.band}"/>
      <ellipse cx="31" cy="24" rx="13" ry="6.5" transform="rotate(-32 31 24)" fill="#FFFFFF" opacity="0.42"/>
      <path d="M 20 74 Q 50 88 80 74" fill="none" stroke="#94A3B8" stroke-width="2" opacity="0.45"/>
    </g>
    <circle cx="50" cy="50" r="41" fill="none" stroke="#111827" stroke-width="3.2"/>
    <circle cx="50" cy="50" r="14" fill="${p.band}" stroke="#111827" stroke-width="2.4"/>
    <circle cx="50" cy="50" r="10.5" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.6"/>
    <circle cx="50" cy="50" r="5.6" fill="#F1F5F9" stroke="#64748B" stroke-width="1.5"/>
    <circle cx="48.2" cy="48.2" r="1.6" fill="#FFFFFF"/>
  </svg>`;
}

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
    case 'eevee': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-fur" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#E0A76C"/><stop offset="0.55" stop-color="#C6884F"/><stop offset="1" stop-color="#A5683A"/>
          </linearGradient>
          <linearGradient id="${uid}-ruff" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#FFF9EC"/><stop offset="1" stop-color="#F1DBBB"/>
          </linearGradient>
        </defs>
        <!-- bushy tail -->
        <path d="M66 80 Q92 78 90 52 Q88 40 82 50 Q84 68 62 70 Z" fill="url(#${uid}-fur)" stroke="#4A2E1A" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M74 70 Q84 66 85 56" fill="none" stroke="#FFF3DC" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
        <!-- long ears with dark inner -->
        <path d="M24 46 L14 8 L44 30 Z" fill="url(#${uid}-fur)" stroke="#4A2E1A" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M23 22 L35 31 L27 36 Z" fill="#4A2E1A" opacity="0.9"/>
        <path d="M76 46 L86 8 L56 30 Z" fill="url(#${uid}-fur)" stroke="#4A2E1A" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M77 22 L65 31 L73 36 Z" fill="#4A2E1A" opacity="0.9"/>
        <!-- body, paws -->
        <ellipse cx="50" cy="76" rx="23" ry="16" fill="url(#${uid}-fur)" stroke="#4A2E1A" stroke-width="2.4"/>
        <ellipse cx="36" cy="89" rx="7.5" ry="4.8" fill="#E9CFA9" stroke="#4A2E1A" stroke-width="2"/>
        <ellipse cx="64" cy="89" rx="7.5" ry="4.8" fill="#E9CFA9" stroke="#4A2E1A" stroke-width="2"/>
        <!-- fluffy neck ruff -->
        <path d="M29 60 Q34 70 43 65 Q50 74 57 65 Q66 70 71 60 Q60 52 50 56 Q40 52 29 60 Z" fill="url(#${uid}-ruff)" stroke="#4A2E1A" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- head -->
        <ellipse cx="50" cy="46" rx="24" ry="21" fill="url(#${uid}-fur)" stroke="#4A2E1A" stroke-width="2.5"/>
        <path d="M43 27 Q50 17 57 27 Q50 30 43 27 Z" fill="#B5763F" stroke="#4A2E1A" stroke-width="2" stroke-linejoin="round"/>
        <path d="M36 31 Q42 25 48 29" fill="none" stroke="#FFF0D4" stroke-width="2.2" stroke-linecap="round" opacity="0.55"/>
        <!-- eyes -->
        <ellipse cx="39" cy="46" rx="4.8" ry="5.8" fill="#3A2314"/>
        <circle cx="40.6" cy="43.8" r="1.9" fill="#FFFFFF"/>
        <circle cx="37.2" cy="49.2" r="0.95" fill="#FFFFFF" opacity="0.85"/>
        <ellipse cx="61" cy="46" rx="4.8" ry="5.8" fill="#3A2314"/>
        <circle cx="62.6" cy="43.8" r="1.9" fill="#FFFFFF"/>
        <circle cx="59.2" cy="49.2" r="0.95" fill="#FFFFFF" opacity="0.85"/>
        <!-- nose & mouth -->
        <ellipse cx="50" cy="54" rx="2.4" ry="1.7" fill="#2D1B0E"/>
        <path d="M45 58.5 Q47.5 61.5 50 58.8 Q52.5 61.5 55 58.5" fill="none" stroke="#3A2314" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    case 'bulbasaur': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-body" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#8FE3B4"/><stop offset="0.55" stop-color="#55BB8A"/><stop offset="1" stop-color="#3C9E70"/>
          </linearGradient>
          <linearGradient id="${uid}-bulb" x1="0.25" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#C6F26A"/><stop offset="0.6" stop-color="#86D13B"/><stop offset="1" stop-color="#4D9B24"/>
          </linearGradient>
        </defs>
        <!-- big seed bulb on the back -->
        <path d="M50 10 C68 12 78 28 71 46 C60 43 40 43 29 46 C22 28 32 12 50 10 Z" fill="url(#${uid}-bulb)" stroke="#1E4620" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M50 12 Q52 30 50 45 M35 18 Q46 26 50 45 M65 18 Q54 26 50 45" fill="none" stroke="#166534" stroke-width="1.7" opacity="0.65"/>
        <path d="M36 20 Q42 14 50 13" fill="none" stroke="#F0FFD0" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>
        <!-- ears -->
        <path d="M28 42 L20 24 L39 36 Z" fill="#4DAA76" stroke="#14532D" stroke-width="2.3" stroke-linejoin="round"/>
        <path d="M72 42 L80 24 L61 36 Z" fill="#4DAA76" stroke="#14532D" stroke-width="2.3" stroke-linejoin="round"/>
        <!-- body + spots + feet -->
        <ellipse cx="50" cy="67" rx="32" ry="22" fill="url(#${uid}-body)" stroke="#14532D" stroke-width="2.5"/>
        <ellipse cx="24" cy="62" rx="5.2" ry="4.2" fill="#2F855A" opacity="0.55"/>
        <ellipse cx="76" cy="66" rx="5.8" ry="4.6" fill="#2F855A" opacity="0.55"/>
        <ellipse cx="33" cy="91" rx="8" ry="4.8" fill="#5CC48E" stroke="#14532D" stroke-width="2"/>
        <ellipse cx="67" cy="91" rx="8" ry="4.8" fill="#5CC48E" stroke="#14532D" stroke-width="2"/>
        <!-- head -->
        <ellipse cx="50" cy="48" rx="27" ry="22" fill="url(#${uid}-body)" stroke="#14532D" stroke-width="2.5"/>
        <circle cx="50" cy="35" r="3.4" fill="#2F855A" opacity="0.55"/>
        <circle cx="41" cy="33" r="2.2" fill="#2F855A" opacity="0.45"/>
        <circle cx="59" cy="33" r="2.2" fill="#2F855A" opacity="0.45"/>
        <!-- red eyes -->
        <ellipse cx="37" cy="48" rx="5.2" ry="6.2" fill="#DC2626" stroke="#7F1D1D" stroke-width="1"/>
        <circle cx="38.6" cy="45.6" r="2.1" fill="#FFFFFF"/>
        <circle cx="35.2" cy="50.8" r="1" fill="#FFFFFF" opacity="0.85"/>
        <ellipse cx="63" cy="48" rx="5.2" ry="6.2" fill="#DC2626" stroke="#7F1D1D" stroke-width="1"/>
        <circle cx="64.6" cy="45.6" r="2.1" fill="#FFFFFF"/>
        <circle cx="61.2" cy="50.8" r="1" fill="#FFFFFF" opacity="0.85"/>
        <!-- mouth -->
        <path d="M40 60 Q50 67 60 60" fill="none" stroke="#14532D" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
    }
    case 'charmander': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-body" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#FDBA74"/><stop offset="0.55" stop-color="#FB923C"/><stop offset="1" stop-color="#EA7A1E"/>
          </linearGradient>
          <radialGradient id="${uid}-flame" cx="0.5" cy="0.7" r="0.75">
            <stop offset="0" stop-color="#FEF9C3"/><stop offset="0.5" stop-color="#FDE047"/><stop offset="1" stop-color="#F97316"/>
          </radialGradient>
        </defs>
        <!-- flame tail -->
        <path d="M66 80 Q88 76 84 56" fill="none" stroke="#F97316" stroke-width="6" stroke-linecap="round"/>
        <path d="M84 58 Q75 48 82 34 Q87 25 91 37 Q97 50 84 58 Z" fill="url(#${uid}-flame)" stroke="#EA580C" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M84 52 Q80 45 84 39 Q88 46 84 52 Z" fill="#FFF7ED" opacity="0.85"/>
        <!-- body + belly + arms + feet -->
        <ellipse cx="50" cy="68" rx="24" ry="22" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.5"/>
        <ellipse cx="50" cy="73" rx="15" ry="14" fill="#FEF3C7" stroke="#FDBA74" stroke-width="1.5"/>
        <ellipse cx="27" cy="65" rx="6.5" ry="4.2" transform="rotate(-28 27 65)" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.2"/>
        <ellipse cx="73" cy="65" rx="6.5" ry="4.2" transform="rotate(28 73 65)" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.2"/>
        <ellipse cx="37" cy="90" rx="8" ry="5" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.1"/>
        <ellipse cx="63" cy="90" rx="8" ry="5" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.1"/>
        <!-- head -->
        <ellipse cx="50" cy="41" rx="24" ry="21" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.5"/>
        <path d="M34 26 Q42 20 51 21" fill="none" stroke="#FFE8CC" stroke-width="2.4" stroke-linecap="round" opacity="0.6"/>
        <!-- eyes -->
        <ellipse cx="38" cy="39" rx="4.6" ry="5.6" fill="#134E4A"/>
        <circle cx="39.5" cy="37" r="1.9" fill="#FFFFFF"/>
        <circle cx="36.4" cy="41.6" r="0.9" fill="#FFFFFF" opacity="0.85"/>
        <ellipse cx="62" cy="39" rx="4.6" ry="5.6" fill="#134E4A"/>
        <circle cx="63.5" cy="37" r="1.9" fill="#FFFFFF"/>
        <circle cx="60.4" cy="41.6" r="0.9" fill="#FFFFFF" opacity="0.85"/>
        <!-- nostrils & smile -->
        <circle cx="47" cy="47.5" r="0.9" fill="#7C2D12"/>
        <circle cx="53" cy="47.5" r="0.9" fill="#7C2D12"/>
        <path d="M40 51 Q45 56 50 52 Q55 56 60 51" fill="none" stroke="#7C2D12" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    case 'squirtle': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-body" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#93C5FD"/><stop offset="0.55" stop-color="#60A5FA"/><stop offset="1" stop-color="#3B82F6"/>
          </linearGradient>
          <linearGradient id="${uid}-shell" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#D97706"/><stop offset="1" stop-color="#92400E"/>
          </linearGradient>
        </defs>
        <!-- shell behind -->
        <ellipse cx="50" cy="63" rx="34" ry="26" fill="url(#${uid}-shell)" stroke="#451A03" stroke-width="2.5"/>
        <path d="M22 58 Q50 44 78 58 M20 70 Q50 84 80 70 M50 46 V84" fill="none" stroke="#78350F" stroke-width="1.6" opacity="0.55"/>
        <!-- curly tail -->
        <path d="M74 80 Q90 80 88 68 Q86 60 81 66 Q78 72 82 74" fill="none" stroke="#60A5FA" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M74 80 Q90 80 88 68 Q86 60 81 66" fill="none" stroke="#1E3A8A" stroke-width="1.4" stroke-linecap="round" opacity="0.5"/>
        <!-- body + belly -->
        <ellipse cx="50" cy="69" rx="20" ry="20" fill="url(#${uid}-body)" stroke="#1E3A8A" stroke-width="2.4"/>
        <ellipse cx="50" cy="71" rx="14" ry="16" fill="#FEF3C7" stroke="#FBBF24" stroke-width="1.5"/>
        <path d="M39 64 H61 M38.5 72 H61.5 M42 80 H58" fill="none" stroke="#FBBF24" stroke-width="1.3" stroke-linecap="round"/>
        <!-- arms & feet -->
        <ellipse cx="26" cy="64" rx="7" ry="4.5" transform="rotate(-30 26 64)" fill="url(#${uid}-body)" stroke="#1E3A8A" stroke-width="2.2"/>
        <ellipse cx="74" cy="64" rx="7" ry="4.5" transform="rotate(30 74 64)" fill="url(#${uid}-body)" stroke="#1E3A8A" stroke-width="2.2"/>
        <ellipse cx="36" cy="90" rx="8.5" ry="5.2" fill="url(#${uid}-body)" stroke="#1E3A8A" stroke-width="2.2"/>
        <ellipse cx="64" cy="90" rx="8.5" ry="5.2" fill="url(#${uid}-body)" stroke="#1E3A8A" stroke-width="2.2"/>
        <!-- head -->
        <ellipse cx="50" cy="41" rx="24" ry="21" fill="url(#${uid}-body)" stroke="#1E3A8A" stroke-width="2.5"/>
        <path d="M33 27 Q41 21 50 22" fill="none" stroke="#DBEAFE" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>
        <!-- eyes -->
        <ellipse cx="38" cy="40" rx="5.2" ry="6.4" fill="#7F1D1D"/>
        <circle cx="39.6" cy="37.6" r="2.2" fill="#FFFFFF"/>
        <circle cx="36" cy="42.8" r="1" fill="#FFFFFF" opacity="0.85"/>
        <ellipse cx="62" cy="40" rx="5.2" ry="6.4" fill="#7F1D1D"/>
        <circle cx="63.6" cy="37.6" r="2.2" fill="#FFFFFF"/>
        <circle cx="60" cy="42.8" r="1" fill="#FFFFFF" opacity="0.85"/>
        <!-- smile -->
        <path d="M41 51 Q45 55.5 50 52 Q55 55.5 59 51" fill="none" stroke="#1E3A8A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    case 'jigglypuff': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="${uid}-pink" cx="0.36" cy="0.3" r="0.85">
            <stop offset="0" stop-color="#FFE4F1"/><stop offset="0.55" stop-color="#FBCFE8"/><stop offset="1" stop-color="#F5A8D0"/>
          </radialGradient>
        </defs>
        <!-- ears -->
        <polygon points="24,35 15,12 40,26" fill="#F9A8D4" stroke="#831843" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="25,31 21,19 34,27" fill="#F472B6" opacity="0.6"/>
        <polygon points="76,35 85,12 60,26" fill="#F9A8D4" stroke="#831843" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="75,31 79,19 66,27" fill="#F472B6" opacity="0.6"/>
        <!-- arms & feet -->
        <ellipse cx="18" cy="62" rx="5.2" ry="7.4" fill="#FBCFE8" stroke="#831843" stroke-width="2"/>
        <ellipse cx="82" cy="62" rx="5.2" ry="7.4" fill="#FBCFE8" stroke="#831843" stroke-width="2"/>
        <ellipse cx="36" cy="87" rx="8.5" ry="5.2" fill="#F9A8D4" stroke="#831843" stroke-width="2"/>
        <ellipse cx="64" cy="87" rx="8.5" ry="5.2" fill="#F9A8D4" stroke="#831843" stroke-width="2"/>
        <!-- round body -->
        <circle cx="50" cy="54" r="31" fill="url(#${uid}-pink)" stroke="#831843" stroke-width="2.5"/>
        <ellipse cx="36" cy="34" rx="10" ry="6.5" transform="rotate(-25 36 34)" fill="#FFFFFF" opacity="0.5"/>
        <!-- curl tuft -->
        <path d="M50 23 Q63 19 60 32 Q56 39 50 33 Q45 28 52 28" fill="#F9A8D4" stroke="#831843" stroke-width="2.1" stroke-linejoin="round"/>
        <!-- big teal eyes -->
        <circle cx="37" cy="54" r="8.6" fill="#FFFFFF" stroke="#831843" stroke-width="1.5"/>
        <circle cx="37" cy="54" r="5.4" fill="#10B981"/>
        <circle cx="37" cy="54" r="2.7" fill="#0F172A"/>
        <circle cx="39.2" cy="51.2" r="1.9" fill="#FFFFFF"/>
        <circle cx="63" cy="54" r="8.6" fill="#FFFFFF" stroke="#831843" stroke-width="1.5"/>
        <circle cx="63" cy="54" r="5.4" fill="#10B981"/>
        <circle cx="63" cy="54" r="2.7" fill="#0F172A"/>
        <circle cx="65.2" cy="51.2" r="1.9" fill="#FFFFFF"/>
        <!-- blush & smile -->
        <ellipse cx="23" cy="63" rx="4.5" ry="2.8" fill="#F472B6" opacity="0.5"/>
        <ellipse cx="77" cy="63" rx="4.5" ry="2.8" fill="#F472B6" opacity="0.5"/>
        <path d="M44.5 64 Q50 69.5 55.5 64" fill="none" stroke="#831843" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    }
    case 'sprigatito': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-body" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#D9F99D"/><stop offset="0.55" stop-color="#BBF7D0"/><stop offset="1" stop-color="#86EFAC"/>
          </linearGradient>
        </defs>
        <!-- ears -->
        <polygon points="26,38 17,11 42,27" fill="#86EFAC" stroke="#14532D" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="27,34 22,18 37,27" fill="#4ADE80" opacity="0.7"/>
        <polygon points="74,38 83,11 58,27" fill="#86EFAC" stroke="#14532D" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="73,34 78,18 63,27" fill="#4ADE80" opacity="0.7"/>
        <!-- body + chest + feet -->
        <ellipse cx="50" cy="74" rx="17" ry="14" fill="url(#${uid}-body)" stroke="#14532D" stroke-width="2.4"/>
        <ellipse cx="50" cy="70" rx="9" ry="8" fill="#F0FDF4"/>
        <ellipse cx="40" cy="88" rx="7" ry="4.4" fill="#BBF7D0" stroke="#14532D" stroke-width="2"/>
        <ellipse cx="60" cy="88" rx="7" ry="4.4" fill="#BBF7D0" stroke="#14532D" stroke-width="2"/>
        <!-- head -->
        <ellipse cx="50" cy="46" rx="26" ry="22" fill="url(#${uid}-body)" stroke="#14532D" stroke-width="2.5"/>
        <!-- green leaf mask -->
        <path d="M50 28 Q34 36 32 51 Q42 46 50 49 Q58 46 68 51 Q66 36 50 28 Z" fill="#22C55E" stroke="#14532D" stroke-width="1.6" stroke-linejoin="round"/>
        <path d="M50 32 L46 43 L50 40 L54 43 Z" fill="#86EFAC"/>
        <!-- pink eyes -->
        <circle cx="37" cy="48" r="5.8" fill="#FFFFFF" stroke="#14532D" stroke-width="1"/>
        <ellipse cx="37" cy="48" rx="3.5" ry="4.6" fill="#EC4899"/>
        <circle cx="38.3" cy="45.8" r="1.4" fill="#FFFFFF"/>
        <circle cx="63" cy="48" r="5.8" fill="#FFFFFF" stroke="#14532D" stroke-width="1"/>
        <ellipse cx="63" cy="48" rx="3.5" ry="4.6" fill="#EC4899"/>
        <circle cx="64.3" cy="45.8" r="1.4" fill="#FFFFFF"/>
        <!-- nose & 'ω' mouth -->
        <polygon points="48,54 52,54 50,56.6" fill="#EC4899"/>
        <path d="M44 58.5 Q47 61.5 50 58.8 Q53 61.5 56 58.5" fill="none" stroke="#14532D" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    case 'snorlax': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-body" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#33567F"/><stop offset="0.55" stop-color="#1E3A5F"/><stop offset="1" stop-color="#142B47"/>
          </linearGradient>
          <linearGradient id="${uid}-cream" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#FFF9E8"/><stop offset="1" stop-color="#FCE9BE"/>
          </linearGradient>
        </defs>
        <!-- ears -->
        <polygon points="24,30 18,9 40,21" fill="#1E3A5F" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="76,30 82,9 60,21" fill="#1E3A5F" stroke="#0F172A" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- big body -->
        <ellipse cx="50" cy="64" rx="36" ry="31" fill="url(#${uid}-body)" stroke="#0F172A" stroke-width="2.5"/>
        <ellipse cx="50" cy="68" rx="25" ry="24" fill="url(#${uid}-cream)" stroke="#D97706" stroke-width="1.1"/>
        <!-- arms & feet -->
        <ellipse cx="16" cy="60" rx="8.5" ry="12" transform="rotate(22 16 60)" fill="url(#${uid}-body)" stroke="#0F172A" stroke-width="2.2"/>
        <ellipse cx="84" cy="60" rx="8.5" ry="12" transform="rotate(-22 84 60)" fill="url(#${uid}-body)" stroke="#0F172A" stroke-width="2.2"/>
        <ellipse cx="30" cy="90" rx="10" ry="6.4" fill="url(#${uid}-cream)" stroke="#0F172A" stroke-width="2.2"/>
        <ellipse cx="70" cy="90" rx="10" ry="6.4" fill="url(#${uid}-cream)" stroke="#0F172A" stroke-width="2.2"/>
        <path d="M25 92 L25 95.5 M30 92 L30 96 M35 92 L35 95.5 M65 92 L65 95.5 M70 92 L70 96 M75 92 L75 95.5" fill="none" stroke="#0F172A" stroke-width="1.3" stroke-linecap="round" opacity="0.7"/>
        <!-- head + sleepy face -->
        <ellipse cx="50" cy="35" rx="26" ry="20" fill="url(#${uid}-body)" stroke="#0F172A" stroke-width="2.4"/>
        <ellipse cx="50" cy="42" rx="17" ry="12" fill="url(#${uid}-cream)"/>
        <path d="M32 39 Q37 35 42 39" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M58 39 Q63 35 68 39" fill="none" stroke="#0F172A" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M44 49 Q50 52.5 56 49" fill="none" stroke="#0F172A" stroke-width="2.2" stroke-linecap="round"/>
        <polygon points="44,49.6 45.6,54 48,50.6" fill="#FFFFFF" stroke="#0F172A" stroke-width="1"/>
        <polygon points="56,49.6 54.4,54 52,50.6" fill="#FFFFFF" stroke="#0F172A" stroke-width="1"/>
        <path d="M26 30 Q34 23 44 24" fill="none" stroke="#6B8CB5" stroke-width="2.4" stroke-linecap="round" opacity="0.55"/>
      </svg>`;
    }
    case 'sylveon': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-white" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#FFFFFF"/><stop offset="0.6" stop-color="#FFF1F5"/><stop offset="1" stop-color="#FAD5E7"/>
          </linearGradient>
        </defs>
        <!-- ribbons/feelers -->
        <path d="M22 72 Q8 62 16 46 Q21 39 24 48 Q20 58 30 64" fill="#F9A8D4" stroke="#9D174D" stroke-width="1.9" stroke-linejoin="round"/>
        <path d="M24 46 Q10 56 16 70" fill="none" stroke="#F472B6" stroke-width="4" stroke-linecap="round"/>
        <path d="M24 46 Q36 54 30 64" fill="none" stroke="#60A5FA" stroke-width="4" stroke-linecap="round"/>
        <path d="M70 82 Q88 78 84 62" fill="none" stroke="#F472B6" stroke-width="4.4" stroke-linecap="round"/>
        <!-- ears -->
        <path d="M29 35 L14 8 L43 27 Z" fill="#F9A8D4" stroke="#9D174D" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M29 31 L20 14 L37 26 Z" fill="#60A5FA" opacity="0.6"/>
        <path d="M71 35 L86 8 L57 27 Z" fill="#F9A8D4" stroke="#9D174D" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M71 31 L80 14 L63 26 Z" fill="#60A5FA" opacity="0.6"/>
        <!-- bow on left ear base -->
        <circle cx="26" cy="38" r="7.5" fill="#F472B6" stroke="#9D174D" stroke-width="1.8"/>
        <circle cx="26" cy="38" r="3" fill="#FCE7F3"/>
        <circle cx="33" cy="43" r="3" fill="#60A5FA" stroke="#1D4ED8" stroke-width="1.2"/>
        <!-- body + feet -->
        <ellipse cx="50" cy="71" rx="19" ry="17" fill="url(#${uid}-white)" stroke="#9D174D" stroke-width="2.4"/>
        <ellipse cx="37" cy="88" rx="7.5" ry="5" fill="#FBCFE8" stroke="#9D174D" stroke-width="2"/>
        <ellipse cx="63" cy="88" rx="7.5" ry="5" fill="#FBCFE8" stroke="#9D174D" stroke-width="2"/>
        <!-- head -->
        <ellipse cx="50" cy="42" rx="24" ry="21" fill="url(#${uid}-white)" stroke="#9D174D" stroke-width="2.4"/>
        <path d="M27 36 Q38 25 50 30 Q44 36 40 41 Z" fill="#FBCFE8"/>
        <path d="M73 36 Q62 25 50 30 Q56 36 60 41 Z" fill="#FBCFE8"/>
        <!-- blue eyes -->
        <ellipse cx="38" cy="44" rx="4.9" ry="5.9" fill="#3B82F6"/>
        <circle cx="39.6" cy="41.6" r="2" fill="#FFFFFF"/>
        <circle cx="36.2" cy="46.8" r="0.95" fill="#FFFFFF" opacity="0.85"/>
        <ellipse cx="62" cy="44" rx="4.9" ry="5.9" fill="#3B82F6"/>
        <circle cx="63.6" cy="41.6" r="2" fill="#FFFFFF"/>
        <circle cx="60.2" cy="46.8" r="0.95" fill="#FFFFFF" opacity="0.85"/>
        <!-- nose & smile -->
        <ellipse cx="50" cy="51.6" rx="2" ry="1.4" fill="#9D174D"/>
        <path d="M45 55.5 Q47.5 58.5 50 56 Q52.5 58.5 55 55.5" fill="none" stroke="#9D174D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    case 'lucario': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-blue" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#60A5FA"/><stop offset="0.55" stop-color="#3B82F6"/><stop offset="1" stop-color="#1D4ED8"/>
          </linearGradient>
          <linearGradient id="${uid}-cream" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#FFF9E8"/><stop offset="1" stop-color="#FDE9B8"/>
          </linearGradient>
        </defs>
        <!-- long ears -->
        <path d="M32 27 L21 4 L43 20 Z" fill="url(#${uid}-blue)" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M68 27 L79 4 L57 20 Z" fill="url(#${uid}-blue)" stroke="#1E293B" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- body + cream torso -->
        <ellipse cx="50" cy="69" rx="22" ry="20" fill="url(#${uid}-blue)" stroke="#1E293B" stroke-width="2.5"/>
        <ellipse cx="50" cy="72" rx="13" ry="14" fill="url(#${uid}-cream)" stroke="#D97706" stroke-width="1.4"/>
        <!-- arms + spikes -->
        <ellipse cx="26" cy="67" rx="7.5" ry="5" transform="rotate(-32 26 67)" fill="url(#${uid}-blue)" stroke="#1E293B" stroke-width="2.2"/>
        <polygon points="19,64 14,62 20,60" fill="#E2E8F0" stroke="#334155" stroke-width="1.2"/>
        <ellipse cx="74" cy="67" rx="7.5" ry="5" transform="rotate(32 74 67)" fill="url(#${uid}-blue)" stroke="#1E293B" stroke-width="2.2"/>
        <polygon points="81,64 86,62 80,60" fill="#E2E8F0" stroke="#334155" stroke-width="1.2"/>
        <!-- feet -->
        <ellipse cx="37" cy="89" rx="8" ry="5" fill="#1E293B"/>
        <ellipse cx="63" cy="89" rx="8" ry="5" fill="#1E293B"/>
        <!-- head -->
        <ellipse cx="50" cy="41" rx="23" ry="21" fill="url(#${uid}-blue)" stroke="#1E293B" stroke-width="2.5"/>
        <!-- dark mask across eyes + snout -->
        <path d="M25 41 Q50 27 75 41 L71 47 Q50 37 29 47 Z" fill="#1E293B"/>
        <ellipse cx="50" cy="52" rx="9.5" ry="6.5" fill="#1E293B"/>
        <path d="M42 46 Q50 42 58 46" fill="none" stroke="#3B82F6" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
        <!-- red eyes -->
        <ellipse cx="38" cy="41" rx="4.2" ry="3.3" fill="#EF4444"/>
        <circle cx="39.3" cy="40" r="1.3" fill="#FFFFFF"/>
        <ellipse cx="38" cy="41" rx="1.6" ry="2.4" fill="#7F1D1D"/>
        <ellipse cx="62" cy="41" rx="4.2" ry="3.3" fill="#EF4444"/>
        <circle cx="63.3" cy="40" r="1.3" fill="#FFFFFF"/>
        <ellipse cx="62" cy="41" rx="1.6" ry="2.4" fill="#7F1D1D"/>
        <!-- nose & mouth -->
        <ellipse cx="50" cy="50" rx="2.8" ry="1.9" fill="#0F172A"/>
        <path d="M42 56 Q46 59 50 56 Q54 59 58 56" fill="none" stroke="#0F172A" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    }
    case 'charizard': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-body" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#FDBA74"/><stop offset="0.55" stop-color="#F97316"/><stop offset="1" stop-color="#D95F0E"/>
          </linearGradient>
          <linearGradient id="${uid}-wing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#2DD4BF"/><stop offset="1" stop-color="#0F766E"/>
          </linearGradient>
        </defs>
        <!-- flame tail -->
        <path d="M68 82 Q90 78 86 60" fill="none" stroke="#F97316" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M86 62 Q76 52 83 38 Q88 28 92 40 Q98 54 86 62 Z" fill="#FDE047" stroke="#EA580C" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M86 56 Q82 49 86 42 Q90 50 86 56 Z" fill="#FFF7ED" opacity="0.85"/>
        <!-- wings (teal membrane) -->
        <path d="M30 50 Q10 24 5 9 Q14 18 20 12 Q25 23 36 19 Q33 36 34 46 Z" fill="url(#${uid}-wing)" stroke="#7C2D12" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M70 50 Q90 24 95 9 Q86 18 80 12 Q75 23 64 19 Q67 36 66 46 Z" fill="url(#${uid}-wing)" stroke="#7C2D12" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- body + belly -->
        <ellipse cx="50" cy="68" rx="22" ry="21" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.5"/>
        <ellipse cx="50" cy="72" rx="13.5" ry="14.5" fill="#FEF3C7" stroke="#FDBA74" stroke-width="1.4"/>
        <!-- arms & feet -->
        <ellipse cx="27" cy="64" rx="6.5" ry="4.2" transform="rotate(-30 27 64)" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.2"/>
        <ellipse cx="73" cy="64" rx="6.5" ry="4.2" transform="rotate(30 73 64)" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.2"/>
        <ellipse cx="37" cy="90" rx="8" ry="5" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.1"/>
        <ellipse cx="63" cy="90" rx="8" ry="5" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.1"/>
        <!-- head + horns -->
        <polygon points="36,27 31,7 45,21" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon points="64,27 69,7 55,21" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.2" stroke-linejoin="round"/>
        <ellipse cx="50" cy="40" rx="21" ry="19" fill="url(#${uid}-body)" stroke="#7C2D12" stroke-width="2.5"/>
        <!-- eyes -->
        <ellipse cx="40" cy="38" rx="4.4" ry="3.7" fill="#FFFFFF" stroke="#7C2D12" stroke-width="1"/>
        <circle cx="41.2" cy="38" r="1.9" fill="#0F172A"/>
        <ellipse cx="60" cy="38" rx="4.4" ry="3.7" fill="#FFFFFF" stroke="#7C2D12" stroke-width="1"/>
        <circle cx="58.8" cy="38" r="1.9" fill="#0F172A"/>
        <path d="M34 32 L44 35 M66 32 L56 35" fill="none" stroke="#7C2D12" stroke-width="2" stroke-linecap="round"/>
        <!-- mouth + fangs -->
        <path d="M40 49 Q50 56 60 49" fill="none" stroke="#7C2D12" stroke-width="2.3" stroke-linecap="round"/>
        <polygon points="43,51 44.6,55.5 47,52.4" fill="#FFFFFF" stroke="#7C2D12" stroke-width="0.9"/>
        <polygon points="57,51 55.4,55.5 53,52.4" fill="#FFFFFF" stroke="#7C2D12" stroke-width="0.9"/>
      </svg>`;
    }
    case 'mew': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-pink" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#FFE4F1"/><stop offset="0.55" stop-color="#FBCFE8"/><stop offset="1" stop-color="#F29BC8"/>
          </linearGradient>
        </defs>
        <!-- long tail -->
        <path d="M72 76 Q94 70 88 46 Q86 36 80 44 Q84 60 66 68" fill="none" stroke="#9D174D" stroke-width="7" stroke-linecap="round"/>
        <path d="M72 76 Q94 70 88 46 Q86 36 80 44 Q84 60 66 68" fill="none" stroke="#F472B6" stroke-width="4.4" stroke-linecap="round"/>
        <!-- big hind feet -->
        <ellipse cx="35" cy="86" rx="10" ry="6.4" fill="#F9A8D4" stroke="#9D174D" stroke-width="2.2"/>
        <ellipse cx="65" cy="86" rx="10" ry="6.4" fill="#F9A8D4" stroke="#9D174D" stroke-width="2.2"/>
        <!-- little arms -->
        <ellipse cx="29" cy="61" rx="4.8" ry="6.4" transform="rotate(-24 29 61)" fill="url(#${uid}-pink)" stroke="#9D174D" stroke-width="2.1"/>
        <ellipse cx="71" cy="61" rx="4.8" ry="6.4" transform="rotate(24 71 61)" fill="url(#${uid}-pink)" stroke="#9D174D" stroke-width="2.1"/>
        <!-- body -->
        <ellipse cx="50" cy="63" rx="20" ry="22" fill="url(#${uid}-pink)" stroke="#9D174D" stroke-width="2.4"/>
        <ellipse cx="50" cy="68" rx="9" ry="12" fill="#FFF1F7" opacity="0.6"/>
        <!-- big ears -->
        <polygon points="31,29 22,5 44,20" fill="url(#${uid}-pink)" stroke="#9D174D" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="69,29 78,5 56,20" fill="url(#${uid}-pink)" stroke="#9D174D" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- head -->
        <ellipse cx="50" cy="38" rx="23" ry="20" fill="url(#${uid}-pink)" stroke="#9D174D" stroke-width="2.4"/>
        <path d="M34 24 Q42 19 50 20" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>
        <!-- blue eyes -->
        <ellipse cx="39" cy="40" rx="4.6" ry="5.8" fill="#3B82F6"/>
        <circle cx="40.4" cy="37.8" r="1.9" fill="#FFFFFF"/>
        <circle cx="37.2" cy="42.6" r="0.9" fill="#FFFFFF" opacity="0.85"/>
        <ellipse cx="61" cy="40" rx="4.6" ry="5.8" fill="#3B82F6"/>
        <circle cx="62.4" cy="37.8" r="1.9" fill="#FFFFFF"/>
        <circle cx="59.2" cy="42.6" r="0.9" fill="#FFFFFF" opacity="0.85"/>
        <circle cx="50" cy="44.5" r="1.3" fill="#9D174D"/>
        <path d="M45.5 47.5 Q47.5 50.4 50 48 Q52.5 50.4 54.5 47.5" fill="none" stroke="#9D174D" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    case 'umbreon': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-dark" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#3B4A63"/><stop offset="0.55" stop-color="#1E293B"/><stop offset="1" stop-color="#0B1220"/>
          </linearGradient>
        </defs>
        <!-- tail with yellow ring -->
        <path d="M68 80 Q92 78 88 54 Q86 45 82 56 Q84 68 64 70 Z" fill="url(#${uid}-dark)" stroke="#0B1220" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M86 60 Q90 64 88 54" fill="none" stroke="#FACC15" stroke-width="3" stroke-linecap="round"/>
        <!-- long ears with yellow ring -->
        <path d="M27 41 L13 8 L43 26 Z" fill="url(#${uid}-dark)" stroke="#0B1220" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M20 18 L31 27" fill="none" stroke="#FACC15" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M73 41 L87 8 L57 26 Z" fill="url(#${uid}-dark)" stroke="#0B1220" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M80 18 L69 27" fill="none" stroke="#FACC15" stroke-width="2.6" stroke-linecap="round"/>
        <!-- body + chest + feet -->
        <ellipse cx="50" cy="70" rx="21" ry="19" fill="url(#${uid}-dark)" stroke="#0B1220" stroke-width="2.4"/>
        <ellipse cx="50" cy="68" rx="9" ry="8" fill="#475569" opacity="0.65"/>
        <ellipse cx="37" cy="88" rx="7.5" ry="5" fill="url(#${uid}-dark)" stroke="#0B1220" stroke-width="2"/>
        <path d="M32 86 Q37 83 42 86" fill="none" stroke="#FACC15" stroke-width="1.9" stroke-linecap="round"/>
        <ellipse cx="63" cy="88" rx="7.5" ry="5" fill="url(#${uid}-dark)" stroke="#0B1220" stroke-width="2"/>
        <path d="M58 86 Q63 83 68 86" fill="none" stroke="#FACC15" stroke-width="1.9" stroke-linecap="round"/>
        <!-- head with forehead ring -->
        <ellipse cx="50" cy="42" rx="23" ry="20" fill="url(#${uid}-dark)" stroke="#0B1220" stroke-width="2.4"/>
        <circle cx="50" cy="32" r="5.2" fill="none" stroke="#FACC15" stroke-width="2.8"/>
        <path d="M34 26 Q40 22 46 24" fill="none" stroke="#64748B" stroke-width="2.2" stroke-linecap="round" opacity="0.6"/>
        <!-- red eyes -->
        <ellipse cx="39" cy="45" rx="4.6" ry="4.2" fill="#EF4444"/>
        <ellipse cx="39" cy="45" rx="1.9" ry="3" fill="#7F1D1D"/>
        <circle cx="40.6" cy="43.2" r="1.4" fill="#FFFFFF"/>
        <ellipse cx="61" cy="45" rx="4.6" ry="4.2" fill="#EF4444"/>
        <ellipse cx="61" cy="45" rx="1.9" ry="3" fill="#7F1D1D"/>
        <circle cx="62.6" cy="43.2" r="1.4" fill="#FFFFFF"/>
        <ellipse cx="50" cy="51" rx="1.8" ry="1.3" fill="#94A3B8"/>
        <path d="M45 55 Q47.5 58 50 55.4 Q52.5 58 55 55" fill="none" stroke="#94A3B8" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    case 'espeon': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-fur" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#E3CCFF"/><stop offset="0.55" stop-color="#C4A2FA"/><stop offset="1" stop-color="#9B7AE8"/>
          </linearGradient>
        </defs>
        <!-- forked tail -->
        <path d="M68 78 Q90 74 86 58" fill="none" stroke="#8B5CF6" stroke-width="6" stroke-linecap="round"/>
        <path d="M86 58 Q93 50 89 41 M86 58 Q95 55 97 48" fill="none" stroke="#8B5CF6" stroke-width="3.6" stroke-linecap="round"/>
        <!-- big ears -->
        <path d="M31 35 L11 4 L45 24 Z" fill="url(#${uid}-fur)" stroke="#6D28D9" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M31 31 L20 12 L39 24 Z" fill="#8B5CF6" opacity="0.45"/>
        <path d="M69 35 L89 4 L55 24 Z" fill="url(#${uid}-fur)" stroke="#6D28D9" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M69 31 L80 12 L61 24 Z" fill="#8B5CF6" opacity="0.45"/>
        <!-- body + fluffy collar + feet -->
        <ellipse cx="50" cy="70" rx="19" ry="18" fill="url(#${uid}-fur)" stroke="#6D28D9" stroke-width="2.4"/>
        <path d="M33 59 Q50 67 67 59 L62 66 Q50 72 38 66 Z" fill="#F5F3FF" stroke="#6D28D9" stroke-width="1.7" stroke-linejoin="round"/>
        <ellipse cx="38" cy="87" rx="7" ry="4.8" fill="url(#${uid}-fur)" stroke="#6D28D9" stroke-width="2.1"/>
        <ellipse cx="62" cy="87" rx="7" ry="4.8" fill="url(#${uid}-fur)" stroke="#6D28D9" stroke-width="2.1"/>
        <!-- head + red gem -->
        <ellipse cx="50" cy="42" rx="22" ry="20" fill="url(#${uid}-fur)" stroke="#6D28D9" stroke-width="2.4"/>
        <circle cx="50" cy="34" r="3.6" fill="#EF4444" stroke="#7F1D1D" stroke-width="1"/>
        <circle cx="48.9" cy="32.8" r="1.1" fill="#FFFFFF" opacity="0.85"/>
        <path d="M34 28 Q40 24 46 26" fill="none" stroke="#F5F3FF" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
        <!-- violet eyes -->
        <ellipse cx="38" cy="45" rx="4.5" ry="5.4" fill="#7C3AED"/>
        <circle cx="39.4" cy="42.8" r="1.8" fill="#FFFFFF"/>
        <circle cx="36.6" cy="47.4" r="0.9" fill="#FFFFFF" opacity="0.85"/>
        <ellipse cx="62" cy="45" rx="4.5" ry="5.4" fill="#7C3AED"/>
        <circle cx="63.4" cy="42.8" r="1.8" fill="#FFFFFF"/>
        <circle cx="60.6" cy="47.4" r="0.9" fill="#FFFFFF" opacity="0.85"/>
        <ellipse cx="50" cy="52" rx="2" ry="1.4" fill="#6D28D9"/>
        <path d="M45 56 Q47.5 59 50 56.4 Q52.5 59 55 56" fill="none" stroke="#6D28D9" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    case 'blastoise': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-blue" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#7FB5FD"/><stop offset="0.55" stop-color="#3B82F6"/><stop offset="1" stop-color="#1D4ED8"/>
          </linearGradient>
          <linearGradient id="${uid}-shell" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#C2711A"/><stop offset="1" stop-color="#7C3A0B"/>
          </linearGradient>
        </defs>
        <!-- water cannons on shoulders -->
        <rect x="13" y="22" width="10" height="24" rx="4.5" fill="#E2E8F0" stroke="#334155" stroke-width="2" transform="rotate(-18 18 34)"/>
        <ellipse cx="15.5" cy="23.5" rx="4.6" ry="2.1" fill="#0F172A" transform="rotate(-18 15.5 23.5)"/>
        <rect x="77" y="22" width="10" height="24" rx="4.5" fill="#E2E8F0" stroke="#334155" stroke-width="2" transform="rotate(18 82 34)"/>
        <ellipse cx="84.5" cy="23.5" rx="4.6" ry="2.1" fill="#0F172A" transform="rotate(18 84.5 23.5)"/>
        <!-- big shell -->
        <ellipse cx="50" cy="67" rx="34" ry="25" fill="url(#${uid}-shell)" stroke="#451A03" stroke-width="2.5"/>
        <path d="M21 62 Q50 48 79 62 M19 73 Q50 86 81 73 M50 48 V86" fill="none" stroke="#78350F" stroke-width="1.6" opacity="0.55"/>
        <!-- body + belly -->
        <ellipse cx="50" cy="71" rx="19" ry="19" fill="url(#${uid}-blue)" stroke="#1E3A8A" stroke-width="2.4"/>
        <ellipse cx="50" cy="73" rx="14" ry="15" fill="#FEF3C7" stroke="#FBBF24" stroke-width="1.5"/>
        <path d="M40 67 H60 M39 74 H61 M42 81 H58" fill="none" stroke="#FBBF24" stroke-width="1.3" stroke-linecap="round"/>
        <!-- arms with claws & feet -->
        <ellipse cx="22" cy="64" rx="7.5" ry="5" transform="rotate(-30 22 64)" fill="url(#${uid}-blue)" stroke="#1E3A8A" stroke-width="2.2"/>
        <polygon points="15,62 11,60 15,58" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="1"/>
        <ellipse cx="78" cy="64" rx="7.5" ry="5" transform="rotate(30 78 64)" fill="url(#${uid}-blue)" stroke="#1E3A8A" stroke-width="2.2"/>
        <polygon points="85,62 89,60 85,58" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="1"/>
        <ellipse cx="34" cy="90" rx="9.5" ry="5.6" fill="url(#${uid}-blue)" stroke="#1E3A8A" stroke-width="2.2"/>
        <ellipse cx="66" cy="90" rx="9.5" ry="5.6" fill="url(#${uid}-blue)" stroke="#1E3A8A" stroke-width="2.2"/>
        <!-- head -->
        <ellipse cx="50" cy="41" rx="24" ry="21" fill="url(#${uid}-blue)" stroke="#1E3A8A" stroke-width="2.5"/>
        <circle cx="27" cy="33" r="4.2" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2"/>
        <circle cx="73" cy="33" r="4.2" fill="#3B82F6" stroke="#1E3A8A" stroke-width="2"/>
        <!-- stern brow + eyes -->
        <path d="M32 34 L45 37 M68 34 L55 37" fill="none" stroke="#1E3A8A" stroke-width="2.4" stroke-linecap="round"/>
        <ellipse cx="39" cy="40" rx="4.4" ry="5" fill="#7F1D1D"/>
        <circle cx="40.4" cy="38" r="1.8" fill="#FFFFFF"/>
        <ellipse cx="61" cy="40" rx="4.4" ry="5" fill="#7F1D1D"/>
        <circle cx="62.4" cy="38" r="1.8" fill="#FFFFFF"/>
        <!-- snout -->
        <ellipse cx="50" cy="50" rx="11" ry="7" fill="#93C5FD" stroke="#1E3A8A" stroke-width="1.6"/>
        <path d="M42 51 Q46 54.5 50 51.5 Q54 54.5 58 51" fill="none" stroke="#1E3A8A" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    }
    case 'venusaur': {
      const uid = __pkUid('p');
      let petals = '';
      for (let i = 0; i < 8; i++) {
        petals += `<ellipse cx="50" cy="13" rx="7.5" ry="12" fill="${i % 2 ? '#F9A8D4' : '#F472B6'}" stroke="#9D174D" stroke-width="1.7" transform="rotate(${i * 45} 50 26)"/>`;
      }
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-body" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#6EE7C6"/><stop offset="0.55" stop-color="#34D399"/><stop offset="1" stop-color="#0E9F6E"/>
          </linearGradient>
          <linearGradient id="${uid}-leaf" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#86EFAC"/><stop offset="1" stop-color="#16A34A"/>
          </linearGradient>
        </defs>
        <!-- leaves under the flower -->
        <path d="M30 36 Q10 30 14 44 Q24 50 34 44 Z" fill="url(#${uid}-leaf)" stroke="#14532D" stroke-width="1.8" stroke-linejoin="round"/>
        <path d="M70 36 Q90 30 86 44 Q76 50 66 44 Z" fill="url(#${uid}-leaf)" stroke="#14532D" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- giant flower on the back -->
        ${petals}
        <circle cx="50" cy="26" r="8.5" fill="#FDE047" stroke="#CA8A04" stroke-width="1.8"/>
        <circle cx="47.5" cy="24" r="1.5" fill="#CA8A04" opacity="0.7"/>
        <circle cx="52.5" cy="25" r="1.5" fill="#CA8A04" opacity="0.7"/>
        <circle cx="50" cy="29" r="1.5" fill="#CA8A04" opacity="0.7"/>
        <!-- ears -->
        <path d="M27 51 L19 37 L39 45 Z" fill="#34D399" stroke="#14532D" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M73 51 L81 37 L61 45 Z" fill="#34D399" stroke="#14532D" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- wide body + spots + feet -->
        <ellipse cx="50" cy="73" rx="35" ry="23" fill="url(#${uid}-body)" stroke="#14532D" stroke-width="2.5"/>
        <ellipse cx="22" cy="70" rx="5.6" ry="4.2" fill="#065F46" opacity="0.5"/>
        <ellipse cx="78" cy="72" rx="6" ry="4.6" fill="#065F46" opacity="0.5"/>
        <ellipse cx="30" cy="91" rx="10" ry="5.6" fill="#34D399" stroke="#14532D" stroke-width="2.2"/>
        <ellipse cx="70" cy="91" rx="10" ry="5.6" fill="#34D399" stroke="#14532D" stroke-width="2.2"/>
        <!-- head -->
        <ellipse cx="50" cy="57" rx="26" ry="19" fill="url(#${uid}-body)" stroke="#14532D" stroke-width="2.5"/>
        <path d="M34 46 Q42 42 50 43" fill="none" stroke="#D1FAE5" stroke-width="2.3" stroke-linecap="round" opacity="0.65"/>
        <!-- red eyes with stern brows -->
        <path d="M33 51 L44 54 M67 51 L56 54" fill="none" stroke="#14532D" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="39" cy="55" rx="4.4" ry="4.8" fill="#DC2626"/>
        <circle cx="40.4" cy="53.4" r="1.7" fill="#FFFFFF"/>
        <ellipse cx="61" cy="55" rx="4.4" ry="4.8" fill="#DC2626"/>
        <circle cx="62.4" cy="53.4" r="1.7" fill="#FFFFFF"/>
        <!-- mouth + fangs -->
        <path d="M38 64 Q50 70 62 64" fill="none" stroke="#14532D" stroke-width="2.3" stroke-linecap="round"/>
        <polygon points="41,65 43,69.5 45.2,66" fill="#FFFFFF" stroke="#14532D" stroke-width="0.9"/>
        <polygon points="59,65 57,69.5 54.8,66" fill="#FFFFFF" stroke="#14532D" stroke-width="0.9"/>
      </svg>`;
    }
    case 'groudon': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-red" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#F87171"/><stop offset="0.55" stop-color="#DC2626"/><stop offset="1" stop-color="#991B1B"/>
          </linearGradient>
          <linearGradient id="${uid}-armor" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#64748B"/><stop offset="1" stop-color="#1F2937"/>
          </linearGradient>
        </defs>
        <!-- black/gray spikes & armor on back -->
        <polygon points="20,54 6,32 28,42" fill="url(#${uid}-armor)" stroke="#111827" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="80,54 94,32 72,42" fill="url(#${uid}-armor)" stroke="#111827" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="14,66 4,76 18,80" fill="url(#${uid}-armor)" stroke="#111827" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="86,66 96,76 82,80" fill="url(#${uid}-armor)" stroke="#111827" stroke-width="2" stroke-linejoin="round"/>
        <!-- huge body + armor plates + black lines -->
        <ellipse cx="50" cy="69" rx="34" ry="25" fill="url(#${uid}-red)" stroke="#7F1D1D" stroke-width="2.5"/>
        <ellipse cx="50" cy="75" rx="20" ry="15" fill="#F87171" opacity="0.5"/>
        <path d="M24 58 Q50 70 76 58 M28 78 Q50 68 72 78" fill="none" stroke="#111827" stroke-width="2.6" stroke-linecap="round" opacity="0.85"/>
        <path d="M38 62 L38 72 L44 67 Z M62 62 L62 72 L56 67 Z" fill="#111827" opacity="0.8"/>
        <ellipse cx="32" cy="91" rx="10.5" ry="5.6" fill="url(#${uid}-red)" stroke="#7F1D1D" stroke-width="2.2"/>
        <ellipse cx="68" cy="91" rx="10.5" ry="5.6" fill="url(#${uid}-red)" stroke="#7F1D1D" stroke-width="2.2"/>
        <polygon points="25,92 27,96 29,92 M71,92 73,96 75,92" fill="#E2E8F0" stroke="#7F1D1D" stroke-width="0.8"/>
        <!-- arms -->
        <ellipse cx="16" cy="70" rx="7" ry="5" fill="url(#${uid}-red)" stroke="#7F1D1D" stroke-width="2.1"/>
        <ellipse cx="84" cy="70" rx="7" ry="5" fill="url(#${uid}-red)" stroke="#7F1D1D" stroke-width="2.1"/>
        <!-- head with armor crest -->
        <polygon points="30,30 18,12 42,24" fill="url(#${uid}-armor)" stroke="#111827" stroke-width="2" stroke-linejoin="round"/>
        <polygon points="70,30 82,12 58,24" fill="url(#${uid}-armor)" stroke="#111827" stroke-width="2" stroke-linejoin="round"/>
        <ellipse cx="50" cy="40" rx="27" ry="19" fill="url(#${uid}-red)" stroke="#7F1D1D" stroke-width="2.5"/>
        <path d="M28 38 L72 38" fill="none" stroke="#111827" stroke-width="2.4" opacity="0.8"/>
        <!-- glowing yellow eyes -->
        <ellipse cx="39" cy="36" rx="4" ry="3" fill="#FDE047" stroke="#A16207" stroke-width="1"/>
        <circle cx="40" cy="36" r="1.3" fill="#7F1D1D"/>
        <ellipse cx="61" cy="36" rx="4" ry="3" fill="#FDE047" stroke="#A16207" stroke-width="1"/>
        <circle cx="62" cy="36" r="1.3" fill="#7F1D1D"/>
        <!-- toothy jaw -->
        <path d="M36 49 L41 54 L46 50 L50 55 L54 50 L59 54 L64 49" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M36 49 Q50 58 64 49" fill="none" stroke="#7F1D1D" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    }
    case 'rayquaza': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-green" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#4ADE80"/><stop offset="0.55" stop-color="#22C55E"/><stop offset="1" stop-color="#15803D"/>
          </linearGradient>
        </defs>
        <!-- long serpentine body (outline + fill) -->
        <path d="M20 82 Q7 68 24 57 Q44 45 34 62 Q26 76 46 79 Q71 82 75 65 Q79 51 63 50 Q47 49 53 36" fill="none" stroke="#14532D" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M20 82 Q7 68 24 57 Q44 45 34 62 Q26 76 46 79 Q71 82 75 65 Q79 51 63 50 Q47 49 53 36" fill="none" stroke="url(#${uid}-green)" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- yellow ring markings -->
        <path d="M15 67 L24 72 M34 80 L36 71 M64 78 L70 72 M78 63 L69 60 M45 52 L49 45" fill="none" stroke="#FACC15" stroke-width="3" stroke-linecap="round"/>
        <!-- tail fin & body fins -->
        <polygon points="12,88 2,92 14,80" fill="#FACC15" stroke="#14532D" stroke-width="1.8" stroke-linejoin="round"/>
        <polygon points="80,70 92,74 82,62" fill="#FACC15" stroke="#14532D" stroke-width="1.8" stroke-linejoin="round"/>
        <!-- head -->
        <polygon points="44,20 32,4 52,14" fill="#FACC15" stroke="#14532D" stroke-width="1.8" stroke-linejoin="round"/>
        <polygon points="68,20 86,10 76,27" fill="#FACC15" stroke="#14532D" stroke-width="1.8" stroke-linejoin="round"/>
        <ellipse cx="58" cy="28" rx="19" ry="13.5" fill="url(#${uid}-green)" stroke="#14532D" stroke-width="2.4"/>
        <path d="M40 31 Q28 29 24 36 Q34 40 44 37 Z" fill="url(#${uid}-green)" stroke="#14532D" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M26 36 Q36 38 44 35" fill="none" stroke="#14532D" stroke-width="1.7" stroke-linecap="round"/>
        <ellipse cx="55" cy="25" rx="3.6" ry="2.8" fill="#FDE047"/>
        <circle cx="55.6" cy="25" r="1.1" fill="#14532D"/>
        <path d="M58 18 Q64 14 70 18" fill="none" stroke="#86EFAC" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
      </svg>`;
    }
    case 'kyogre': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-blue" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#60A5FA"/><stop offset="0.55" stop-color="#1D4ED8"/><stop offset="1" stop-color="#1E3A8A"/>
          </linearGradient>
        </defs>
        <!-- wide pectoral fins -->
        <path d="M27 58 Q6 38 3 58 Q12 67 29 65 Z" fill="#1E40AF" stroke="#172554" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M73 58 Q94 38 97 58 Q88 67 71 65 Z" fill="#1E40AF" stroke="#172554" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- whale body + pale belly -->
        <ellipse cx="50" cy="65" rx="32" ry="24" fill="url(#${uid}-blue)" stroke="#172554" stroke-width="2.5"/>
        <ellipse cx="50" cy="75" rx="22" ry="12.5" fill="#E0F2FE" stroke="#93C5FD" stroke-width="1.4"/>
        <path d="M34 72 Q50 78 66 72 M38 80 Q50 85 62 80" fill="none" stroke="#93C5FD" stroke-width="1.5" stroke-linecap="round"/>
        <!-- red stripes and glowing yellow marks -->
        <path d="M20 54 Q50 40 80 54" fill="none" stroke="#EF4444" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M28 46 Q50 36 72 46" fill="none" stroke="#EF4444" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="28" cy="62" r="3.2" fill="#FDE047" opacity="0.95"/>
        <circle cx="72" cy="62" r="3.2" fill="#FDE047" opacity="0.95"/>
        <!-- head -->
        <ellipse cx="50" cy="46" rx="26" ry="19" fill="url(#${uid}-blue)" stroke="#172554" stroke-width="2.5"/>
        <path d="M32 32 Q41 27 52 28" fill="none" stroke="#BFDBFE" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>
        <!-- yellow eyes -->
        <ellipse cx="38" cy="46" rx="4.2" ry="3.4" fill="#FDE047" stroke="#A16207" stroke-width="1"/>
        <circle cx="38.4" cy="46" r="1.4" fill="#1E3A8A"/>
        <ellipse cx="62" cy="46" rx="4.2" ry="3.4" fill="#FDE047" stroke="#A16207" stroke-width="1"/>
        <circle cx="62.4" cy="46" r="1.4" fill="#1E3A8A"/>
        <path d="M38 55 Q50 61 62 55" fill="none" stroke="#172554" stroke-width="2.2" stroke-linecap="round"/>
        <!-- chin tendrils -->
        <path d="M44 58 Q41 65 37 68 M56 58 Q59 65 63 68" fill="none" stroke="#E0F2FE" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`;
    }
    case 'solgaleo': {
      const uid = __pkUid('p');
      let rays = '';
      for (let i = 0; i < 8; i++) {
        rays += `<polygon points="45.5,21 50,-1 54.5,21" fill="${i % 2 ? '#FDE047' : '#FB923C'}" stroke="#C2410C" stroke-width="1.4" stroke-linejoin="round" transform="rotate(${i * 45} 50 40)"/>`;
      }
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-white" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#FFFFFF"/><stop offset="0.6" stop-color="#FFF7ED"/><stop offset="1" stop-color="#FDE2C0"/>
          </linearGradient>
          <radialGradient id="${uid}-mane" cx="0.5" cy="0.4" r="0.7">
            <stop offset="0" stop-color="#FDBA74"/><stop offset="0.65" stop-color="#F97316"/><stop offset="1" stop-color="#C2410C"/>
          </radialGradient>
        </defs>
        <!-- sun rays + mane -->
        ${rays}
        <circle cx="50" cy="40" r="26" fill="url(#${uid}-mane)" stroke="#C2410C" stroke-width="2"/>
        <!-- body + chest mane + paws -->
        <ellipse cx="50" cy="77" rx="20" ry="16" fill="url(#${uid}-white)" stroke="#9A3412" stroke-width="2.4"/>
        <path d="M32 63 Q50 73 68 63 L64 75 Q50 82 36 75 Z" fill="url(#${uid}-mane)" stroke="#C2410C" stroke-width="1.7" stroke-linejoin="round"/>
        <ellipse cx="36" cy="90" rx="8" ry="4.8" fill="url(#${uid}-white)" stroke="#9A3412" stroke-width="2"/>
        <ellipse cx="64" cy="90" rx="8" ry="4.8" fill="url(#${uid}-white)" stroke="#9A3412" stroke-width="2"/>
        <!-- face -->
        <ellipse cx="50" cy="42" rx="20" ry="18" fill="url(#${uid}-white)" stroke="#9A3412" stroke-width="2.3"/>
        <path d="M33 37 Q50 28 67 37 L63 43 Q50 36 37 43 Z" fill="#1E293B"/>
        <path d="M39 47 L44 45.5 M61 47 L56 45.5" fill="none" stroke="#9A3412" stroke-width="1.7" stroke-linecap="round"/>
        <ellipse cx="40" cy="41" rx="4" ry="3.2" fill="#DC2626"/>
        <circle cx="41" cy="40.4" r="1.2" fill="#FFFFFF"/>
        <ellipse cx="60" cy="41" rx="4" ry="3.2" fill="#DC2626"/>
        <circle cx="61" cy="40.4" r="1.2" fill="#FFFFFF"/>
        <!-- nose & mouth -->
        <polygon points="47.5,48 52.5,48 50,50.6" fill="#9A3412"/>
        <path d="M43 54 Q46.5 57 50 54.4 Q53.5 57 57 54" fill="none" stroke="#9A3412" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;
    }
    case 'lunala': {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-wing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#7C3AED"/><stop offset="1" stop-color="#1E1B4B"/>
          </linearGradient>
          <linearGradient id="${uid}-body" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#4F46E5"/><stop offset="1" stop-color="#1E1B4B"/>
          </linearGradient>
        </defs>
        <!-- crescent wings -->
        <path d="M28 60 Q8 34 4 8 Q22 26 35 28 Q26 40 34 52 Z" fill="url(#${uid}-wing)" stroke="#1E1B4B" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M20 30 Q12 18 10 13 Q20 23 28 26 Z" fill="#A78BFA" opacity="0.45"/>
        <path d="M72 60 Q92 34 96 8 Q78 26 65 28 Q74 40 66 52 Z" fill="url(#${uid}-wing)" stroke="#1E1B4B" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M80 30 Q88 18 90 13 Q80 23 72 26 Z" fill="#A78BFA" opacity="0.45"/>
        <!-- wing claws -->
        <polygon points="8,12 3,4 12,10" fill="#FDE047" stroke="#A16207" stroke-width="1.2"/>
        <polygon points="92,12 97,4 88,10" fill="#FDE047" stroke="#A16207" stroke-width="1.2"/>
        <!-- body + gold ring -->
        <ellipse cx="50" cy="66" rx="15" ry="20" fill="url(#${uid}-body)" stroke="#1E1B4B" stroke-width="2.4"/>
        <ellipse cx="50" cy="68" rx="8" ry="12" fill="#818CF8" opacity="0.45"/>
        <circle cx="50" cy="66" r="9.5" fill="none" stroke="#FACC15" stroke-width="2" opacity="0.9"/>
        <!-- head with golden moon crest -->
        <path d="M50 15 A12 12 0 1 0 63 34 A9 9 0 1 1 50 15 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="1.7" stroke-linejoin="round"/>
        <ellipse cx="50" cy="38" rx="17" ry="15" fill="#E0E7FF" stroke="#1E1B4B" stroke-width="2.2"/>
        <ellipse cx="42" cy="39" rx="3.2" ry="4" fill="#F43F5E"/>
        <circle cx="43" cy="37.6" r="1.1" fill="#FFFFFF"/>
        <ellipse cx="58" cy="39" rx="3.2" ry="4" fill="#F43F5E"/>
        <circle cx="59" cy="37.6" r="1.1" fill="#FFFFFF"/>
        <path d="M46 46 Q50 48.8 54 46" fill="none" stroke="#4338CA" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    }
    case 'ho-oh': {
      const uid = __pkUid('p');
      const wing = `
        <path d="M34 50 Q10 28 5 6 Q17 21 23 11 Q29 25 40 18 Q36 34 42 42 Z" fill="#EF4444" stroke="#7C2D12" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M12 16 Q20 26 30 28" fill="none" stroke="#FBBF24" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M20 13 Q28 25 37 30" fill="none" stroke="#22C55E" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M29 17 Q34 28 40 33" fill="none" stroke="#3B82F6" stroke-width="2.2" stroke-linecap="round"/>`;
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-gold" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#FDE68A"/><stop offset="0.55" stop-color="#FBBF24"/><stop offset="1" stop-color="#D97706"/>
          </linearGradient>
          <linearGradient id="${uid}-orange" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#FDBA74"/><stop offset="0.55" stop-color="#F97316"/><stop offset="1" stop-color="#C2410C"/>
          </linearGradient>
        </defs>
        <!-- rainbow tail feathers -->
        <path d="M58 78 Q76 90 88 82" fill="none" stroke="#F97316" stroke-width="4.4" stroke-linecap="round"/>
        <path d="M56 80 Q70 96 82 96" fill="none" stroke="#FACC15" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M54 80 Q58 94 62 98" fill="none" stroke="#22C55E" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M60 76 Q78 84 92 76" fill="none" stroke="#3B82F6" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
        <!-- wings with rainbow feather stripes -->
        ${wing}
        <g transform="translate(100 0) scale(-1 1)">${wing}</g>
        <!-- golden body + belly -->
        <ellipse cx="50" cy="66" rx="17" ry="20" fill="url(#${uid}-gold)" stroke="#7C2D12" stroke-width="2.4"/>
        <ellipse cx="50" cy="70" rx="9" ry="12" fill="#FEF3C7" opacity="0.85"/>
        <!-- head + crest -->
        <path d="M50 24 Q43 8 34 5 Q43 15 46 24 Z" fill="#FDE047" stroke="#7C2D12" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M50 24 Q52 8 62 3 Q56 14 54 24 Z" fill="#F97316" stroke="#7C2D12" stroke-width="1.7" stroke-linejoin="round"/>
        <path d="M50 24 Q50 10 50 2" fill="none" stroke="#FDE047" stroke-width="2.2" stroke-linecap="round"/>
        <ellipse cx="50" cy="38" rx="16" ry="15" fill="url(#${uid}-orange)" stroke="#7C2D12" stroke-width="2.4"/>
        <ellipse cx="41" cy="36" rx="3.2" ry="3.6" fill="#111827"/>
        <circle cx="41.8" cy="35" r="1.1" fill="#FFFFFF"/>
        <ellipse cx="59" cy="36" rx="3.2" ry="3.6" fill="#111827"/>
        <circle cx="59.8" cy="35" r="1.1" fill="#FFFFFF"/>
        <polygon points="44,43 50,53 56,43" fill="#FDE047" stroke="#7C2D12" stroke-width="1.8" stroke-linejoin="round"/>
      </svg>`;
    }
    default: {
      const uid = __pkUid('p');
      return `<svg ${s} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${uid}-body" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0" stop-color="#D9F99D"/><stop offset="1" stop-color="#86EFAC"/>
          </linearGradient>
        </defs>
        <polygon points="26,42 18,16 42,30" fill="#86EFAC" stroke="#14532D" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="74,42 82,16 58,30" fill="#86EFAC" stroke="#14532D" stroke-width="2.4" stroke-linejoin="round"/>
        <ellipse cx="50" cy="57" rx="27" ry="24" fill="url(#${uid}-body)" stroke="#14532D" stroke-width="2.5"/>
        <path d="M50 42 Q38 48 40 58 Q50 54 50 54 Q50 54 60 58 Q62 48 50 42 Z" fill="#22C55E"/>
        <ellipse cx="38" cy="54" rx="4.5" ry="5" fill="#EC4899"/><circle cx="39.5" cy="52" r="1.6" fill="#FFF"/>
        <ellipse cx="62" cy="54" rx="4.5" ry="5" fill="#EC4899"/><circle cx="63.5" cy="52" r="1.6" fill="#FFF"/>
        <path d="M45 64 Q50 68 55 64" fill="none" stroke="#14532D" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    }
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
