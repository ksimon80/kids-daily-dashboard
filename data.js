// Family Dashboard Data: Profiles, Schedules, Quests, Rewards & Pokéball Factory

const KIDS_PROFILES = {
  ijun: {
    id: 'ijun',
    name: '강이준',
    grade: '초4',
    targetTime: '08:20',
    badgeColor: '#DBEAFE',
    badgeText: '#1D4ED8',
    defaultStudy: [
      { id: 's1', title: '연산 2쪽', gems: 15, xp: 20 },
      { id: 's2', title: '수학 1단원', gems: 20, xp: 25 },
      { id: 's3', title: '국어 독해', gems: 15, xp: 20 },
      { id: 's4', title: '영어 단어·문장', gems: 15, xp: 20 },
      { id: 's5', title: '일기 쓰기', gems: 15, xp: 20 },
      { id: 's6', title: '한자 5글자', gems: 15, xp: 20 }
    ],
    defaultSchedule: {
      1: [{ time: '14:00', name: '피아노' }, { time: '17:00', name: '검도' }],
      2: [{ time: '14:00', name: '피아노' }],
      3: [{ time: '14:00', name: '미술' }, { time: '17:00', name: '검도' }],
      4: [{ time: '14:00', name: '피아노' }],
      5: [{ time: '14:00', name: '미술' }, { time: '17:00', name: '검도' }],
      6: [],
      0: []
    }
  },
  seeun: {
    id: 'seeun',
    name: '강세은',
    grade: '유치원 6세',
    targetTime: '08:50',
    badgeColor: '#FCE7F3',
    badgeText: '#BE185D',
    defaultStudy: [
      { id: 's1', title: '숫자 놀이·연산', gems: 15, xp: 20 },
      { id: 's2', title: '한글 읽기', gems: 15, xp: 20 },
      { id: 's3', title: '영어 알파벳 노래', gems: 15, xp: 20 },
      { id: 's4', title: '그림일기', gems: 15, xp: 20 },
      { id: 's5', title: '한자 1글자', gems: 15, xp: 20 }
    ],
    defaultSchedule: {
      1: [{ time: '14:00', name: '피아노' }],
      2: [{ time: '15:00', name: '발레' }],
      3: [{ time: '14:00', name: '미술' }],
      4: [{ time: '14:00', name: '피아노' }],
      5: [{ time: '15:00', name: '발레' }],
      6: [],
      0: []
    }
  },
  sea: {
    id: 'sea',
    name: '강세아',
    grade: '유치원 6세',
    targetTime: '08:50',
    badgeColor: '#FEF3C7',
    badgeText: '#B45309',
    defaultStudy: [
      { id: 's1', title: '숫자 놀이·연산', gems: 15, xp: 20 },
      { id: 's2', title: '한글 읽기', gems: 15, xp: 20 },
      { id: 's3', title: '영어 알파벳 노래', gems: 15, xp: 20 },
      { id: 's4', title: '그림일기', gems: 15, xp: 20 },
      { id: 's5', title: '한자 1글자', gems: 15, xp: 20 }
    ],
    defaultSchedule: {
      1: [{ time: '14:00', name: '피아노' }],
      2: [{ time: '15:00', name: '발레' }],
      3: [{ time: '14:00', name: '미술' }],
      4: [{ time: '14:00', name: '피아노' }],
      5: [{ time: '15:00', name: '발레' }],
      6: [],
      0: []
    }
  }
};

const MORNING_STEPS = [
  { id: 'm1', step: 'wake', label: '일어나기', sub: '이불 정리까지!', gems: 10, xp: 15, bg: '#FEF9C3' },
  { id: 'm3', step: 'meal', label: '아침밥', sub: '남기지 않고 냠냠', gems: 10, xp: 15, bg: '#FFEDD5' },
  { id: 'm2', step: 'wash', label: '양치·세수', sub: '반짝반짝 깨끗하게', gems: 10, xp: 15, bg: '#E0F2FE' },
  { id: 'm4', step: 'school', label: '등교·등원', sub: '가방 메고 출발!', gems: 15, xp: 20, bg: '#FCE7F3' }
];

// 아침 마지막 단계(m4)는 아이마다 문구가 다르다: 이준은 학교 등교, 쌍둥이는 유치원 등원.
// id/step/보상/순서는 MORNING_STEPS 그대로 두고 label만 아이별로 바꿔 쓴다.
const MORNING_STEP_LABELS_BY_KID = {
  ijun: { m4: '등교' },
  seeun: { m4: '유치원 등원' },
  sea: { m4: '유치원 등원' }
};

function getMorningStepsForKid(kid) {
  const overrides = MORNING_STEP_LABELS_BY_KID[kid] || {};
  return MORNING_STEPS.map(m => (overrides[m.id] ? Object.assign({}, m, { label: overrides[m.id] }) : m));
}

const EVENING_QUESTS = [
  { id: 'e1', title: '가방 챙기기', gems: 10, xp: 15 },
  { id: 'e2', title: '장난감·책상 정리', gems: 10, xp: 15 },
  { id: 'e3', title: '양치·취침', gems: 15, xp: 20 }
];

const AFFIRMATIONS = [
  '오늘도 한 걸음씩 씩씩하게! 나는 해낼 수 있는 멋진 어린이에요.',
  '실수해도 괜찮아! 다시 해 보는 용기가 진짜 실력이 된단다.',
  '작은 약속을 지키는 오늘이 모여 멋진 내일이 돼요.',
  '집중해서 공부한 뒤에는 더 신나게 놀 수 있어요!',
  '스스로 챙기는 모습이 정말 멋져요. 오늘도 화이팅!',
  '책 한 권 속에는 새로운 우주 하나가 숨어 있대요.',
  '천천히 해도 괜찮아요. 포기하지 않는 마음이 제일 강해요!',
  '고마워, 미안해, 사랑해! 예쁜 말이 하루를 반짝이게 해요.',
  '오늘의 나는 어제의 나보다 조금 더 자랐어요.'
];

const SHOP_REWARDS = [
  { id: 'r_game10', name: '게임 10분', desc: '1일 최대 120분까지 교환 가능', cost: 120, addMin: 10, icon: '🎮', bg: '#EDE9FE' },
  { id: 'r_yt15', name: '유튜브 15분', desc: '부모님 허락 후 타이머 시작', cost: 150, addMin: 15, icon: '📺', bg: '#FEE2E2' },
  { id: 'r_snack', name: '간식 쿠폰', desc: '원하는 간식 1개 고르기', cost: 200, addMin: 0, icon: '🍦', bg: '#FEF3C7' },
  { id: 'r_money', name: '용돈 1,000원', desc: '저금통에 쏙 또는 원하는 곳에', cost: 300, addMin: 0, icon: '💰', bg: '#DCFCE7' },
  { id: 'r_movie', name: '영화 선택권', desc: '보고 싶은 영화를 내가 골라요', cost: 250, addMin: 0, icon: '🍿', bg: '#E0F2FE' }
];

const SECRET_GIFTS = [
  { title: '1,000원 용돈 쿠폰', icon: '💰', addMin: 0 },
  { title: '주말 게임 30분 추가권', icon: '🎮', addMin: 30 },
  { title: '편의점 간식 1개 교환권', icon: '🍫', addMin: 0 },
  { title: '달콤한 아이스크림 쿠폰', icon: '🍦', addMin: 0 },
  { title: '문구점·스티커 2,000원권', icon: '🎨', addMin: 0 },
  { title: '주말 보드게임 대결권', icon: '🎲', addMin: 0 }
];

const DAY_NAMES = ['일', '월', '화', '수', '목', '금', '토'];

// ==================== 🏭 포켓몬볼 공장 · 야생 포켓몬 포획 ====================
// 아이가 손글씨로 쓴 기획서(IMG_2604)를 그대로 반영한 데이터.

// 포켓몬볼 4종 가격 (보석 💎)
const POKEBALLS = [
  { id: 'monster', name: '몬스터볼', price: 50, desc: '가장 기본인 빨간 볼!' },
  { id: 'super', name: '슈퍼볼', price: 100, desc: '파란 슈퍼볼!' },
  { id: 'hyper', name: '하이퍼볼', price: 150, desc: '검정+노랑 하이퍼볼!' },
  { id: 'master', name: '마스터볼', price: 300, desc: '절대 놓치지 않는 마스터볼!' }
];

// 볼 × 레벨별 포획 확률 (단위 %, [LV1, LV2, LV3, LV4, LV5])
const POKEBALL_CATCH_RATES = {
  monster: [70, 60, 50, 40, 30],
  super: [80, 70, 60, 50, 40],
  hyper: [90, 80, 70, 60, 50],
  master: [100, 100, 100, 90, 80]
};

// 야생 포켓몬 22종 (레벨별 · 기획서 타입 표기 그대로)
const POKEDEX_LIST = [
  // LV1 (5종)
  { id: 'squirtle', name: '꼬부기', level: 1, types: '물' },
  { id: 'charmander', name: '파이리', level: 1, types: '불꽃' },
  { id: 'bulbasaur', name: '이상해씨', level: 1, types: '풀, 독' },
  { id: 'jigglypuff', name: '푸린', level: 1, types: '노말, 페어리' },
  { id: 'sprigatito', name: '나오하', level: 1, types: '풀' },
  // LV2 (2종)
  { id: 'pikachu', name: '피카츄', level: 2, types: '전기' },
  { id: 'eevee', name: '이브이', level: 2, types: '노말' },
  // LV3 (4종)
  { id: 'snorlax', name: '잠만보', level: 3, types: '노말' },
  { id: 'sylveon', name: '님피아', level: 3, types: '페어리' },
  { id: 'umbreon', name: '블래키', level: 3, types: '악' },
  { id: 'espeon', name: '에브이', level: 3, types: '에스퍼' },
  // LV4 (4종)
  { id: 'lucario', name: '루카리오', level: 4, types: '격투, 강철' },
  { id: 'charizard', name: '리자몽', level: 4, types: '불꽃, 비행' },
  { id: 'blastoise', name: '거북왕', level: 4, types: '물' },
  { id: 'venusaur', name: '이상해꽃', level: 4, types: '풀, 독' },
  // LV5 (7종)
  { id: 'mew', name: '뮤', level: 5, types: '에스퍼' },
  { id: 'groudon', name: '그란돈', level: 5, types: '땅, 격투' },
  { id: 'rayquaza', name: '레쿠쟈', level: 5, types: '비행, 드래곤' },
  { id: 'kyogre', name: '가이오가', level: 5, types: '물' },
  { id: 'solgaleo', name: '솔가레오', level: 5, types: '강철' },
  { id: 'lunala', name: '루나아라', level: 5, types: '에스퍼' },
  { id: 'ho-oh', name: '칠색조', level: 5, types: '불꽃, 비행' }
];

// 야생 등장 확률 (레벨별 가중치, 합 100%) — LV1이 잘 나오고 LV5 전설은 드물게!
const POKEDEX_LEVEL_WEIGHTS = { 1: 45, 2: 25, 3: 15, 4: 10, 5: 5 };
