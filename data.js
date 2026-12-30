// Family Dashboard Data: Profiles, Schedules, Quests, Rewards, Dictionaries & Quizzes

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

// 두음법칙 매핑
const DUEUM_MAP = {
  '녀': ['여'], '뇨': ['요'], '뉴': ['유'], '니': ['이'],
  '랴': ['야'], '려': ['여'], '례': ['예'], '료': ['요'], '류': ['유'], '리': ['이'],
  '라': ['나'], '락': ['낙'], '란': ['난'], '랄': ['날'], '람': ['남'], '랍': ['납'], '랑': ['낭'],
  '래': ['내'], '랭': ['냉'], '로': ['노'], '록': ['녹'], '론': ['논'], '롱': ['농'], '뢰': ['뇌'],
  '루': ['누'], '륙': ['육'], '륜': ['윤'], '률': ['율'], '륭': ['융'], '륵': ['늑'], '름': ['늠'], '릉': ['능']
};

// 550+ Korean nouns for Word Chain (끝말잇기)
const WORD_CHAIN_RAW = `
가게 가구 가방 가수 가위 가을 가족 가지 각도 간식 갈매기 갈비 감기 감자 강아지 강물 개구리 개나리 개미 거미 거북이 거울 거실
건강 건전지 건물 겨울 견과류 결승 경기 경찰 계단 계란 계절 고구마 고기 고래 고모 고양이 고추 고향 곡물 곤충 골목 곰돌이 공원 공주 공책 공항 공부 과학 과자 과일 관악기 관람차 광고 광장 교실 교복 교통 교회 구름 구멍 구슬 구역 국기 국민 국수 국어 국제 군인 귤나무 그네 그늘 그림 그릇 글자 금붕어 금요일 기계 기린 기본 기분 기사 기술 기억 기차 기타 기회 긴팔 김밥 김치 까마귀 까치 꼬리 꼬마 꽃밭 꽃병 꽃잎 꿀벌 꿈나라 끄트머리
나무 나라 나비 나팔 낙엽 낙타 난로 날씨 남동생 남산 남쪽 낭만 낮잠 내일 냄비 냉면 냉장고 너구리 노래 노랑 노을 노인 노트 녹차 놀이터 놀이공원 농구 농부 농장 눈사람 눈물 눈썹 눈치 뉴스 느티나무 능력 늑대
다리 다람쥐 다리미 단추 달걀 달력 달리기 달빛 닭고기 담요 당근 대나무 대답 대통령 대문 대자연 대중 대전 대학 대화 댁내 댐물 더위 덩굴 도끼 도넛 도라지 도서관 도시락 도장 도화지 독서 독수리 돈까스 돌고래 돌다리 동그라미 동물원 동생 동화책 두부 두루미 둘레 둥지 뒤뜰 드라마 등대 등산 등산화 따오기 딸기 땅콩 떡국 떡볶이 또래 뚝배기
라면 라디오 라일락 래퍼 램프 레몬 레스토랑 로켓 로봇 로션 루비 리본 리코더 릴레이
마당 마라톤 마법 마술 마음 마을 마트 마피아 막대기 만두 만화 만화책 말투 망고 망원경 매미 매실 매장 맥주 맨발 맹수 머리 머리띠 먹구름 메달 메모리얼 메뚜기 멜론 멸치 명절 모기 모래 모범생 모자 목걸이 목도리 목소리 목요일 몬스터 몸무게 못자리 무당벌레 무대 무지개 문구점 문어 문장 문화 물감 물고기 물결 물방울 물병 물수건 물약 미끄럼틀 미래 미소 미술 미술관 미역국 민들레 믿음 밀가루
바구니 바나나 바다 바닷가 바람 바지 바퀴 박물관 박수 박쥐 반달 반딧불이 반말 반바지 반지 반찬 발걸음 발레 발명 발목 발자국 밤하늘 밥그릇 밥상 방학 방패 방향 배구 배낭 배달 배추 백조 백화점 뱀딸기 버섯 버스 버터 번개 번호판 벌레 범고래 법칙 벚꽃 베개 벼룩 벽돌 벽시계 별빛 병아리 병원 보라색 보름달 보물 보석 보행자 복도 복숭아 볼펜 봄바람 봄비 봉지 봉투 부엉이 부엌 부모님 부채 부츠 북극곰 북소리 분수 분필 불꽃 불빛 불고기 붉은노을 붓글씨 비누 비둘기 비밀 비바람 비빔밥 비상구 비행기 비타민 빌딩 빛깔 빨래 빨대 빵집 뽀뽀 뿌리
사과 사다리 사랑 사막 사슴 사자 사진 사진기 사탕 사투리 사회 산책 산타 살구 삼각형 삼촌 상어 상자 새벽 새우 새해 색연필 색종이 샌드위치 생각 생선 생일 생일상 샤프 서점 선글라스 선물 선생님 선수 선풍기 설날 설렁탕 설탕 섬마을 성적 성격 성냥 세모 세수 세탁기 소금 소나무 소리 소방관 소방차 소풍 소화기 속담 손가락 손님 손목 손수건 손톱 솜사탕 송아지 송편 수건 수박 수술 수영 수영장 수요일 수정 수저 수학 수프 숙제 순두부 숟가락 숲속 슈크림 스승 스웨터 스케이트 스키 스타 스티커 스파게티 슬리퍼 습관 승객 승리 시간 시계 시금치 시민 시설 시소 시장 시집 식기 식목일 식사 식물 식물원 식빵 식탁 신발 신호등 실내 실력 실수 심장 십자가 쌀밥 쌍둥이 썰매 쏘가리 씨앗 씻기
아기 아나운서 아뵤 아이스크림 아저씨 아주머니 아침 악기 악어 안개 안경 안녕 안전 알람 알밤 알파벳 암벽 앞치마 야구 야시장 야채 약국 약속 양말 양배추 양치 양파 어른 어머니 어버이날 어제 억새 언덕 언니 얼굴 얼룩말 얼음 엄마 엉덩이 에너지 여권 여동생 여름 여우 여왕 여행 여행가방 역도 역사 역전 연필 연못 연습 연휴 열기구 열매 열쇠 열차 염소 엽서 영웅 영어 영화 영화관 옆집 예절 예술 오락실 오렌지 오리 오이 오징어 오후 옥수수 온천 온도계 올챙이 옴팡 옷걸이 옷장 와플 완두콩 왕관 왕자 외갓집 외국 외투 요금 요리 요리사 요일 요정 우산 우유 우주 우주선 우체국 우표 운동 운동장 운동화 운전 울타리 웃음 원숭이 원피스 월요일 위성 윗몸 유람선 유리 유리창 유성 유자차 유치원 유튜버 육교 은행 은행나무 음료수 음식 음악 음악실 의자 이름 이모 이불 이야기 이정표 인형 인사 인생 인삼 일기 일기장 일요일 일출 입구 입학 잎사귀
자동차 자두 자리 자석 자연 자원봉사 자유 자전거 자장면 작곡가 작품 잔디 잔치 잠만보 잠수함 잠자리 잠옷 잡채 장갑 장구 장난감 장미 장미꽃 장소 장수풍뎅이 장화 재능 재료 재채기 잼빵 저금통 저녁 저울 적도 전기 전등 전략 전봇대 전설 전자레인지 전철 전화 전화기 점심 점프 젓가락 정글 정류장 정리 정문 정상 정원 정직 제비 제비꽃 제주도 조각 조개 조끼 조카 졸업 졸업식 좀비 종달새 종이 종이배 종이학 주머니 주말 주먹 주사 주사위 주소 주스 주전자 주차장 주인공 주황색 죽순 준비물 줄넘기 줄무늬 쥐불놀이 지각 지구 지구본 지도 지렁이 지우개 지진 지하철 직업 직진 진달래 질문 짐승 집게 집들이 짚신 짜장면 짝꿍 짬뽕 쪼끼 찌개 찜질방
차고 차도 차표 착륙 창문 창고 채소 책가방 책방 책상 책장 챙모자 처마 천둥 천문대 천사 철도 철새 첫눈 청개구리 청소 청소기 청포도 체육 체육관 체크 체험 초등학교 초록색 초콜릿 촛불 총알 촬영 최근 최고 추석 추위 축구 축구공 축복 축제 출구 출발 출석 충치 취미 치과 치마 치약 치즈 치킨 친구 친절 칠판 침대 칫솔
카메라 카레 카네이션 카드 카운터 카페 칸막이 칼국수 캠핑 캠핑장 커튼 커피 컴퓨터 컵라면 케이크 코끼리 코너 코알라 코트 콘서트 콜라 콤보 콩국수 콩나물 쿠키 퀴즈 큐브 크레파스 크리스마스 크림 클로버 키위 키보드
타조 타이어 탁구 탁자 탄산수 탈것 탑승 태권도 태극기 태양 태풍 택배 택시 탤런트 터널 털실 털장갑 테니스 테이블 텐트 텔레비전 토끼 토마토 토요일 톱니바퀴 통나무 통역 통장 퇴근 투수 튀김 트럭 트로피 트리 특기 티셔츠 팀워크
파도 파랑 파란색 파리 파인애플 파전 파출소 판다 판사 팔찌 팝콘 팥빙수 패딩 팬더 팬케이크 펭귄 편지 편지지 편의점 평화 폐품 포도 포도주스 포크 폭포 폭풍 표범 표지판 푸딩 풍경 풍선 풍차 프라이팬 프린터 플라밍고 피구 피라미드 피망 피아노 피자 필통
하늘 하늘색 하마 하모니카 하얀색 하품 학교 학용품 학원 한강 한글 한라산 한복 한식 한자 함박눈 함성 항구 항공기 해바라기 해변 해수욕장 해파리 핸드폰 햄버거 햄스터 햇빛 햇살 행성 행복 행사 허수아비 헛간 현관 현미경 혈액형 협동 형제 호두 호랑이 호루라기 호박 호수 호텔 호흡 홍수 화가 화단 화분 화산 화성 화요일 화장실 화분대 화살 확인 환경 환영 환호 활주로 황사 횃불 회사 회의 회전목마 횡단보도 효도 후식 훈련 훈민정음 휴가 휴게소 휴지 휴지통 흑백 흙길 흥미 희곡 흰눈 흰색 힘찬
`;

const WORD_CHAIN_DICT = new Set(
  WORD_CHAIN_RAW.trim().split(/\s+/).filter(w => w.length >= 2)
);

const ENGLISH_QUIZ = {
  vocab: [
    { q: 'apple', ans: '사과', opts: ['사과', '바나나', '포도', '딸기'] },
    { q: 'library', ans: '도서관', opts: ['운동장', '도서관', '병원', '우체국'] },
    { q: 'morning', ans: '아침', opts: ['저녁', '점심', '아침', '자정'] },
    { q: 'butterfly', ans: '나비', opts: ['개미', '잠자리', '나비', '꿀벌'] },
    { q: 'umbrella', ans: '우산', opts: ['모자', '장갑', '우산', '가방'] },
    { q: 'delicious', ans: '맛있는', opts: ['매운', '맛있는', '차가운', '딱딱한'] },
    { q: 'practice', ans: '연습하다', opts: ['포기하다', '연습하다', '기다리다', '숨기다'] },
    { q: 'together', ans: '함께', opts: ['혼자', '멀리', '함께', '천천히'] },
    { q: 'rabbit', ans: '토끼', opts: ['여우', '토끼', '곰', '호랑이'] },
    { q: 'science', ans: '과학', opts: ['미술', '음악', '수학', '과학'] },
    { q: 'friendly', ans: '다정한', opts: ['다정한', '무서운', '졸린', '심심한'] },
    { q: 'rainbow', ans: '무지개', opts: ['번개', '구름', '무지개', '눈송이'] }
  ],
  blank: [
    { q: 'I ___ my teeth every morning.', ans: 'brush', opts: ['brush', 'eat', 'sleep', 'jump'] },
    { q: 'She ___ to school at eight o’clock.', ans: 'goes', opts: ['go', 'goes', 'going', 'went'] },
    { q: 'We ___ playing soccer in the park.', ans: 'are', opts: ['is', 'am', 'are', 'be'] },
    { q: 'Please ___ the window. It is hot.', ans: 'open', opts: ['open', 'close', 'drink', 'read'] },
    { q: 'My little sister ___ ice cream very much.', ans: 'likes', opts: ['like', 'likes', 'liking', 'to like'] },
    { q: 'Can you ___ me a pencil?', ans: 'give', opts: ['gives', 'gave', 'give', 'giving'] },
    { q: 'There ___ three books on the desk.', ans: 'are', opts: ['is', 'are', 'was', 'am'] },
    { q: 'Look at the sky! It is ___ today.', ans: 'sunny', opts: ['sunny', 'hungry', 'heavy', 'noisy'] }
  ],
  reading: [
    {
      passage: 'Mina wakes up at 7:30. She washes her face and eats breakfast with her family. At 8:20, she puts on her yellow backpack and walks to school.',
      q: '몇 시에 학교로 출발하나요?',
      ans: '8시 20분',
      opts: ['7시 30분', '8시 정각', '8시 20분', '8시 50분']
    },
    {
      passage: 'Tom loves reading books about space. Every Saturday, he goes to the library and borrows two science books. His dream is to be an astronaut.',
      q: 'Tom의 장래 희망은 무엇인가요?',
      ans: '우주비행사',
      opts: ['선생님', '우주비행사', '요리사', '화가']
    },
    {
      passage: 'Today is Mom’s birthday. Jun and his sister made a small card and drew red flowers on it. Mom smiled brightly and hugged them.',
      q: '남매가 카드에 그린 그림은 무엇인가요?',
      ans: '빨간 꽃',
      opts: ['노란 별', '파란 바다', '빨간 꽃', '초록 나무']
    },
    {
      passage: 'It is raining outside, so we cannot play baseball. Instead, we stay in the living room and play a fun board game together.',
      q: '야구 대신 무엇을 하기로 했나요?',
      ans: '보드게임',
      opts: ['축구', '수영', '보드게임', '자전거 타기']
    }
  ]
};

const HANJA_QUIZ = {
  8: {
    compound: [
      { q: '大(큰 대) + 學(배울 학) = ?', ans: '大學 (대학)', opts: ['大學 (대학)', '小學 (소학)', '大門 (대문)', '學校 (학교)'] },
      { q: '父(아버지 부) + 母(어머니 모) = ?', ans: '父母 (부모)', opts: ['兄弟 (형제)', '父母 (부모)', '家族 (가족)', '先生 (선생)'] },
      { q: '山(뫼 산) + 水(물 수) = ?', ans: '山水 (산수)', opts: ['山水 (산수)', '火山 (화산)', '江山 (강산)', '水木 (수목)'] },
      { q: '先(먼저 선) + 生(날 생) = ?', ans: '先生 (선생)', opts: ['學生 (학생)', '先生 (선생)', '人生 (인생)', '生日 (생일)'] },
      { q: '韓(한국 한) + 國(나라 국) = ?', ans: '韓國 (한국)', opts: ['韓國 (한국)', '外國 (외국)', '國民 (국민)', '國王 (국왕)'] },
      { q: '日(날 일) + 月(달 월) = ?', ans: '日月 (일월)', opts: ['日月 (일월)', '今日 (금일)', '毎月 (매월)', '年月日 (년월일)'] }
    ],
    sentence: [
      { q: '나는 매일 아침 [ ]校에 갑니다. (배울 학)', ans: '學', opts: ['學', '大', '山', '火'] },
      { q: '우리 [ ]은 태극기를 사랑합니다. (나라 국)', ans: '國', opts: ['人', '國', '王', '門'] },
      { q: '오늘 날씨가 [ ]처럼 따뜻해요. (불 화)', ans: '火', opts: ['水', '木', '火', '土'] },
      { q: '내 [ ]은 7월 10일입니다. (날 생)', ans: '生', opts: ['生', '先', '年', '兄'] },
      { q: '교실 [ ]을 활짝 열었어요. (문 문)', ans: '門', opts: ['口', '門', '木', '山'] }
    ],
    char: [
      { q: '火', ans: '불 화', opts: ['불 화', '물 수', '나무 목', '흙 토'] },
      { q: '水', ans: '물 수', opts: ['쇠 금', '물 수', '날 일', '달 월'] },
      { q: '木', ans: '나무 목', opts: ['나무 목', '풀 초', '뫼 산', '하늘 천'] },
      { q: '山', ans: '뫼 산', opts: ['내 천', '들 야', '뫼 산', '바다 해'] },
      { q: '人', ans: '사람 인', opts: ['사람 인', '아이 아', '여자 녀', '사내 남'] },
      { q: '王', ans: '임금 왕', opts: ['임금 왕', '아비 부', '어미 모', '스승 사'] },
      { q: '金', ans: '쇠 금 / 성 김', opts: ['흙 토', '쇠 금 / 성 김', '돌 석', '구슬 옥'] },
      { q: '靑', ans: '푸를 청', opts: ['붉을 적', '흰 백', '푸를 청', '검을 흑'] }
    ]
  },
  7: {
    compound: [
      { q: '春(봄 춘) + 夏(여름 하) + 秋(가을 추) + 冬(겨울 동) = ?', ans: '春夏秋冬 (사계절)', opts: ['春夏秋冬 (사계절)', '東西南北 (사방)', '天地人 (삼재)', '年月日 (날짜)'] },
      { q: '東(동녘 동) + 西(서녘 서) = ?', ans: '東西 (동서)', opts: ['南北 (남북)', '東西 (동서)', '左右 (좌우)', '前後 (전후)'] },
      { q: '家(집 가) + 族(겨레 족) = ?', ans: '家族 (가족)', opts: ['家族 (가족)', '親舊 (친구)', '國民 (국민)', '社會 (사회)'] },
      { q: '讀(읽을 독) + 書(글 서) = ?', ans: '讀書 (독서)', opts: ['讀書 (독서)', '作文 (작문)', '數學 (수학)', '書堂 (서당)'] },
      { q: '友(벗 우) + 愛(사랑 애) = ?', ans: '友愛 (우애)', opts: ['友愛 (우애)', '友情 (우정)', '愛情 (애정)', '平和 (평화)'] }
    ],
    sentence: [
      { q: '하늘 [ ]과 땅 地는 넓고 커요.', ans: '天', opts: ['天', '海', '風', '雲'] },
      { q: '동생과 [ ]하게 지내요. (사랑 애)', ans: '愛', opts: ['愛', '友', '心', '手'] },
      { q: '시원한 [ ]이 불어와요. (바람 풍)', ans: '風', opts: ['雨', '雪', '風', '雲'] },
      { q: '강한 [ ]으로 끝까지 해내자! (마음 심)', ans: '心', opts: ['手', '足', '目', '心'] }
    ],
    char: [
      { q: '春', ans: '봄 춘', opts: ['봄 춘', '여름 하', '가을 추', '겨울 동'] },
      { q: '海', ans: '바다 해', opts: ['강 강', '바다 해', '하늘 천', '구름 운'] },
      { q: '風', ans: '바람 풍', opts: ['비 우', '눈 설', '바람 풍', '번개 전'] },
      { q: '心', ans: '마음 심', opts: ['손 수', '발 족', '눈 목', '마음 심'] },
      { q: '友', ans: '벗 우', opts: ['벗 우', '형 형', '아우 제', '집 가'] },
      { q: '書', ans: '글 서', opts: ['말씀 언', '글 서', '읽을 독', '배울 학'] }
    ]
  }
};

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
