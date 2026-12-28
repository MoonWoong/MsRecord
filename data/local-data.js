/**
 * M's Record — 동네 맛집·카페·산책·러닝 코스 데이터 (UI와 분리 관리)
 * - 자택 도로명 주소 및 정확 좌표 제거 (일원1동 기준)
 * - 2026-12-29 웹 점검: 폐업 10곳 제거 (동양찻집 강남일원점 영업 확인 복구), 달터근린공원·달터숲길 루트 추가
 * - 네이버 지도 검색 링크 우선 생성 (카카오맵 보조)
 */
window.LOCAL_DATA = (() => {
  var CATS = {
    food: { name: '맛집', pic: 'plate-cutlery' },
    cafe: { name: '카페', pic: 'coffee-mugs' },
    walk: { name: '산책·나들이', pic: 'map-pin' }
  };
  var CHIPS = { all: '전체', stroller: '유모차 OK', sunday: '일요일 영업', indoor: '실내', kids: '아이 동반 추천' };
  var REGIONS = { all: '전체', gangnam: '강남·송파', river: '한강', city: '도심·강북', gyeonggi: '경기 근교' };

  var PLACES = [
    /* ─────────────── 산책·나들이 (7) ─────────────── */
    {
      id: 'maru-park', cat: 'walk', name: '마루공원', sub: '공원 · 아이 뛰어놀기',
      area: '일원동', courses: [1],
      rating: 4.4, reviews: 722,
      hours: '24시간', closed: '',
      addr: '서울 강남구 일원동 (37.4969, 127.0805)',
      reach: '집에서 도보 15분 / 1.0km (Kakao 도보 경로)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=16719625450547925297' }],
      phone: '02-445-9705', phoneNote: '주차장',
      tags: ['sunday', 'kids'],
      tips: [
        '시설: 넓은 잔디밭·산책로, 어린이 놀이터(그네), 교통체험장, 테니스장(3면·무료·06~19시, 14일 전 14시 서울시 공공서비스예약 — 2023 안내), 농구·풋살·족구·배드민턴장, 야외무대, 화장실(주차장 쪽), 음수대',
        '주차: 마루공원 주차장(일원동 580, 02-445-9705) 약 125면, 10분당 200원, 24시간 카드 전용 ※ 2023년 블로그 기준 요금 → 현장 재확인 필요. 주말 오후는 자리 찾기 어려움(2023 후기)',
        '팁: 나무가 적어 시야가 트여 아이 찾기·놀이하기 좋음(2023 후기). 그늘막 외 돗자리·텐트 설치 불가. 강풍 날엔 체감이 크게 떨어지므로 오늘(토, 풍속 17km/h)은 짧게',
        '출처: 마루공원 Kakao/Google 조회, 2023 네이버 블로그 후기(시설·주차비 — 변동 가능)'
      ]
    },
    {
      id: 'daemosan-jarakgil', cat: 'walk', name: '대모산 자락길 (무장애 나눔길)', sub: '산책로 · 유모차 OK',
      area: '일원동', courses: [1, 4],
      rating: null, reviews: null,
      hours: '미확인', closed: '',
      addr: '서울 강남구 일원동 산 52-14 일대 · 입구: 일원장미공원(일원동 732-4, 37.4808, 127.0808) / 한솔근린공원(광평로10길 14-17)',
      reach: '집에서 도보 28분 / 1.6km (Kakao; 일원장미공원·대모산 도시자연공원 등산로 입구 둘 다 같은 곳, 37.4806, 127.0810)',
      maps: [
        { label: '지도 열기 ↗', url: 'https://place.map.kakao.com/8060885' },
        { label: 'Google 지도 ↗', url: 'https://maps.google.com/?cid=12027931106210974304' }
      ],
      tags: ['stroller', 'kids'],
      tips: [
        '2025년 조성된 데크길, 4구간, 점자블록. 일원장미공원 쪽 엘리베이터 → 유모차·휠체어 진입 가능',
        '길이·시간: 블로그 기준 약 1.3km(왕복 2.6km), 40분 안팎. 강남구 소개: 4구간, 2구간 옆 숲속야생화원(1만 2,000㎡), 4구간 인접 일원장미어린이공원(놀이기구·체육시설) → 아이와 낮에 멈춰서 놀기 좋음',
        '화장실: 일원장미공원 개방화장실(광평로10길 28) · 주차: 입구 주차장 협소 → 주말엔 대중교통/일원역 공영주차장 권장(블로그)',
        '주의: 겨울 데크는 그늘·얼음 가능, 미끄럼 주의. 너구리 출몰 안내판 있음(블로그)',
        '출처: 강남구 생활잡지(2026) · 서울시 길 페이지(대모산 숲길) · 2025 블로그'
      ]
    },
    {
      id: 'daemosan-peak', cat: 'walk', name: '대모산 정상 (등산로)', sub: '등산로 · 유모차 불가',
      area: '일원동', courses: [1, 4],
      rating: null, reviews: null,
      hours: '미확인', closed: '',
      addr: '대모산 도시자연공원 등산로 입구(일원동 739-2)',
      reach: '집 → 대모산 등산로 입구(일원장미공원) 도보 28분 / 1.6km',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=12027931106210974304' }],
      tags: [],
      tips: [
        '대모산 도시자연공원 등산로 입구(일원동 739-2)에서 정상까지 성인 왕복 약 1시간(오르막 30분, 블로그)',
        '서울시 안내 "대모산 숲길" 1.6km / 50분 / 초급(중산고 옆 입구 기준). 유모차·휠체어 불가, 식수대·매점·별도 주차장 없음',
        '러닝(코스 4): 정상까지 약 30분(성인, 블로그·2021) — 내려올 때 무릎 보호. 자락길(무장애 데크 1.3km)은 완만해서 회복 걷기용'
      ]
    },
    {
      id: 'yangjaecheon', cat: 'walk', name: '양재천산책길', sub: '하천 산책로 · 유모차·휠체어 OK (평지)',
      area: '개포동', courses: [2, 4],
      rating: null, reviews: null,
      hours: '이용시간 제한 없음 (서울시 안내)', closed: '',
      addr: '서울 강남구 개포동 648 (영동6교 옆 · 37.4917, 127.0701)',
      reach: '집에서 도보 31분 / 1.9km',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=10179071964827552938' }],
      tags: ['stroller', 'kids', 'sunday'],
      bridges: [
        { name: '영동6교', addr: '개포동 648', url: 'https://place.map.kakao.com/8001843' },
        { name: '영동5교', addr: '개포동 648-1', url: 'https://place.map.kakao.com/8001842' },
        { name: '영동4교', addr: '대치동 504-2', url: 'https://place.map.kakao.com/10641703' },
        { name: '영동2교', addr: '서초구 양재동 99-5', url: 'https://place.map.kakao.com/8009270' }
      ],
      tips: [
        '강남구 양재천 산책로는 3단 구조(수변 자전거길 · 중단 · 상단 둑길)이고 서울시 안내상 유모차·휠체어 이용 가능, 초급 난이도. 평지라 28개월 유모차 밀기 좋다. 단 반려견 출입 불가(서울시 안내)',
        '서울둘레길 "강남구 양재천" 코스: 총 7.8km / 약 2시간 / 초급 · 이용시간 제한 없음 · 주차장 없음 · 유모차·휠체어 이용 가능 · 반려견 출입 불가',
        '화장실: 이동식 — 영동2·3·4·6교 / 고정식 — 학여울공원, 출발마당, 탄천·양재천방문자센터',
        '볼거리: 메타세쿼이아 길(영동2~6교 약 3km, 2023 블로그), 밀리미 다리(핑크뮬리), 벼농사학습장(영동4~5교), 가로공원 물레방아(영동6교~대치교), 은행나무길, 감나무길, 징검다리, 맨발 황톳길',
        '진입: 3호선 학여울역 1번 출구 → 대치교 방향(서울시 안내) / 분당선 개포동역 2·3번 출구 → 약 100m(서울 미디어허브)',
        '겨울 팁: 양재천은 바람 길목 + 하천 그늘이라 체감이 더 낮다. 상단 둑길(양재천길)이 햇볕이 잘 들어 오늘처럼 -6°C인 날에 낫다. 유모차는 상단길·데크 구간으로. 화장실은 영동4·6교 이동식, 학여울공원 고정식 — 미리 들르기'
      ]
    },
    {
      id: 'seokchon-lake', cat: 'walk', name: '석촌호수공원', sub: '호수 산책 · 둘레 2.5km',
      area: '송파구 잠실', courses: [3],
      rating: 4.5, reviews: 5177,
      hours: '24시간', closed: '',
      addr: '송파구 송파나루길 206',
      reach: '잠실역 2·3번 출구에서 도보 약 5분',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=13750433432067094988' }],
      tags: ['sunday'],
      tips: [
        '둘레 약 2.5km(서호 약 1.2km·동호 약 1.3km, 블로그 수치), 한 바퀴 40~60분',
        '평지지만 전 구간 무장애는 아님(현장 안내)',
        '코스 3 동선: 해 질 녘 한 바퀴 — 눈·한파면 생략하고 호수 카페에서 커피'
      ]
    },
    {
      id: 'lotte-aquarium', cat: 'walk', name: '롯데월드 아쿠아리움', sub: '수족관 · 실내',
      area: '송파구 잠실', courses: [3],
      rating: 4.3, reviews: 17707,
      hours: '월~목 10:00~20:00 / 금~일 10:00~22:00 · 입장 마감 영업 종료 1시간 전 (2026-10 공식 기준)', closed: '',
      addr: '송파구 올림픽로 300 롯데월드몰 지하 1~2층',
      reach: '잠실역 1·2·10·11번 출구 → 에비뉴엘·롯데월드몰 지하 직결(지하 연결 통로로 유모차 이동 가능)',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/25974806' }],
      phone: '1661-2000',
      tags: ['stroller', 'sunday', 'indoor', 'kids'],
      tips: [
        '요금(2026-07-17 인상): 어른·청소년 37,000원 / 어린이(36개월~12세) 33,000원 · 36개월 미만 무료(생년월일 증빙 지참) → 28개월 첫째는 무료',
        '아쿠아리움+서울스카이 패키지 62,000/56,000원(매표소 우대 51,000/46,000, ~12/31) · 홈페이지 회원 온라인 예매 6,000원 할인',
        '생태설명회(2026-10 기준): 바다사자 10:30·14:30, 카피바라 11:00·15:00, 펭귄 12:00·16:00, 수달 14:00 → 확인 필요(시간표 변동 가능)',
        '유모차 대여 여부는 미확인 → 홈페이지 확인'
      ]
    },
    {
      id: 'seoul-sky', cat: 'walk', name: '서울스카이', sub: '전망대 · 실내 (117~123층)',
      area: '송파구 잠실', courses: [3],
      rating: 4.6, reviews: 6794,
      hours: '일~목 10:30~22:00 / 금·토 10:30~23:00 · 마감 1시간 전 (2026-10 기준)', closed: '',
      addr: '롯데월드타워 117~123층 (매표·입구: 롯데월드몰 엔터테인먼트동 지하 1층)',
      reach: '잠실역 1·2·10·11번 출구 → 롯데월드몰 지하 직결',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/680691609' }],
      tags: ['sunday', 'indoor'],
      tips: [
        '요금: 어른 33,000원 / 소인(36개월~12세) 29,000원 · 36개월 미만 무료(증빙) · 12/31까지 매표소 우대·다인권 등 이벤트 있음 → 방문 전 공식 확인',
        '유모차·캐리어·삼각대 반입 불가 (공식 안내, 2026-10 기준)',
        '한파·눈 날엔 뷰가 흐릴 수 있음. 맑은 날 오후 늦게(일몰 17:19) 올라가면 낮·야경을 한 번에'
      ]
    },

    /* ─────────────── 맛집 (19) ─────────────── */
    {
      id: 'siol-don', cat: 'food', name: '시올돈 일원점', sub: '숙성 돈카츠',
      area: '일원동', courses: [1],
      rating: 4.9, reviews: 308,
      hours: '월~토 11:00~14:30 · 17:00~20:00', closed: '일요일 휴무', sundayClosed: true,
      price: '등심카츠정식 12,900원 · 안심·특등심 14,900원 · 모듬 15,900원 · 가츠동 11,900원 · 카레우동 9,000원 · 냉모밀 8,000원 (2026-05~10 리뷰 기준, 키오스크 주문)',
      addr: '일원로9길 12 1층(일원동 687-5)',
      reach: '대모산 자락길(일원장미공원)에서 도보 20분 / 1.4km',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=1103703690244945090' }],
      phone: '02-3411-1993',
      tags: ['indoor', 'kids'],
      tips: [
        '정식에 어묵국·밥이 나오고 우동·냉모밀(8,000~9,000원)이 있어 28개월과 나눠 먹기 무난(메뉴 구성 기준)',
        '유아의자 유무는 미확인',
        '점심 피크(12:00~13:00)는 피하고 11:00 오픈 직후나 13:30 이후'
      ]
    },
    {
      id: 'seopyeong', cat: 'food', name: '서평기사식당', sub: '식당 · 이른 아침 OK',
      area: '일원동', courses: [1],
      rating: 3.9, reviews: 463,
      hours: '05:30~21:00', closed: '일요일 휴무', sundayClosed: true,
      price: '저렴(Google) · 이른 아침 OK',
      addr: '일원동 624-4',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=790347671671508915' }],
      tags: ['indoor', 'kids']
    },
    {
      id: 'masinneun-donkatsu', cat: 'food', name: '맛있는!! 돈까스', sub: '돈까스',
      area: '개포동 (마루공원 주차장 건너편)', courses: [1],
      rating: 4.3, reviews: 224,
      hours: '10:00~20:00', closed: '일요일 휴무', sundayClosed: true,
      price: '저렴 · 파돈까스·청량돈까스 언급(2023)',
      addr: '개포로 638 (마루공원 주차장 건너편)',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/17008503' }],
      tags: ['indoor', 'kids']
    },
    {
      id: 'sushiryu', cat: 'food', name: '스시류 일원본점', sub: '스시',
      area: '일원동', courses: [1, 4],
      rating: 4.3, reviews: 360,
      hours: '11:00~22:00 매일', closed: '',
      price: '중간대(Google) · 코스 4 저녁(스시)',
      addr: '일원동 683',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=2045729322529110524' }],
      tags: ['indoor', 'kids', 'sunday']
    },
    {
      id: 'bokdaegam', cat: 'food', name: '복대감 강남 일원동점', sub: '식당 · 저녁 데이트',
      area: '일원동', courses: [1, 4],
      rating: 4.1, reviews: 155,
      hours: '11:00~21:00 매일', closed: '',
      price: '비싼 편(Google) · 저녁 데이트용',
      addr: '일원동 666-9',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=14164777388604406493' }],
      tags: ['indoor', 'kids', 'sunday']
    },
    {
      id: 'ileon-jumeokgogi', cat: 'food', name: '일언 주먹고기', sub: '고기',
      area: '일원동', courses: [1],
      rating: 4.8, reviews: 40,
      hours: '미확인', closed: '',
      price: '비싼 편(Google)',
      addr: '일원로 24 1층',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=7625249755563447546' }],
      tags: ['indoor', 'kids']
    },
    {
      id: 'daemosan-kalguksu', cat: 'food', name: '대모산 칼국수', sub: '칼국수',
      area: '일원동', courses: [1],
      rating: 4.2, reviews: 185,
      hours: '11:00~21:00', closed: '일요일 휴무', sundayClosed: true,
      price: '저렴',
      addr: '강남구 푸른아파트 상가 지하 1동',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=9682800664625819515' }],
      phone: '02-594-1800',
      tags: ['indoor', 'kids']
    },
    {
      id: 'sinuiju-sundae', cat: 'food', name: '신의주찹쌀순대', sub: '순대',
      area: '일원동', courses: [1],
      rating: null, reviews: null,
      hours: '미확인', closed: '',
      price: '순대',
      addr: '양재대로27길 6',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/16080144' }],
      tags: ['indoor', 'kids']
    },
    {
      id: 'grotazigante', cat: 'food', name: '그로타지간테', sub: '양식 · 파스타 (방문 전 지도 확인 권장)',
      area: '일원동', courses: [1],
      rating: null, reviews: null,
      hours: '미확인', closed: '',
      price: '양식',
      addr: '양재대로33길 22',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1797516622' }],
      tags: ['indoor', 'kids']
    },
    {
      id: 'signature-375', cat: 'food', name: '37.5 시그니처 개포점', sub: '브런치·다이닝 (17층)',
      area: '개포동', courses: [2, 4],
      rating: 4.7, reviews: 13,
      hours: '매일 09:30~21:00 · 브레이크 16:00~17:00 · 라스트오더 20:00', closed: '',
      price: '정동 미국식 브런치 19,900원 · 시그니처 명란(몽블랑 명란 크림) 파스타 19,900원 · 로제 비프 리조또 19,900원 · 고르곤졸라 피자 (2025-12~2026-10 블로그)',
      addr: '개포로 504 메트하임 17층',
      reach: '양재천산책길에서 도보 9분 / 0.5km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/634987874' }],
      phone: '02-511-3705',
      tags: ['indoor', 'kids', 'sunday'],
      tips: [
        '아기의자·유아식기 구비(2026-10 블로그)',
        '캐치테이블 예약',
        '주차: 블로그마다 1시간/2시간 무료로 다름 → 확인 필요',
        '뷰는 블로그 평이 갈림(2025-12)'
      ]
    },
    {
      id: 'millan-guksu', cat: 'food', name: '밀란국수 (개포본점)', sub: '국수',
      area: '개포동', courses: [2],
      rating: 4.4, reviews: 971,
      hours: '매일 10:40~15:30 · 17:00~21:10', closed: '',
      price: '저렴',
      addr: '개포로28길 4 (개포동 1215)',
      reach: '영동2교에서 도보 ~0.5km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/9011542' }],
      phone: '02-574-3216',
      tags: ['indoor', 'sunday']
    },
    {
      id: 'ppalgan-odeng', cat: 'food', name: '빨간오뎅 부산어묵 개포점', sub: '분식',
      area: '개포동', courses: [2],
      rating: 4.2, reviews: 395,
      hours: '매일 11:30~22:30', closed: '',
      price: '저렴 · 분식(아이와 한 끼)',
      addr: '개포로82길 13-11',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1357503918' }],
      tags: ['indoor', 'sunday', 'kids']
    },
    {
      id: 'yeongdong-olbaengi', cat: 'food', name: '영동올뱅이집', sub: '식당',
      area: '개포동', courses: [2],
      rating: 4.4, reviews: 457,
      hours: '화~일 10:00~21:30 (월 표기 확인 필요)', closed: '',
      price: '저렴',
      addr: '개포로22길 16',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=9044926885752062061' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'riae', cat: 'food', name: '리애 돈카츠 개포점', sub: '일식 돈카츠 (지리산 숙성육)',
      area: '개포동', courses: [2],
      rating: 4.6, reviews: 294,
      hours: '화~일 11:00~15:00 · 17:00~20:30', closed: '월요일 휴무',
      price: '저렴',
      addr: '개포동 171',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=7114759781279346470' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'rapino', cat: 'food', name: '라피노', sub: '식당',
      area: '개포동', courses: [2],
      rating: 4.5, reviews: 92,
      hours: '11:00~15:00 · 17:00~22:00', closed: '일요일 휴무', sundayClosed: true,
      price: '중간대',
      addr: '개포동 1205-5 1층',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=804678267588371236' }],
      tags: ['indoor']
    },
    {
      id: 'ssamssamssam', cat: 'food', name: '쌤쌤쌤 롯데월드몰점', sub: '스테이크·파스타 (롯데월드몰 5층)',
      area: '잠실(송파)', courses: [3],
      rating: 4.9, reviews: 10021,
      hours: '토·일 10:30~22:00 (라스트오더 21:00) · 평일은 Google 기준 10:30~15:00·17:00~22:00 브레이크 — 매장 확인 필요', closed: '',
      price: '스레파 스테이크 46,000 · 단호박 뇨끼 23,000 · 잠봉뵈르 파스타 26,000 · 미서부 클래식 라자냐 26,000 · 콘치즈볼 11,000 (2026-08 정리)',
      addr: '올림픽로 300 롯데월드몰 5층(롯데시네마 옆)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=8307407144381359320' }],
      phone: '0507-1433-4540',
      tags: ['indoor', 'kids', 'sunday'],
      tips: [
        '유아의자 있음',
        '주말 예약 불가·현장 대기 → 오픈 직후 노림'
      ]
    },
    {
      id: 'dintaifung', cat: 'food', name: '딘타이펑 롯데월드몰점', sub: '딤섬 (롯데월드몰 6층)',
      area: '잠실(송파)', courses: [3],
      rating: 4.6, reviews: 473,
      hours: '매일 10:30~22:00', closed: '',
      price: '비싼 편(Google) · 아이와 먹기 무난한 딤섬',
      addr: '롯데월드몰 6층',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=7944758470067200451' }],
      tags: ['indoor', 'kids', 'sunday']
    },
    {
      id: 'delifestyle-kitchen', cat: 'food', name: '디라이프스타일키친 롯데월드몰점', sub: '다이닝 (롯데월드몰 5층)',
      area: '잠실(송파)', courses: [3],
      rating: 4.6, reviews: 313,
      hours: '매일 10:30~22:00', closed: '',
      price: '비싼 편',
      addr: '롯데월드몰 5층',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=6788005596751852629' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'jingawa', cat: 'food', name: '진가와 롯데월드몰점', sub: '다이닝 (롯데월드몰 6층)',
      area: '잠실(송파)', courses: [3],
      rating: 4.5, reviews: 257,
      hours: '매일 10:30~22:00', closed: '',
      price: '비싼 편',
      addr: '롯데월드몰 6층',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=11192283858905133704' }],
      tags: ['indoor', 'sunday']
    },

    /* ─────────────── 카페 (24) ─────────────── */
    {
      id: 'cafe-alchemy', cat: 'cafe', name: '카페알케미', sub: '카페',
      area: '일원동', courses: [1, 4],
      rating: 4.5, reviews: 201,
      hours: '월~금 11:00~21:30 / 토·일 12:00~21:00', closed: '',
      price: '저렴 · 인스타 @kafe_alchemy',
      addr: '양재대로53길 7',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1438661188' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'cafe-inthemood', cat: 'cafe', name: '카페 인더무드 일원', sub: '카페',
      area: '일원동', courses: [1, 4],
      rating: 4.1, reviews: 57,
      hours: '화~일 10:30~22:00', closed: '월요일 휴무',
      price: '저렴 · 늦게까지',
      addr: '일원로5길 10',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=5874744380662989369' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'ploon', cat: 'cafe', name: '플룬', sub: '카페',
      area: '일원동', courses: [1],
      rating: 4.4, reviews: 15,
      hours: '매일 12:00~21:30 (일 ~20:00)', closed: '',
      price: '저렴',
      addr: '일원로5길 7',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=3649452151021773921' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'dongyang-teahouse', cat: 'cafe', name: '동양찻집 강남일원점', sub: '전통찻집',
      area: '일원동', courses: [1, 4],
      rating: null, reviews: null,
      hours: '미확인', closed: '',
      price: '전통차',
      addr: '개포로140길 14',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/963654691' }],
      phone: '02-451-4661',
      tags: ['indoor']
    },
    {
      id: 'tea-watercolor', cat: 'cafe', name: '티의수채화', sub: '차 카페',
      area: '일원동', courses: [1],
      rating: null, reviews: null,
      hours: '미확인', closed: '',
      price: '차 카페',
      addr: '일원로 53',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/540877577' }],
      tags: ['indoor']
    },
    {
      id: 'paul-bassett-ilwon', cat: 'cafe', name: '폴 바셋 일원역점', sub: '커피 체인',
      area: '일원동', courses: [1],
      rating: 4.2, reviews: 572,
      hours: '월~금 07:00~22:00 / 주말 08:00~22:00', closed: '',
      price: '체인 · 좌석 넓음',
      addr: '일원로 115',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=14073368685044507331' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'lowide', cat: 'cafe', name: '로와이드 일원 (LOWIDE)', sub: '카페',
      area: '일원동', courses: [1],
      rating: 5.0, reviews: 4,
      hours: '매일 09:00~18:00 (토 ~17:00)', closed: '',
      price: '중간대',
      addr: '일원로 120 샘터마을아파트 후문 상가',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=10574363810845643970' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'hachitachi', cat: 'cafe', name: '하치타치', sub: '브런치 · 밴쿠버 감성',
      area: '일원동', courses: [1, 4],
      rating: 4.6, reviews: 44,
      hours: '월 09:00~15:00 · 토·일 09:00~14:00 (라스트오더 1시간 전)', closed: '화요일 휴무',
      price: '훈제연어 에그베네딕트 19,500 · 샥슈카 19,500 · 생면 라자냐 22,500 · 프렌치토스트 17,000 · 치즈케이크 9,000 · 런던포그 6,500 (식신·다이닝코드) · 15,500~22,500원',
      addr: '일원로3길 79(일원동 636-13)',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1819103253' }],
      phone: '0507-1367-2684',
      tags: ['indoor', 'sunday'],
      tips: [
        '주차 없음 → 일원에코파크 탄천2호 공영노외주차장',
        '웨이팅 있음(오픈런) · 코스 4 추천: 토요일 10:30 오픈 직후'
      ]
    },
    {
      id: 'minimale-bakery', cat: 'cafe', name: '미니말레 베이커리&커피 바 개포점', sub: '베이커리·커피',
      area: '개포동', courses: [2],
      rating: 5.0, reviews: 20,
      hours: '매일 07:30~18:00 (주말 08:00~)', closed: '',
      price: '저렴 · 베이커리',
      addr: '개포로22길 43',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=5895281142117216899' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'glyn-coffee', cat: 'cafe', name: '글린커피 (Glyn.)', sub: '카페',
      area: '개포동', courses: [2],
      rating: 4.5, reviews: 59,
      hours: '월~목 09:30~17:30 · 금·토 11:00~18:00', closed: '일요일 휴무', sundayClosed: true,
      price: '저렴',
      addr: '개포로21길 7 1층',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=12540711418923224794' }],
      tags: ['indoor']
    },
    {
      id: 'accept-coffee', cat: 'cafe', name: '억셉트커피 양재점', sub: '카페',
      area: '개포동', courses: [2],
      rating: 4.7, reviews: 31,
      hours: '평일 08:00~18:00', closed: '토·일 휴무', sundayClosed: true,
      price: '저렴 → 주말엔 가지 말 것',
      addr: '개포4동 1187-4',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=5150474991633595229' }],
      tags: ['indoor']
    },
    {
      id: 'terredcafe-yangjae', cat: 'cafe', name: '떼르드카페 양재점', sub: '카페 · 양재천 변',
      area: '서초구 양재동', courses: [2, 4],
      rating: 4.4, reviews: 99,
      hours: '매일 09:00~19:00 (주말 ~20:00)', closed: '',
      price: '저렴 · 양재천 변',
      addr: '서초구 양재천로 111',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=17403071345411824357' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'cafe-moho', cat: 'cafe', name: '카페 모호', sub: '카페',
      area: '서초구 양재동', courses: [2],
      rating: 4.5, reviews: 106,
      hours: '평일 08:00~17:00 · 주말 08:00~19:00', closed: '',
      price: '저렴',
      addr: '서초구 양재천로7길 1',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=15186853223938577704' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'second-breath', cat: 'cafe', name: '세컨브레스', sub: '카페',
      area: '서초구 양재동', courses: [2],
      rating: 4.1, reviews: 258,
      hours: '매일 10:00~24:00', closed: '',
      price: '저렴',
      addr: '서초구 양재천로 95-2',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=13449634384459347673' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'bryans-coffee', cat: 'cafe', name: '브라이언스커피 본점 (도곡)', sub: '카페',
      area: '도곡동', courses: [2],
      rating: 4.2, reviews: 706,
      hours: '매일 09:00~22:00', closed: '',
      price: '중간대',
      addr: '논현로26길 46',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=4678834888059154342' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'simjae-dogok', cat: 'cafe', name: '심재 도곡', sub: '카페 · 도곡',
      area: '도곡동', courses: [2, 4],
      rating: 4.3, reviews: 109,
      hours: '평일 08:00~23:00 / 주말 10:00~23:00', closed: '',
      price: '중간대',
      addr: '논현로28길 34',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=15566726929143459215' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'roomservice301', cat: 'cafe', name: '룸서비스301', sub: '도곡 다이닝',
      area: '도곡동', courses: [2, 4],
      rating: 4.3, reviews: 108,
      hours: '화~목 12:00~20:00 · 금~일 12:00~21:00', closed: '월요일 휴무',
      price: '중간대',
      addr: '도곡동 454-10 3층',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=8177490455809448270' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'cafe-bimil', cat: 'cafe', name: '카페비밀', sub: '카페',
      area: '도곡동', courses: [2],
      rating: 4.5, reviews: 68,
      hours: '매일 09:00~22:00', closed: '',
      price: '중간대',
      addr: '논현로26길 30-8',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=4397664105793172203' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'cafe-drawing', cat: 'cafe', name: '카페드로잉 석촌호수점', sub: '브런치 카페',
      area: '송파구 잠실', courses: [3],
      rating: 4.7, reviews: 482,
      hours: '매일 09:30~23:30 (라스트오더 23:00)', closed: '',
      price: '브런치 21,900원대 · 아메리카노 5,900원 (2026-08 블로그)',
      addr: '석촌호수로 258 잠실아르누보팰리스 1층 105호',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=5327346516937710564' }],
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '유아의자·예약 가능',
        '건물 지하주차 2시간 무료(블로그)',
        '1층이라 앉으면 호수뷰는 거의 안 보임(블로그)',
        '9:30~10:00 얼리버드 50% 쿠폰 이벤트(2026-08 기준, 변동 가능)'
      ]
    },
    {
      id: 'cafe-cinnamon', cat: 'cafe', name: '카페시나몬', sub: '카페',
      area: '송파구 잠실', courses: [3],
      rating: 4.4, reviews: 76,
      hours: '매일 10:30~22:30 (금~일 ~23:00)', closed: '',
      price: '중간대',
      addr: '석촌호수로 258 101호',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=742028077217846837' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'wicker-park-west', cat: 'cafe', name: '위커파크 웨스트', sub: '카페',
      area: '송파구 잠실', courses: [3],
      rating: 4.0, reviews: 90,
      hours: '09:00~17:00 (주말 ~19:00)', closed: '',
      price: '중간대',
      addr: '석촌호수로 230',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=16387784905417461723' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'cafe-eclipse', cat: 'cafe', name: '카페 이클립스', sub: '카페',
      area: '송파구 석촌동', courses: [3],
      rating: 4.3, reviews: 154,
      hours: '11:00~22:00', closed: '',
      price: '저렴',
      addr: '석촌동 172-24 2층',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=719173302042979083' }],
      tags: ['indoor', 'sunday']
    },
    {
      id: 'angel-in-us-seokchon', cat: 'cafe', name: '엔제리너스 석촌호수DI점', sub: '커피 체인',
      area: '송파구 잠실', courses: [3],
      rating: null, reviews: null,
      hours: '미확인', closed: '',
      price: '',
      addr: '',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/21547548' }],
      tags: ['indoor']
    },
    {
      id: 'twosome-seokchon', cat: 'cafe', name: '투썸플레이스 석촌호수점', sub: '커피 체인',
      area: '송파구 잠실', courses: [3],
      rating: null, reviews: null,
      hours: '미확인', closed: '',
      price: '',
      addr: '',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/15747233' }],
      tags: ['indoor']
    },
    /* ─────────────── 1차 확장 (2026-12-28): 코스 5~7 + 학여울 카페 (32곳) ─────────────── */

    /* ── 코스 5: 수서역·탄천·광평로 (9곳) ── */
    {
      id: 'ilwon-ecopark', cat: 'walk', name: '일원에코파크', sub: '공원 · 온실 식물원·연못',
      area: '일원동', courses: [5],
      rating: 4.3, reviews: 646,
      hours: '24시간 (상시 개방)', closed: '',
      addr: '서울 강남구 일원동 4-12 (탄천물재생센터 상부)',
      reach: '집에서 도보 20분 / 1.3km (Kakao)',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/16559446' }],
      phone: '02-3410-9815',
      tags: ['stroller', 'sunday', 'kids'],
      tips: [
        '탄천물재생센터 상부를 복개해 2017년 개장한 근린공원 — 온실 식물원(열대식물·수경재배·다육식물), 연못, 초화원, 풋살장·족구장·체력단련시설(한국관광공사·서울시 안내)',
        '산책길이 평탄해 유모차 밀기 편하고, 온실은 실내라 날씨가 궂은 날에도 볼 수 있음(한국관광공사)',
        '쉬는 날 연중무휴 · 상시 개방 · 주차 가능(공개 관광정보). 예약·문의는 2017 서울시 보도 기준 02-3410-9738 → 현행 확인 필요',
        '출처: Kakao Map·Google Maps 2026-12-28 조회 · 한국관광공사 2017 보도'
      ]
    },
    {
      id: 'tancheon-eoulrim', cat: 'walk', name: '탄천어울림공원', sub: '탄천변 공원 · 산책로 연결',
      area: '수서동', courses: [5],
      rating: 4.3, reviews: 26,
      hours: '미확인', closed: '',
      addr: '서울 강남구 수서동 722',
      reach: '집에서 도보 40분 / 2.6km · 수서역에서 도보 11분 / 0.7km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/669072391' }],
      tags: ['stroller', 'sunday', 'kids'],
      tips: [
        '탄천 변 공원(수서동 722) — 광평교 남단·탄천 상류 진출입로로 산책로와 연결(Kakao Map)',
        '개방화장실: 탄천공원 개방화장실(수서동 722) — Kakao Map 등록',
        '이용시간은 지도에 안내가 없어 미확인 → 현장 안내판 확인',
        '출처: Kakao Map·Google Maps 2026-12-28 조회'
      ]
    },
    {
      id: 'cheonggukjang-boribap-suseo', cat: 'food', name: '청국장과보리밥 수서점', sub: '한식 · 청국장·보리밥',
      area: '수서동', courses: [5],
      rating: 4.0, reviews: 976,
      hours: '매일 11:00~21:00', closed: '',
      price: '저렴(Google) · 청국장·보리밥',
      addr: '광평로46길 5-5 (수서동 450-4)',
      reach: '수서역에서 도보 5분 / 0.3km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/12958719' }],
      phone: '02-3414-3313',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '매일 11:00~21:00 (Google Maps) · 수서역에서 도보 5분 / 0.3km',
        '가게 주차장이 따로 등록돼 있음 — Kakao Map 수서점 주차장(광평로46길 5-5)',
        '대표 메뉴·가격은 미확인 → 매장 메뉴판 확인'
      ]
    },
    {
      id: 'hyomiyeok-suseo', cat: 'food', name: '효미역 수서점', sub: '한식 · 미역국 전문',
      area: '수서동', courses: [5],
      rating: 4.0, reviews: 446,
      hours: '매일 09:00~22:00', closed: '',
      price: '가자미미역국 13,000~14,000원 · 소고기미역국 14,000~15,000원 · 활전복 가자미 미역국 18,000원 · 깻잎전 13,000~14,000원 (2026-11~12 메뉴 페이지 기준, 표기 차이 있음)',
      addr: '광평로 240',
      reach: '수서역에서 도보 5분 / 0.3km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1357490959' }],
      phone: '02-3412-3392',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '미역국 전문 — 가자미·전복·소고기 미역국, 깻잎전, 비빔밥 (GAJA SEOUL·메뉴 집계 2026-11~12)',
        '영업시간: Google Maps 09:00~22:00 / 브랜드 홈페이지는 평일 09:00~21:00·주말 08:00~22:00 → 방문 전 확인',
        '아침 9시부터 문을 열어 이른 산책 뒤 점심으로 좋음'
      ]
    },
    {
      id: 'seumi-sikdang', cat: 'food', name: '스미식당', sub: '일식',
      area: '수서동', courses: [5],
      rating: 4.3, reviews: 59,
      hours: '월~금 11:00~15:00 · 17:00~21:00 / 토 11:00~15:00', closed: '일요일 휴무', sundayClosed: true,
      price: '저렴(Google)',
      addr: '밤고개로1길 10',
      reach: '수서역에서 도보 2분 / 0.1km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/147400097' }],
      phone: '070-7755-0909',
      tags: ['indoor', 'kids'],
      tips: [
        '일요일 휴무 · 토요일은 점심만(11:00~15:00) — Google Maps',
        '수서역 바로 앞(도보 2분 / 0.1km) · 대표 메뉴·가격은 미확인'
      ]
    },
    {
      id: 'plating-suseo', cat: 'food', name: '플레이팅 수서역사점', sub: '푸드코트 · 수서역사 지하1층',
      area: '수서동', courses: [5],
      rating: 4.8, reviews: 114,
      hours: '매일 06:00~21:00', closed: '',
      price: '중간대(Google) · 아침 06:00 오픈',
      addr: '밤고개로 99 지하 1층 SB15호 (수서역사)',
      reach: '수서역에서 도보 7분 / 0.4km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1702030972' }],
      phone: '02-459-9681',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '매일 06:00~21:00 — 아침 일찍 나설 때 문 여는 곳(Google Maps)',
        '수서역사 지하 1층 SB15호(Kakao Map) — 수서역 지하 공간 안이라 눈·비에 젖지 않음',
        '대표 메뉴·가격은 미확인'
      ]
    },
    {
      id: 'sbux-suseo-r', cat: 'cafe', name: '스타벅스 수서역R점', sub: '커피 체인',
      area: '수서동', courses: [5],
      rating: 4.2, reviews: 784,
      hours: '월~금 07:00~22:00 / 토·일 08:00~21:00', closed: '',
      price: '저렴(Google) · 스타벅스 체인',
      addr: '광평로 281',
      reach: '수서역에서 도보 3분 / 0.2km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/2140311573' }],
      phone: '1522-3232',
      tags: ['indoor', 'sunday'],
      tips: [
        '평일 07:00 오픈·주말 08:00 오픈(Google Maps) — 일요일 영업',
        '수서역 바로 앞(0.2km) — 탄천 러닝 후 들르기 좋은 거리'
      ]
    },
    {
      id: 'paul-bassett-suseo', cat: 'cafe', name: '폴 바셋 수서역점', sub: '커피 체인',
      area: '수서동', courses: [5],
      rating: 4.4, reviews: 16,
      hours: '월~금 07:30~21:00 / 토·일 08:00~21:00', closed: '',
      price: '저렴(Google) · 폴 바셋 체인',
      addr: '밤고개로1길 10',
      reach: '수서역에서 도보 2분 / 0.1km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1850172532' }],
      phone: '02-445-4730',
      tags: ['indoor', 'sunday']
    },
    {
      id: 'notime-for-you', cat: 'cafe', name: '노타임포유', sub: '카페',
      area: '수서동', courses: [5],
      rating: 4.4, reviews: 12,
      hours: '월~토 11:00~22:00 / 일 11:00~19:00', closed: '',
      price: '저렴(Google)',
      addr: '광평로46길 22',
      reach: '수서역에서 도보 8분 / 0.5km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1211121661' }],
      phone: '0503-7150-4549',
      tags: ['indoor', 'sunday'],
      tips: [
        '일요일은 19:00에 닫음(Google Maps)',
        '수서역에서 도보 8분 / 0.5km · 대표 메뉴·가격은 미확인'
      ]
    },
    {
      id: 'starbucks-hagyeoul', cat: 'cafe', name: '스타벅스 학여울역점', sub: '커피 체인 · 학여울역',
      area: '대치동(학여울역)', courses: [2, 5],
      rating: 4.1, reviews: 598,
      hours: '매일 07:00~22:00', closed: '',
      price: '저렴(Google) · 스타벅스 체인',
      addr: '영동대로 215',
      reach: '집에서 도보 38분 / 2.4km · 양재천(영동6교)에서 도보 16분 / 0.9km',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=17232186815720649193' }],
      phone: '1522-3232',
      tags: ['indoor', 'sunday'],
      tips: [
        '매일 07:00~22:00 — 일요일 영업(Google Maps)',
        '3호선 학여울역 인근 — 양재천·탄천이 만나는 합류부 쪽 러닝 후 들르기 좋음'
      ]
    },

    /* ── 코스 6: 삼성·코엑스·선정릉 (11곳) ── */
    {
      id: 'byeolmadan-library', cat: 'walk', name: '별마당 도서관', sub: '도서관 · 스타필드 코엑스몰 B1',
      area: '삼성동(코엑스)', courses: [6],
      rating: 4.6, reviews: 8275,
      hours: '매일 10:30~22:00', closed: '',
      addr: '영동대로 513 스타필드 코엑스몰 B1',
      reach: '삼성역에서 도보 10분 / 0.6km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/2104663194' }],
      phone: '02-6002-3031',
      tags: ['stroller', 'sunday', 'indoor', 'kids'],
      tips: [
        '매일 10:30~22:00 (Google Maps) — 스타필드 코엑스몰 B1, 무료로 드나드는 열린 도서관',
        '코엑스몰 지하 연결통로로 삼성역과 이어져 눈·비에 젖지 않고 이동',
        '출처: Kakao Map·Google Maps 2026-12-28 조회'
      ]
    },
    {
      id: 'coex-aquarium', cat: 'walk', name: '씨라이프 코엑스 아쿠아리움', sub: '수족관 · 실내',
      area: '삼성동(코엑스)', courses: [6],
      rating: 4.4, reviews: 12314,
      hours: '매일 10:00~20:00', closed: '',
      addr: '영동대로 513 (코엑스몰)',
      reach: '삼성역에서 도보 16분 / 1.1km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/12860036' }],
      phone: '02-700-7200',
      tags: ['stroller', 'sunday', 'indoor', 'kids'],
      tips: [
        '매일 10:00~20:00 (Google Maps, 2026-12-28 조회) — 입장 마감 시간·요금은 공식 홈페이지 확인',
        '유모차 대여 여부는 미확인 → 공식 홈페이지 확인',
        '실내 — 눈·한파 날 대안 코스의 중심'
      ]
    },
    {
      id: 'seolleung-jeongneung', cat: 'walk', name: '선릉과 정릉', sub: '조선 왕릉 · 산책',
      area: '삼성동', courses: [6],
      rating: 4.6, reviews: 904,
      hours: '화~일 06:00~21:00', closed: '월요일 휴무',
      addr: '선릉로100길 1',
      reach: '삼성역에서 도보 21분 / 1.3km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/26967382' }],
      phone: '02-568-1291',
      tags: ['sunday', 'kids'],
      tips: [
        '월요일 휴무 · 화~일 06:00~21:00 (Google Maps) — 일요일은 열려 있음',
        '입장료·해설 프로그램 시간은 미확인 → 궁능유적본부/현장 확인',
        '유모차 이용 가능 여부는 미확인'
      ]
    },
    {
      id: 'mutan-coex', cat: 'food', name: '무탄 코엑스점', sub: '중식 다이닝 (코엑스몰 B1)',
      area: '삼성동(코엑스)', courses: [6],
      rating: 4.9, reviews: 6864,
      hours: '월~금 11:00~21:30 / 토·일 11:30~22:00', closed: '',
      price: '스테이크 트러플 자장면 35,000원(하프 27,000원) · 대파 차돌짬뽕 35,000원(하프 27,000원) · 고추유린기 49,000원 · 마카롱 멘보샤(2P) 22,000원 (2026-10 메뉴 등록 기준)',
      addr: '영동대로 513 코엑스몰 B1 H121호',
      reach: '삼성역에서 도보 13분 / 0.8km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1772796561' }],
      phone: '02-551-7774',
      tags: ['indoor', 'sunday'],
      tips: [
        '코엑스몰 B1 차이니즈 다이닝 — 스테이크 트러플 자장면·대파 차돌짬뽕·고추유린기(식신·eatrank 2026-10)',
        '주말은 11:30 오픈(Google Maps) · 네이버 예약 페이지 운영(지도 링크 참고)',
        '메뉴 가격은 2026-10 등록 기준 → 변동 가능'
      ]
    },
    {
      id: 'ilsang-jeongwon-coex', cat: 'food', name: '일상정원 코엑스점', sub: '일식 · 스키야키·샤브샤브 (오크우드 별관 B2)',
      area: '삼성동(코엑스)', courses: [6],
      rating: 4.8, reviews: 797,
      hours: '매일 11:00~21:30', closed: '',
      price: '구름 스키야키(관서식) 21,400원 · 미소 샤브샤브(관동식) 18,400원 · 소유 모츠나베(규슈식) 21,400원 · 한우육회동 반상 19,900원 (2026-10~12 등록 기준)',
      addr: '봉은사로 524 오크우드 프리미어 호텔 코엑스 별관 지하 2층',
      reach: '삼성역에서 도보 17분 / 1.1km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/634815035' }],
      phone: '0507-1485-8070',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '1인 스키야키·샤브샤브·모츠나베 18,000~23,000원대(2026-10~12 등록)',
        '브레이크 타임 미확인 → 매장/지도 확인',
        '오크우드 프리미어 호텔 코엑스 별관 지하 2층'
      ]
    },
    {
      id: 'udook-samseong', cat: 'food', name: '우도옥', sub: '한식 · 한우 구이·곰탕',
      area: '삼성동', courses: [6],
      rating: 4.9, reviews: 375,
      hours: '매일 11:30~22:00', closed: '',
      price: '한우 곰탕 15,000원 · 한우 육회비빔밥 15,000원 · 평양식 물냉면 16,000원 · 한우 등심 41,000원(100g) (2026-10 등록 기준)',
      addr: '봉은사로82길 29',
      reach: '삼성역에서 도보 17분 / 1.1km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1296328572' }],
      phone: '02-555-1206',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '유아의자 있음 · 예약 가능(예약 페이지 안내, 2026-10)',
        '브레이크 15:00~16:30(2026-10 등록 정보) — Google Maps 영업시간은 11:30~22:00',
        '삼성중앙역 5번 출구 도보 4분(270m)'
      ]
    },
    {
      id: 'junghaejang-samseong', cat: 'food', name: '중앙해장', sub: '해장국 · 24시간',
      area: '대치동', courses: [6],
      rating: 4.3, reviews: 5792,
      hours: '화~토 24시간 · 월 11:00~24:00 · 일 00:00~20:30', closed: '',
      price: '저렴(Google) · 해장국',
      addr: '영동대로86길 17 (대치동)',
      reach: '삼성역에서 도보 5분 / 0.3km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/27531028' }],
      phone: '02-558-7905',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '화~토 24시간 · 일요일은 20:30까지 · 월요일은 11:00부터(Google Maps)',
        '삼성역에서 도보 5분 / 0.3km · 대표 메뉴·가격은 미확인'
      ]
    },
    {
      id: 'terarosa-coex', cat: 'cafe', name: '테라로사 코엑스점', sub: '커피',
      area: '삼성동(코엑스)', courses: [6],
      rating: 4.1, reviews: 941,
      hours: '매일 08:00~22:00', closed: '',
      price: '중간대(Google) · 테라로사 커피',
      addr: '영동대로 513 (코엑스몰)',
      reach: '삼성역에서 도보 10분 / 0.6km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/850635247' }],
      phone: '1668-2764',
      tags: ['indoor', 'sunday'],
      tips: [
        '매일 08:00~22:00 — 일요일 영업(Google Maps)',
        '코엑스몰 안 · 삼성역에서 도보 10분 / 0.6km'
      ]
    },
    {
      id: 'gabaedo-coex', cat: 'cafe', name: '가배도 코엑스점', sub: '카페',
      area: '삼성동(코엑스)', courses: [6],
      rating: 4.3, reviews: 161,
      hours: '매일 09:00~22:00', closed: '',
      price: '저렴(Google)',
      addr: '영동대로 513 (코엑스몰)',
      reach: '삼성역에서 도보 9분 / 0.6km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/114152703' }],
      phone: '02-6002-3542',
      tags: ['indoor', 'sunday'],
      tips: [
        '매일 09:00~22:00 — 일요일 영업(Google Maps)',
        '코엑스몰 안 · 삼성역에서 도보 9분 / 0.6km'
      ]
    },
    {
      id: 'tess-eotet', cat: 'cafe', name: '텟어텟', sub: '커피',
      area: '삼성동', courses: [6],
      rating: 4.9, reviews: 108,
      hours: '월~금 08:00~22:00 / 토·일 11:00~20:00', closed: '',
      price: '저렴(Google)',
      addr: '영동대로106길 9',
      reach: '삼성역에서 도보 11분 / 0.8km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1729476391' }],
      phone: '070-5180-0093',
      tags: ['indoor', 'sunday'],
      tips: [
        '평점 4.9(108) — 삼성동 골목 커피집(Google Maps)',
        '주말은 11:00 오픈·20:00 마감(Google Maps)'
      ]
    },
    {
      id: 'book-n-rest', cat: 'cafe', name: '북앤레스트', sub: '북카페',
      area: '삼성동', courses: [6],
      rating: 4.6, reviews: 101,
      hours: '월~금 09:30~21:00 / 토·일 12:00~20:00', closed: '',
      price: '저렴(Google) · 북카페',
      addr: '삼성로104길 22 예림빌딩 1층',
      reach: '삼성역에서 도보 15분 / 1.0km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/2017883438' }],
      phone: '02-3453-2356',
      tags: ['indoor', 'sunday'],
      tips: [
        '책 보며 쉬기 좋은 북카페 — 주말 12:00 오픈(Google Maps)',
        '삼성역에서 도보 15분 / 1.0km'
      ]
    },

    /* ── 코스 7: 올림픽공원·방이동·송리단길 (11곳) ── */
    {
      id: 'olympic-park', cat: 'walk', name: '올림픽공원', sub: '공원 · 산책·조깅 코스 5개',
      area: '송파구 방이동', courses: [7],
      rating: 4.6, reviews: 3072,
      hours: '매일 05:00~24:00', closed: '',
      addr: '올림픽로 424',
      reach: '몽촌토성역에서 도보 9분 / 0.6km · 올림픽공원역에서 도보 18분 / 1.2km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/8023565' }],
      phone: '02-410-1114',
      tags: ['stroller', 'sunday', 'kids'],
      tips: [
        '공식 산책·조깅 코스 5개: 호반의 길 1,302m · 토성의 길 2,210m · 추억의 길 3,350m · 연인의 길 4,290m · 젊음의 길(자전거 순환도로) 3,150m (올림픽공원 홈페이지)',
        '몽촌토성을 중심으로 43만 평 — 몽촌해자·88호수·잔디마당이 이어짐',
        '출처: 올림픽공원 홈페이지(ksponco.or.kr) · Kakao Map·Google Maps 2026-12-28 조회'
      ]
    },
    {
      id: 'mongchon-lake', cat: 'walk', name: '몽촌호 (올림픽공원 몽촌해자)', sub: '호수 산책 · 호반의 길 1.3km',
      area: '송파구 방이동', courses: [7],
      rating: 4.8, reviews: 13,
      hours: '매일 05:00~22:00', closed: '',
      addr: '송파구 위례성대로 51 (평화의광장)',
      reach: '몽촌토성역에서 도보 9분 / 0.6km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/18049553' }],
      tags: ['stroller', 'sunday', 'kids'],
      tips: [
        '몽촌해자 호수 — 공식 호반의 길 1,302m(평화의광장 → 곰말다리 → 소마미술관 → 평화의광장)',
        '평화의광장 수변무대 오른편 음수대, 세계평화의문 양편 화장실(run-pick 정리)',
        '출처: 올림픽공원 홈페이지 · Kakao Map·Google Maps 2026-12-28 조회'
      ]
    },
    {
      id: 'songridan-gil', cat: 'walk', name: '송리단길', sub: '카페·맛집 거리',
      area: '송파동', courses: [7],
      rating: 4.1, reviews: 123,
      hours: '미확인', closed: '',
      addr: '송파구 백제고분로43길 23 일대',
      reach: '몽촌토성역에서 도보 22분 / 1.4km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/540607897' }],
      tags: ['sunday', 'kids'],
      tips: [
        '송파동 골목 상권 — 카페·식당이 늘어선 거리(Google Maps 4.1/123)',
        '오쿠쿠베이커리·리프커피바 등이 이 일대'
      ]
    },
    {
      id: 'cheongwaok', cat: 'food', name: '청와옥 본점', sub: '순대국 · 편백정식',
      area: '송파구 방이동', courses: [7],
      rating: 4.3, reviews: 2019,
      hours: '매일 08:00~22:00', closed: '',
      price: '순대국밥 11,000원 · 얼큰 순대국밥 12,000원 · 편백정식 16,000원 · 어린이국수 5,000원 (2026-10~12 등록 기준)',
      addr: '위례성대로 48 반도빌딩 1층',
      reach: '한성백제역 3번 출구에서 도보 1~2분(89m) · 몽촌토성역에서 도보 10분 / 0.6km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1677426767' }],
      phone: '02-416-3456',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '8가지 한약재 육수 순대국밥 · 편백정식(순대·수육 찜) — 고기만/순대만 선택 가능(2026-12 정리)',
        '식사 시간대 테이블링 원격 줄서기 있음(2026-12) · 주차·발렛 있음(2026-01 방문기)',
        '가격은 2026-10~12 등록 기준 → 변동 가능'
      ]
    },
    {
      id: 'vincero-olympic', cat: 'food', name: '빈체로 올림픽공원점', sub: '이탈리안',
      area: '송파구 방이동', courses: [7],
      rating: 4.3, reviews: 322,
      hours: '매일 11:00~21:30', closed: '',
      price: '저렴(Google) · 이탈리안',
      addr: '위례성대로 68',
      reach: '몽촌토성역에서 도보 13분 / 0.8km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/144677613' }],
      phone: '02-2203-3331',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '매일 11:00~21:30 (Google Maps) · 위례성대로 68',
        '대표 메뉴·가격은 미확인'
      ]
    },
    {
      id: 'taeyang-gopchang', cat: 'food', name: '태양곱창 본점', sub: '곱창·막창 · 방이동 먹자골목',
      area: '송파구 방이동', courses: [7],
      rating: 4.8, reviews: 218,
      hours: '매일 11:00~익일 02:00', closed: '',
      price: '중간대(Google) · 곱창·막창',
      addr: '오금로15길 14 1층',
      reach: '몽촌토성역에서 도보 14분 / 0.9km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/377517929' }],
      phone: '070-4304-0308',
      tags: ['indoor', 'sunday'],
      tips: [
        '방이동 먹자골목 안 — 새벽 2시까지(Google Maps)',
        'Kakao Map 이름은 태양곱창 본점, Google Maps는 태양곱창 잠실 방이동점 — 같은 주소(오금로15길 14)'
      ]
    },
    {
      id: 'taeijae', cat: 'food', name: '태이재 (한정식)', sub: '한정식',
      area: '송파구 방이동', courses: [7],
      rating: 4.8, reviews: 160,
      hours: '매일 11:30~21:30', closed: '',
      price: '중간대(Google) · 한정식',
      addr: '위례성대로12길 8',
      reach: '올림픽공원역에서 도보 19분 / 1.2km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1243993937' }],
      phone: '02-429-6999',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '평점 4.8(160) 한정식 — 예약·메뉴·가격은 지도/매장 확인'
      ]
    },
    {
      id: 'anteti-roastery', cat: 'cafe', name: '앙떼띠 커피로스터리', sub: '커피 로스터리',
      area: '송파구 방이동', courses: [7],
      rating: 4.3, reviews: 141,
      hours: '월~금 08:30~19:00 / 토·일 10:00~20:30', closed: '',
      price: '중간대(Google) · coffee',
      addr: '올림픽로 342',
      reach: '몽촌토성역에서 도보 9분 / 0.6km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/418254115' }],
      phone: '02-420-7410',
      tags: ['indoor', 'sunday'],
      tips: [
        '평일 08:30 오픈·주말 10:00 오픈(Google Maps) — 일요일 영업',
        'Kakao Map 등록명은 앙떼띠 잠실점 — 같은 주소(올림픽로 342)'
      ]
    },
    {
      id: 'okuku-bakery', cat: 'cafe', name: '오쿠쿠베이커리', sub: '베이커리 카페',
      area: '송파구 방이동', courses: [7],
      rating: 4.9, reviews: 300,
      hours: '월~금 09:00~22:00 / 토·일 10:00~22:00', closed: '',
      price: '중간대(Google) · 베이커리',
      addr: '백제고분로 459',
      reach: '몽촌토성역에서 도보 15분 / 1.0km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1747107606' }],
      phone: '070-4154-5990',
      tags: ['indoor', 'sunday'],
      tips: [
        '평점 4.9(300) 베이커리 카페(Google Maps)',
        '평일 09:00·주말 10:00 오픈, 22:00 마감'
      ]
    },
    {
      id: 'pomor-bangi', cat: 'cafe', name: '포모르', sub: '디저트카페',
      area: '송파구 방이동', courses: [7],
      rating: 4.5, reviews: 52,
      hours: '매일 12:00~22:00', closed: '',
      price: '저렴(Google)',
      addr: '올림픽로34길 20',
      reach: '몽촌토성역에서 도보 8분 / 0.5km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1197446070' }],
      phone: '0503-7153-8228',
      tags: ['indoor', 'sunday'],
      tips: [
        '매일 12:00~22:00(Google Maps) — 일요일 영업',
        '몽촌토성역에서 도보 8분 / 0.5km'
      ]
    },
    {
      id: 'leaf-coffee-bar', cat: 'cafe', name: '리프커피바', sub: '카페 · 송리단길',
      area: '송파동', courses: [7],
      rating: 4.4, reviews: 110,
      hours: '매일 10:00~22:00', closed: '',
      price: '중간대(Google)',
      addr: '백제고분로43길 24 (송파동 39-15 1층)',
      reach: '몽촌토성역에서 도보 24분 / 1.5km',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/1093954131' }],
      phone: '02-6205-5886',
      tags: ['indoor', 'sunday'],
      tips: [
        '매일 10:00~22:00(Google Maps) — 송리단길 안 카페',
        '몽촌토성역에서 도보 24분 / 1.5km'
      ]
    },

    /* ─────────────── 코스 8: 성수·서울숲·뚝섬 한강 (10곳) — 2026-12-28 2차 확장 ─────────────── */
    {
      id: 'seoul-forest-park', cat: 'walk', name: '서울숲공원', sub: '도시공원 · 5개 테마 숲',
      area: '성동구 성수동', courses: [8],
      rating: 4.6, reviews: 11135,
      hours: '매일 24시간', closed: '',
      addr: '서울특별시 성동구 뚝섬로 273',
      reach: '서울숲역 3번 출구 도보 약 5분 (서울숲컨서번시 공식) · 4번 출구 약 2분 (2026-10)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=15968524466520016538' }],
      phone: '02-460-2905',
      tags: ['stroller', 'sunday', 'kids'],
      tips: [
        '5개 테마 숲(문화예술·생태·습지·자연체험·한강수변) · 매일 24시간 무료 — 서울숲컨서번시 공식: 서울숲역 3번 출구 도보 약 5분, 뚝섬역 8번 출구 도보 약 10분',
        '한 바퀴 약 2.5~3km (한겨레 2025-07·런픽 2026-06 약 3km, 2025 블로그 2.5km) — 사슴 우리·습지·나무터널',
        '서울숲 → 뚝섬한강공원 편도 약 3.5km (한겨레 2025-07) · 성수구름다리로 한강변에 내려가는 길(2026-10 KforAll)',
        '겨울: 그늘·바람이 세니 한낮에. 화장실·매점 위치는 현장 안내 확인',
        '출처: Google Maps 2026-12-28 · 서울숲컨서번시 오시는 길 · 한겨레(2025-07-05) · KforAll(2026-10-01)'
      ]
    },
    {
      id: 'tukseom-hangang', cat: 'walk', name: '뚝섬한강공원', sub: '한강공원 · 24시간 무료',
      area: '광진구 자양동', courses: [8],
      rating: 4.6, reviews: 811,
      hours: '매일 24시간', closed: '',
      addr: '서울특별시 광진구 강변북로 139',
      reach: '7호선 자양(뚝섬한강공원)역 2·3번 출구 바로 연결(도보 1분, 2026-10) · 서울숲에서 편도 약 3.5km',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=9887225714262480147' }],
      phone: '02-3780-0521',
      tags: ['stroller', 'sunday', 'kids'],
      tips: [
        '24시간 무료 강변 공원 — 피크닉·자전거·수상 레포츠 (2026-10 KforAll)',
        '한강 바람 길목 — 겨울엔 한낮 12~15시에 짧게. 서울숲에서 걸으면 성수구름다리 경유',
        '출처: Google Maps 2026-12-28 · KforAll(2026-10-01)'
      ]
    },
    {
      id: 'seongsu-darak', cat: 'food', name: '성수다락', sub: '양식 · 오므라이스·파스타',
      area: '성동구 성수동2가', courses: [8],
      rating: 4.8, reviews: 2846,
      hours: '월~금 11:30~21:15 / 토·일 11:00~21:15', closed: '',
      price: '다락 오므라이스 17,000원 · 다락 로제 파스타 19,000원 · 시그니처 목살 스테이크 24,000원 · 카츠 산도 12,000원 (네이버 플레이스 등록 2026-10-13)',
      addr: '서울특별시 성동구 뚝섬로9길 20 2층',
      reach: '성수역 3번 출구 도보 10분 / 575m (eatrank 2026-10-13)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=6861061915008956218' }],
      phone: '02-467-9197',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '오므라이스·파스타 전문 양식점 · 유아의자·예약 가능(네이버 등록 2026-10)',
        '웨이팅 흔함(후기) → 오픈 직후나 이른 점심이 무난',
        '메뉴 가격은 2026-10-13 등록 기준 → 변동 가능',
        '출처: Google Maps 2026-12-28 · 식신·eatrank(2026-10-13)'
      ]
    },
    {
      id: 'sushidoku-seongsu', cat: 'food', name: '스시도쿠 더 성수', sub: '일식 · 스시·스키야키',
      area: '성동구 성수동1가', courses: [8],
      rating: 4.9, reviews: 575,
      hours: '월~금 11:30~14:30·17:00~21:00 / 토·일 11:30~21:00', closed: '',
      price: '본품 스시(10pcs) 19,900원 · 특품 스시 25,900원 · 절품 스시 32,900원 · 스시와 차돌우동 정식 25,900원 (2026-04~07 블로그·뽈레)',
      addr: '서울특별시 성동구 서울숲6길 13 1층 (Forest 성수)',
      reach: '서울숲역 5번 출구 도보 5~7분 · 뚝섬역 8번 출구 도보 4~6분 (2026 블로그)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=10087872493197738665' }],
      phone: '070-8883-2230',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '숙성 초밥과 차돌 스키야키·우동·히츠마부시 — 유아의자·예약 가능(뽈레)',
        '토·일은 브레이크 없이 11:30~21:00 (Google Maps 2026-12-28)',
        '출처: Google Maps 2026-12-28 · 2026-04·07 네이버 블로그·뽈레'
      ]
    },
    {
      id: 'yeonnam-toma-seongsu', cat: 'food', name: '연남토마 성수점', sub: '퓨전요리 · 덮밥·파스타',
      area: '성동구 성수동1가', courses: [8],
      rating: 4.7, reviews: 505,
      hours: '매일 11:30~21:00', closed: '',
      price: '명란바질오일파스타 17,000원 · 야끼니쿠동 14,000원 · 경양식 돈가츠 13,000원 · 가츠덮밥 12,000원 (네이버 플레이스 등록 2026-10-13)',
      addr: '서울특별시 성동구 서울숲4길 16-20',
      reach: '서울숲역 5번 출구 도보 7분 / 447m (eatrank 2026-10-13)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=1601537891802022307' }],
      phone: '0507-1335-6548',
      tags: ['indoor', 'sunday'],
      tips: [
        '덮밥·파스타·돈가츠 — 1인 10,000~18,000원대(2026-10 등록) · 예약 가능',
        '매일 11:30~21:00 · 마지막 주문은 매장 확인',
        '출처: Google Maps 2026-12-28 · eatrank·GAJA(2026-10)'
      ]
    },
    {
      id: 'grandmothers-recipe', cat: 'food', name: '할머니의 레시피', sub: '한정식 · 가정식 쌈밥',
      area: '성동구 성수동1가', courses: [8],
      rating: 4.4, reviews: 620,
      hours: '매일 11:00~21:00', closed: '',
      price: '쌈밥정식 15,000원 · 비빔밥불고기정식 15,000원 · 한우떡갈비정식 17,000원 · 숨뼈국 12,000원 (식신·GAJA 2026)',
      addr: '서울특별시 성동구 서울숲2길 44-12',
      reach: '서울숲역 5번 출구 인근 (직선 약 318m, GAJA)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=496188655814551911' }],
      phone: '02-467-5101',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '연립주택을 고친 한정식집 · 통창 너머 서울숲 나무 뷰(식신) · 유아의자·단체석 있음(GAJA)',
        '네이버 등록(2026-10)은 11:30~15:30·17:00~21:10로 브레이크 있음 → Google Maps(11:00~21:00)와 달라 방문 전 확인',
        '주차 없음(식신) · 주말 웨이팅 있음(후기)',
        '출처: Google Maps 2026-12-28 · 식신·GAJA'
      ]
    },
    {
      id: '5to7-seongsu', cat: 'cafe', name: '5to7 성수본점', sub: '카페 · 수플레',
      area: '성동구 성수동1가', courses: [8],
      rating: 4.8, reviews: 1101,
      hours: '매일 12:00~21:00', closed: '',
      price: '망고스틴 수플레 28,000원 · 생망고 수플레 23,000원 · 딸기 수플레 22,000원 · 더치 아메리카노 6,000원 (네이버 플레이스 등록 2026-10-13)',
      addr: '서울특별시 성동구 서울숲2길 44-13 1층',
      reach: '서울숲역 5번 출구 도보 5분 / 316m (eatrank 2026-10-13)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=14170008591868291551' }],
      phone: '070-4127-7616',
      tags: ['indoor', 'sunday'],
      tips: [
        '수플레 카페 · 매일 12:00 오픈 — 이른 점심 뒤 디저트로 맞는 시간',
        '일요일 15시경 가장 붐빔(혼잡도 77%, 2026-12 자료) → 오픈 직후가 여유',
        '출처: Google Maps 2026-12-28 · eatrank(2026-10-13)'
      ]
    },
    {
      id: 'onion-seongsu', cat: 'cafe', name: '어니언 성수점', sub: '카페 · 베이커리 (옛 공장)',
      area: '성동구 성수동2가', courses: [8],
      rating: 4.2, reviews: 3631,
      hours: '월~금 08:00~22:00 / 토·일 09:00~22:00', closed: '',
      price: '팡도르 6,000원 · 앙버터 5,500원 · 소금빵 3,000원 · 아메리카노 5,500원 · 카페라떼·플랫화이트 6,000원 · 이 초콜릿 라떼는 최고라고 자부한다 7,000원 (식신·다이닝코드·2026-12 메뉴 정리)',
      addr: '서울특별시 성동구 아차산로9길 8',
      reach: '성수역 2번 출구 도보 2분 (KforAll 2026-10-01)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=16399518467326764911' }],
      tags: ['indoor', 'sunday'],
      tips: [
        '성수연무장길 카페 — 성수역 2번 출구에서 도보 2분(2026-10)',
        '주말 09:00 오픈 (Google Maps 2026-12-28) · 대표 메뉴는 팡도르·앙버터·소금빵(식신·다이닝코드)',
        '출처: Google Maps 2026-12-28 · KforAll(2026-10-01) · 식신·다이닝코드·2026-12 메뉴 정리'
      ]
    },
    {
      id: 'bluebottle-seongsu', cat: 'cafe', name: '블루보틀 성수 카페', sub: '카페 · 블루보틀 한국 1호점',
      area: '성동구 성수동1가', courses: [8],
      rating: 3.8, reviews: 2591,
      hours: '매일 08:00~20:00', closed: '',
      price: 'Iced Americano 5,900원 · KSE Iced Latte 6,900원 · VanillaBeanShakerato 8,200원 · NOLA Float 8,300원 · Liege Waffle 6,800원 (다이닝코드·뽈레·디저트나우 2026-10)',
      addr: '서울특별시 성동구 아차산로 7',
      reach: '뚝섬역 1번 출구 도보 1~2분 / 약 60m (2023 블로그·Months in Seoul)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=18376277034207508011' }],
      phone: '1533-6906',
      tags: ['indoor', 'sunday'],
      tips: [
        '2019-05 오픈, 붉은 벽돌 공장 건물을 고친 카페 · 1층 로스팅, 좌석은 지하(Months in Seoul 2026-09)',
        '매일 08:00~20:00 (블루보틀 공식 홈페이지·Google Maps 2026-12-28) — 일찍 여는 카페',
        '대표 메뉴: Iced Americano 5,900원·KSE Iced Latte 6,900원·Liege Waffle 6,800원 (다이닝코드·뽈레·디저트나우 2026-10)',
        '출처: Google Maps 2026-12-28 · 블루보틀 공식 홈페이지 · 다이닝코드·뽈레'
      ]
    },
    {
      id: 'mildo-seongsu', cat: 'cafe', name: '밀도 성수점', sub: '카페·베이커리 · 식빵',
      area: '성동구 성수동1가', courses: [8],
      rating: 4.1, reviews: 697,
      hours: '월 09:00~21:30 / 화~일 11:00~21:30', closed: '',
      price: '담백식빵 7,800원 · 리치식빵 8,400원 · 허니러스크 5,200원 · 초코허니러스크 5,800원 · 큐브커스터드 4,700원 · 큐브시나몬·큐브소보로 3,800원 · 딸기잼 9,800원 · 레몬스콘 3,600원 (뽈레·다이닝코드)',
      addr: '서울특별시 성동구 왕십리로 96',
      reach: '서울숲역 1번 출구 도보 3분 · 뚝섬역 7번 출구 도보 4분 (tripinfo)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=17890184683707124798' }],
      phone: '02-547-5051',
      tags: ['indoor', 'sunday'],
      tips: [
        '식빵 전문점 — 담백식빵 7,800원·리치식빵 8,400원·허니러스크 5,200원(뽈레·다이닝코드) · 매장 내부가 좁아 포장 위주(tripinfo)',
        '월요일은 09:00 오픈, 화~일 11:00 오픈 (Google Maps 2026-12-28)',
        '출처: Google Maps 2026-12-28 · tripinfo·LazyScheme(2026-11)'
      ]
    },

    /* ─────────────── 코스 9: 압구정·도산공원·가로수길 (10곳) — 2026-12-28 2차 확장 ─────────────── */
    {
      id: 'dosan-park', cat: 'walk', name: '도산공원', sub: '공원 · 도산 안창호 기념관',
      area: '강남구 신사동', courses: [9],
      rating: 4.5, reviews: 2107,
      hours: '월~금 09:00~18:00 / 토·일 10:00~17:00', closed: '',
      addr: '서울특별시 강남구 도산대로45길 20',
      reach: '압구정역 2·3번 출구 약 882m (비짓서울) · 압구정로데오역에서 직선 약 0.56km',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=10914474270774753225' }],
      phone: '02-3423-6285',
      tags: ['stroller', 'sunday', 'kids'],
      tips: [
        '도산 안창호 선생을 기리는 공원 — 동상·기념관 · 무료(비짓서울은 24시간 개방으로 소개)',
        '비짓서울: 도산 안창호 기념관 매일 10:00~18:00, 일요일·설날·추석·크리스마스 휴관',
        'Google Maps 운영시간은 월~금 09:00~18:00 / 토·일 10:00~17:00 — 기념관 관람은 위 시간 확인',
        '출처: Google Maps 2026-12-28 · 비짓서울(2026-11-20 수정)'
      ]
    },
    {
      id: 'garosu-gil', cat: 'walk', name: '신사동 가로수길', sub: '거리 산책 · 카페·숍',
      area: '강남구 신사동', courses: [9],
      rating: null, reviews: null,
      hours: '상시 통행 (점포별 영업시간 별도)', closed: '',
      addr: '서울특별시 강남구 압구정로 120 일대 (가로수길)',
      reach: '신사역(3호선·신분당선) 8번 출구 454m (비짓서울 2026-11) · 압구정역 4번 출구도 가까움',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=9446918834213037435' }],
      tags: ['stroller', 'sunday'],
      tips: [
        '신사역 8번 출구에서 454m · 압구정로 120 일대 (비짓서울 2026-11-20 수정)',
        '가로수길은 쇼핑·갤러리 거리, 신사역 8번 출구→도산공원 옆 뒷골목(세로수길)은 먹거리 거리 (비짓서울)',
        '평점·리뷰는 거리라 없음 · 점포별 영업시간은 각 카드 참고'
      ]
    },
    {
      id: 'italy-guksi-dosan', cat: 'food', name: '이태리국시 도산', sub: '이태리 파스타 · 퓨전양식 (지하 1층)',
      area: '강남구 신사동', courses: [9],
      rating: 4.9, reviews: 4090,
      hours: '월~금 11:30~15:00·17:00~21:30 / 토·일 11:30~21:30', closed: '',
      price: '차돌깻잎들기름파스타 21,500원 · 갈비라구청양파스타 23,500원 · 숯불대창돌솥파스타 26,500원 · 트러플치즈뇨끼 29,000원 (다이닝코드·뽈레)',
      addr: '서울특별시 강남구 언주로164길 17 지하 1층',
      reach: '압구정역·압구정로데오역에서 도보 10분 이상 (뽈레 후기) · 압구정역 직선 약 0.50km',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=18012522932514166094' }],
      phone: '02-542-0950',
      tags: ['indoor', 'sunday'],
      tips: [
        '돌솥 파스타·수제 감자뇨끼 — 예약 가능(뽈레)',
        '주말은 브레이크 없이 11:30~21:30 (Google Maps 2026-12-28) · 1인 2만원대(후기)',
        '출처: Google Maps 2026-12-28 · 다이닝코드·뽈레'
      ]
    },
    {
      id: 'katsu-by-konban', cat: 'food', name: '카츠바이콘반', sub: '돈카츠 · 등심·안심',
      area: '강남구 신사동', courses: [9],
      rating: 4.5, reviews: 582,
      hours: '매일 11:30~15:30·17:30~20:30', closed: '',
      price: '로스카츠(등심) 17,000원 · 히레카츠(안심) 19,000원 · 믹스카츠 23,000원 · 카츠카레 13,000원 (식신·2026-04 블로그)',
      addr: '서울특별시 강남구 선릉로153길 36 1층',
      reach: '압구정로데오역 도산공원 앞 (2026-04 블로그) · 직선 약 0.25km',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=10386978876485477215' }],
      phone: '02-547-3903',
      tags: ['indoor', 'sunday'],
      tips: [
        '장안동 콘반의 두 번째 가게 — 소금 누룩 숙성 돈카츠(식신)',
        '2026-04 블로그 기준 매일 11:30~20:30, 평일 브레이크 15:30~17:30 · Google Maps는 11:30~15:30·17:30~20:30',
        '출처: Google Maps 2026-12-28 · 식신·2026-04 네이버 블로그'
      ]
    },
    {
      id: 'hotcho-garosu', cat: 'food', name: '핫쵸 가로수길 본점', sub: '일식 · 히로시마 오코노미야키',
      area: '강남구 신사동', courses: [9],
      rating: 4.5, reviews: 163,
      hours: '매일 11:30~15:00·17:00~22:00', closed: '',
      price: '전통 히로시마 오코노미야키 16,000원 · 핫쵸 히로시마 오코노미야키 18,000원 · 소유 야끼소바 14,000원 · 야끼교자 8,000원 (식신·eatrank 2026-10-13)',
      addr: '서울특별시 강남구 도산대로15길 32-10 지하 1층',
      reach: '신사역 8번 출구 도보 10분 / 638m (eatrank 2026-10-13)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=16162475139070930304' }],
      phone: '070-7793-3880',
      tags: ['indoor', 'sunday'],
      tips: [
        '눈앞 철판에서 조리하는 히로시마식 오코노미야키 · 야끼소바·하이볼(식신)',
        '브레이크 15:00~17:00 (Google Maps 2026-12-28)',
        '출처: Google Maps 2026-12-28 · 식신·eatrank'
      ]
    },
    {
      id: 'mirim-yangjang', cat: 'food', name: '미림양장 압구정점', sub: '중식요리주점 · 북경오리·훠궈',
      area: '강남구 신사동', courses: [9],
      rating: 4.9, reviews: 339,
      hours: '매일 12:00~익일 02:00', closed: '',
      price: '북경오리 반마리 39,000원 · 한마리 76,000원 · 핫팟(훠궈) 29,000원 · 마라 라구 에그누들 볶음 14,000원 (식신·뽈레)',
      addr: '서울특별시 강남구 언주로168길 40 지하 1층',
      reach: '도산공원 인근 · 압구정역에서 직선 약 0.54km (도보 시간 미확인)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=5526365337147727103' }],
      phone: '010-8226-4818',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '북경오리·훠궈·마라 요리 — 유아의자·예약 가능(뽈레)',
        '12:00 오픈·새벽 2시까지 (Google Maps 2026-12-28)',
        '출처: Google Maps 2026-12-28 · 식신·뽈레'
      ]
    },
    {
      id: 'cafe-gongmyeong-garosu', cat: 'cafe', name: '카페 공명 가로수길점', sub: '카페',
      area: '강남구 신사동', courses: [9],
      rating: 4.5, reviews: 412,
      hours: '매일 11:00~23:00', closed: '',
      price: '통메론케이크 9,800원 · 오리지널 크루아상 4,500원 · 고메버터 소금빵 3,400원 · 공명라떼 6,500원 · 아메리카노 5,000원 · 카페라떼 6,000원 (네이버 플레이스 등록 2026-10-13, eatrank)',
      addr: '서울특별시 강남구 도산대로15길 32-4',
      reach: '신사역 8번 출구 도보 9분 / 616m (eatrank 2026-10-13)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=15343517166260336649' }],
      phone: '070-4115-0777',
      tags: ['indoor', 'sunday'],
      tips: [
        '가로수길 카페(지하 1층~4층·루프탑) · 매일 11:00~23:00 (Google Maps 2026-12-28)',
        '대표 메뉴: 통메론케이크 9,800원·오리지널 크루아상 4,500원·공명라떼 6,500원 · 신사역 8번 출구 도보 9분(616m)',
        '출처: Google Maps 2026-12-28 · eatrank(2026-10-13) · 다이닝코드'
      ]
    },
    {
      id: 'newsteelpaper-garosu', cat: 'cafe', name: '뉴스틸페이퍼커피 신사 가로수길', sub: '카페 (지하 1층)',
      area: '강남구 신사동', courses: [9],
      rating: 4.9, reviews: 238,
      hours: '매일 10:00~22:00 / 일 10:00~20:00', closed: '',
      price: '아메리카노·롱블랙 5,500원 · 플랫화이트 5,800원 · 카페라떼 6,000원 · 시나몬카푸치노 6,800원 · 소금빵 3,500원 · 버터떡 2,500원 · 시나몬 바나나 머핀 5,800원 · 두바이쫀득쿠키 7,000원 (식신)',
      addr: '서울특별시 강남구 논현로159길 46-6 지하 1층',
      reach: '신사역 8번 출구에서 직선 약 0.45km (도보 시간 미확인)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=14200278395482431544' }],
      phone: '010-2764-3377',
      tags: ['indoor', 'sunday'],
      tips: [
        '평점 4.9(238) — 가로수길 골목 지하 커피집 · 아메리카노 5,500원·소금빵 3,500원(식신)',
        '일요일은 20:00 마감 (Google Maps 2026-12-28)',
        '출처: Google Maps 2026-12-28 · 식신'
      ]
    },
    {
      id: 'cafe-kitsune-seoul', cat: 'cafe', name: '카페 키츠네 서울', sub: '카페 · 키츠네',
      area: '강남구 신사동', courses: [9],
      rating: 4.2, reviews: 404,
      hours: '매일 12:00~19:00', closed: '',
      price: '에스프레소 4,500원 · 아메리카노 6,500원 · 라떼·카푸치노·플랫화이트 7,000원 · 말차 라떼 7,500원 · 여우 쿠키 3,500원 · 초콜릿 타르트 15,000원 · 레몬 치즈 케이크 8,000원 (뽈레)',
      addr: '서울특별시 강남구 가로수길 23',
      reach: '신사역 8번 출구에서 직선 약 0.43km (도보 시간 미확인)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=8605707474359390456' }],
      phone: '02-540-5559',
      tags: ['indoor', 'sunday'],
      tips: [
        '가로수길 한복판 카페 키츠네 · 매일 12:00~19:00 (Google Maps 2026-12-28)',
        '대표 메뉴: 아메리카노 6,500원·라떼 7,000원·여우 쿠키 3,500원(뽈레) · 야외 테라스',
        '출처: Google Maps 2026-12-28 · 뽈레'
      ]
    },
    {
      id: 'sessisella-dosan', cat: 'cafe', name: '세시셀라 도산공원점', sub: '카페',
      area: '강남구 신사동', courses: [9],
      rating: 4.2, reviews: 330,
      hours: '매일 11:30~22:00', closed: '',
      price: '당근케이크 9,900원 · 말차 당근케이크 10,500원 · 카페아메리카노 7,200원 · 카페라떼 7,900원 · 카페아인슈페너라떼 8,800원 · 클래식 블루베리 와플 11,900원 · 와플 브런치 세트 16,500원 (다이닝코드·뽈레·2026-10 메뉴판)',
      addr: '서울특별시 강남구 도산대로45길 10-4 1층',
      reach: '도산공원 옆 · 압구정역에서 직선 약 0.70km (도보 시간 미확인)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=17591378484120530721' }],
      phone: '02-3448-7100',
      tags: ['indoor', 'sunday'],
      tips: [
        '도산공원 바로 옆 · 매일 11:30~22:00 (Google Maps 2026-12-28)',
        '대표 메뉴: 당근케이크 9,900원·아메리카노 7,200원·와플 브런치 세트 16,500원 · 1인 1음료 주문, 카드 결제만(2026-10 블로그)',
        '출처: Google Maps 2026-12-28 · 다이닝코드·뽈레·2026-10 메뉴판'
      ]
    },
    /* ─────────────── 코스 10: 판교·분당 정자동 카페거리 (10곳) — 2026-12-28 3차 확장 ─────────────── */
    {
      id: 'jeongja-cafe-street', cat: 'walk', name: '정자동 카페거리', sub: '거리 산책 · 카페·베이커리 골목',
      area: '성남시 분당구 정자동', courses: [10],
      rating: null, reviews: null,
      hours: '상시 통행 (점포별 영업시간 별도)', closed: '',
      addr: '경기도 성남시 분당구 정자동 12-2 일대 (정자일로 210~240 · 정자일로213번길)',
      reach: '정자역(신분당선·수인분당선) 5번 출구 도보 4분 / 264m (Google Maps 2026-12-28)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=9712126622827428366' }],
      tags: ['stroller', 'sunday', 'kids'],
      tips: [
        '정자역 5번 출구에서 도보 4분(264m) — 정자일로 210~240과 정자일로213번길 일대에 카페·베이커리·식당이 골목으로 모여 있다(Google Maps 2026-12-28).',
        '평점·리뷰는 거리라 없음(Google 장소 핀은 리뷰 2건) · 점포별 영업시간은 각 카드 참고',
        '정자역에서 신분당선 양재역까지 4정거장(17분) — 집(대청역)에서 45분 거리'
      ]
    },
    {
      id: 'yuldong-park', cat: 'walk', name: '율동공원', sub: '호수공원 · 호수 순환로 1.8km',
      area: '성남시 분당구 율동', courses: [10],
      rating: 4.6, reviews: 3389,
      hours: '매일 24시간', closed: '',
      addr: '경기도 성남시 분당구 율동 399',
      reach: '정자역에서 버스 17번 약 51분 (13:10→13:50) · 집에서 수인분당선 대모산입구역→서현역→602-1A 약 75분 (Google Maps 2026-12-28)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=14861262385647357070' }],
      phone: '031-702-8713',
      tags: ['stroller', 'sunday', 'kids'],
      tips: [
        '성남시 안내 호수 주변 산책로 1.8km 순환 — 러닝온 1.8km(오르막 합 13m), 무브노트 경로선 3.9km·안내 1.8~2km로 자료가 갈린다.',
        '번지점프대·책테마파크·황톳길이 호숫가에 있고, 책테마파크 옆 오르막 산길을 끼워 넣을 수 있다(러닝온 2026-10-20).',
        '출발점은 율동공원 B주차장(무브노트) · 반경 500m 안 화장실 5곳·카페 4곳(루트핏) · 평지 98%라 유모차 OK',
        '출처: Google Maps 2026-12-28 · 러닝온(2026-10-20) · 무브노트 · 루트핏(2026-11-09) · 율동 파크 인포(2026-10)'
      ]
    },
    {
      id: 'jeju-classic-bundang', cat: 'food', name: '제주클래식 분당점', sub: '제주 흑돼지 · 구이',
      area: '성남시 분당구 정자동', courses: [10],
      rating: 4.9, reviews: 161,
      hours: '월~토 11:30~22:00 (브레이크 15:00~16:30)', closed: '일요일 휴무', sundayClosed: true,
      price: '제주흑돼지 클래식세트 89,000원 · 프리미엄세트 129,000원 · 제주흑돼지 오겹살(200g) 24,000원 · 특목살(200g) 24,000원 · 김치찌개 10,000원 · 딱새우 라면 9,000원 · 물냉면 8,000원 (네이버 플레이스 등록 2026-10-10)',
      addr: '경기도 성남시 분당구 정자일로 240 월드프라자 1층 102호, 103호',
      reach: '정자역 5번 출구 도보 9분 / 546m (eatrank 2026-10-10)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=17977370085666313571' }],
      phone: '031-726-4295',
      tags: ['indoor', 'kids'],
      tips: [
        '제주 흑돼지 구이 — 세트 89,000~129,000원, 단품 200g 24,000원 · 1인 2만원대(후기)',
        '월~토 11:30~22:00, 브레이크 15:00~16:30 · 일요일 휴무(2026-10 네이버 등록, Google Maps 2026-12-28 일 휴무)',
        '출처: Google Maps 2026-12-28 · 네이버 플레이스 등록 2026-10-10(eatrank·핫플)'
      ]
    },
    {
      id: 'bulgogi-misikgwan', cat: 'food', name: '불고기미식관', sub: '한우 불고기 · 한식 (하나플라자 2층)',
      area: '성남시 분당구 정자동', courses: [10],
      rating: 4.3, reviews: 441,
      hours: '매일 11:30~21:30', closed: '',
      price: '서울식옛날한우불고기 22,000원 · 한우불고기 정식 19,000원 · 전통갈비찜 49,000원 (식신)',
      addr: '경기도 성남시 분당구 느티로 27 하나프라자 2층 209호',
      reach: '정자역 5번 출구 직선 약 250m (도보 시간 미확인)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=1395018339913025127' }],
      phone: '0507-1313-8121',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '76년 전통 씨간장으로 맛을 낸 서울식 옛날 한우 불고기 — 된장찌개·열무냉면 곁들임(식신)',
        '매일 11:30~21:30 (Google Maps 2026-12-28) · 아이와 가기 좋은 한식당으로 소개(식신)',
        '출처: Google Maps 2026-12-28 · 식신'
      ]
    },
    {
      id: 'hyowon-sikdang-bundang', cat: 'food', name: '효원식당 분당정자점', sub: '등갈비찜·제육한상 · 레트로 한식',
      area: '성남시 분당구 정자동', courses: [10],
      rating: 4.4, reviews: 316,
      hours: '매일 11:00~21:40 (브레이크 14:30~17:00 · 라스트오더 21:00)', closed: '',
      price: '매운등갈비찜 17,000원 · 간장등갈비찜 17,000원 · 효원제육한상 9,900원 · 곤드레나물밥(2인) 6,000원 · 메밀전 3,000원 · 계란찜 4,000원',
      addr: '경기도 성남시 분당구 느티로69번길 6-3 (정자동 66-11 1층)',
      reach: '정자역 5번 출구 410m (맛로케이션)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=14569722584691520940' }],
      phone: '031-715-4943',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '매운·간장 등갈비찜 17,000원과 효원제육한상 9,900원 — 양 많고 친절하다는 후기(가자고서치) · 레트로 분위기',
        '매일 11:00~21:40 · 브레이크 14:30~17:00(가자고서치 2026) · 주차·예약 가능',
        '출처: Google Maps 2026-12-28 · 가자고서치·맛로케이션'
      ]
    },
    {
      id: 'sushieon', cat: 'food', name: '스시언', sub: '스시 오마카세 (예약제)',
      area: '성남시 분당구 정자동', courses: [10],
      rating: 4.4, reviews: 251,
      hours: '월~토 12:00~21:30 (브레이크 15:00~17:30)', closed: '일요일 휴무', sundayClosed: true,
      price: '런치 오마카세 40,000원 · 디너 오마카세 80,000원 (식신·다이닝코드·2025-03 블로그)',
      addr: '경기도 성남시 분당구 정자일로213번길 18 성원상떼뷰 리젠시 201동 102호',
      reach: '정자동 카페거리 안 · 정자역 5번 출구 직선 약 450m (도보 시간 미확인)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=8924290375513598146' }],
      phone: '010-7132-9069',
      tags: ['indoor'],
      tips: [
        '런치 40,000원·디너 80,000원 오마카세 · 콜키지 프리(2025-03 블로그) · 네이버·캐치테이블 예약',
        '런치 1부 12:00~13:15 · 2부 13:30~14:45 · 디너 1부 17:30 · 2부 19:30(2025-03 블로그) · 일요일 휴무',
        '출처: Google Maps 2026-12-28 · 식신·다이닝코드·2025-03 네이버 블로그'
      ]
    },
    {
      id: 'butter-shelter-bundang', cat: 'cafe', name: '버터앤쉘터 분당정자점', sub: '카페 · 버터샌드·쿠키',
      area: '성남시 분당구 정자동', courses: [10],
      rating: 5.0, reviews: 139,
      hours: '매일 10:00~22:00', closed: '',
      price: '버터샌드 3,200원 · 크림브륄레 버터샌드 3,500원 · 초코 버터샌드 3,500원 · 버터 슈페너 6,500원 · 쉘터 슈페너 6,000원 · 버터바 4,700원 · 르뱅쿠키 4,600원 · 버터케이크 8,200원 (네이버 플레이스 등록 2026-10-25)',
      addr: '경기도 성남시 분당구 정자일로 210 1단지상가 107호 (정자동 14-3)',
      reach: '정자역 5번 출구 도보 5분 / 326m (eatrank 2026-10-25)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=2835830363620791968' }],
      phone: '070-8633-3221',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '버터샌드·쿠키·버터케이크 전문 — 2025-08 오픈, 네이버 방문자 리뷰 3,126건(2026-10) · Google 평점 5.0(139)',
        '매일 10:00~22:00 (라스트오더 21:30) · 주차 2시간 가능(후기) · 정자역 5번 출구 도보 5분',
        '출처: Google Maps 2026-12-28 · 네이버 플레이스 등록 2026-10-25(eatrank·다이닝코드)'
      ]
    },
    {
      id: 'cafe-m', cat: 'cafe', name: '카페엠', sub: '카페 · 브런치',
      area: '성남시 분당구 정자동', courses: [10],
      rating: 4.5, reviews: 38,
      hours: '월~토 11:00~23:00 / 일 11:00~22:00', closed: '',
      price: '대표 메뉴·가격 미확인',
      addr: '경기도 성남시 분당구 정자동 12-2 성원상떼뷰아파트 201동 105호',
      reach: '정자동 카페거리 안 · 정자역 5번 출구 직선 약 450m (도보 시간 미확인)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=1037473345126825928' }],
      phone: '031-715-0319',
      tags: ['indoor', 'sunday'],
      tips: [
        '카페거리 안 브런치 카페 · 밤 11시까지 연다(일요일은 22:00) — Google Maps 2026-12-28',
        '대표 메뉴·가격 미확인 → 현장/지도 확인',
        '출처: Google Maps 2026-12-28'
      ]
    },
    {
      id: 'bregent', cat: 'cafe', name: '브레젠트', sub: '베이커리 · 수제 팥빵·까눌레·케이크',
      area: '성남시 분당구 정자동', courses: [10],
      rating: 4.3, reviews: 67,
      hours: '매일 09:00~21:30 (금 09:30~22:00)', closed: '',
      price: '수제팥빵·까눌레 3,000원 · 크로와상·라우겐크로와상·버터프레첼·바게트 4,000원 · 앙버터 5,000원 · 마카롱 2,500원 · 티라미스 8,000원 · 파운드 13,000원 · 딸기생크림 39,000원 (식신·뽈레·다이닝코드)',
      addr: '경기도 성남시 분당구 느티로 27 하나플라자 1층 (정자동 15-7)',
      reach: '정자역 5번 출구 직선 약 250m (도보 시간 미확인)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=2895351286852392882' }],
      phone: '010-7223-4783',
      tags: ['indoor', 'sunday'],
      tips: [
        '아티장 베이커리 — 수제팥빵·까눌레·크로와상·마카롱, 케이크 예약·주문제작 가능(핫플)',
        'Google Maps 09:00~21:30(금 09:30~22:00) · 핫플 등록은 09:00~22:30 → 양쪽 병기, 방문 전 확인 · 주차 유료',
        '출처: Google Maps 2026-12-28 · 식신·뽈레·다이닝코드·핫플'
      ]
    },
    {
      id: 'thankyouhan', cat: 'cafe', name: '땡큐한', sub: '카페 · 빙수·디저트',
      area: '성남시 분당구 정자동', courses: [10],
      rating: 4.5, reviews: 117,
      hours: '매일 09:30~22:00', closed: '',
      price: '우유실타래빙수(1~2인) 16,900원 · 말차빙수 21,900원 · 애플망고빙수 36,900원 (가자고서치 2026-11-02)',
      addr: '경기도 성남시 분당구 황새울로12번길 1-3 (정자동 152-2)',
      reach: '정자역 5번 출구 직선 약 830m (도보 시간 미확인)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=5582851020172538411' }],
      phone: '031-713-0398',
      tags: ['indoor', 'sunday', 'kids'],
      tips: [
        '빙수·디저트 카페 — 우유실타래빙수·말차빙수·애플망고빙수(가자고서치)',
        '매일 09:30~22:00 (Google Maps 2026-12-28) · 인스타그램 @thankyouhan',
        '출처: Google Maps 2026-12-28 · 가자고서치(2026-11-02)'
      ]
    }

  ];

  var COURSES = [
    {
      n: 1,
      title: '일원동·마루공원·대모산 자락길',
      subtitle: '동네 한 바퀴',
      who: '온 가족(28개월 첫째)',
      travel: '도보 15~28분(1.0~1.6km)',
      duration: '3~4시간',
      ratio: '반반',
      strollerKid: '유모차 OK(데크길·엘리베이터)',
      day: '화 12/29(맑음), 오후 1~4시',
      tags: ['stroller', 'kids'],
      timeline: [
        { home: true, name: '집' },
        { name: '대모산 자락길(무장애 나눔길) 입구·일원장미공원', note: '도보 28분/1.6km', place: 'daemosan-jarakgil' },
        { name: '일원동 먹자골목 점심', note: '시올돈 기준 도보 20분/1.4km', place: 'siol-don' },
        { name: '마루공원', note: '시올돈 기준 도보 18분/1.2km', place: 'maru-park' },
        { name: '일원동 카페', note: '카페알케미(토 12:00 오픈) 등', place: 'cafe-alchemy' },
        { home: true, name: '집', note: '마루공원에서 도보 15분/1.0km' }
      ],
      note: '※ 마루공원 ↔ 일원장미공원은 도보 40분/2.4km(Kakao) → 둘 다 가려면 차로 5분 이동이 낫다. 차가 없으면 ①·②만 하거나 ②·③만 묶는다.',
      tips: [
        '시올돈은 정식에 어묵국·밥이 나오고 우동·냉모밀(8,000~9,000원)이 있어 28개월과 나눠 먹기 무난(메뉴 구성 기준). 유아의자 유무는 미확인. 점심 피크(12:00~13:00)는 피하고 11:00 오픈 직후나 13:30 이후.',
        '마루공원: 넓은 잔디밭·산책로, 어린이 놀이터(그네), 교통체험장. 나무가 적어 시야가 트여 아이 찾기·놀이하기 좋음(2023 후기). 그늘막 외 돗자리·텐트 설치 불가. 강풍 날엔 체감이 크게 떨어지므로 오늘(토, 풍속 17km/h)은 짧게.',
        '대모산 자락길: 2025년 조성된 데크길 4구간·점자블록, 일원장미공원 쪽 엘리베이터로 유모차·휠체어 진입 가능. 2구간 옆 숲속야생화원(1만 2,000㎡), 4구간 인접 일원장미어린이공원. 겨울 데크는 그늘·얼음 가능 → 미끄럼 주의.',
        '12/26(토) 실제 적용 순서(걸어서): 11:00 시올돈 일원점 오픈 직후 점심(토 점심 ~14:30) → 12:00 대모산 자락길(일원장미공원 엘리베이터까지 도보 20분) → 12:20~13:10 왕복 산책 → 13:25 마루공원(도보 18분) 40분 → 14:15 카페알케미(토 12:00 오픈) → 15:30 귀가(도보 15분).'
      ],
      places: ['daemosan-jarakgil', 'daemosan-peak', 'maru-park', 'siol-don', 'seopyeong', 'masinneun-donkatsu', 'sushiryu', 'bokdaegam', 'ileon-jumeokgogi', 'daemosan-kalguksu', 'sinuiju-sundae', 'grotazigante', 'cafe-alchemy', 'cafe-inthemood', 'ploon', 'dongyang-teahouse', 'tea-watercolor', 'paul-bassett-ilwon', 'lowide', 'hachitachi']
    },
    {
      n: 2,
      title: '양재천 평지 산책 + 개포4동·도곡 식사·카페',
      subtitle: '유모차 편한 평지',
      who: '가족·아내와',
      travel: '도보 31분(1.9km)',
      duration: '2~5시간',
      ratio: '야외 중심',
      strollerKid: '유모차·휠체어 이용 가능(서울시 안내)',
      day: '화 12/29 한낮 12~15시',
      tags: ['stroller', 'kids'],
      intro: '왜 여기인가 — 강남구 양재천 산책로는 3단 구조(수변 자전거길 · 중단 · 상단 둑길)이고 서울시 안내상 유모차·휠체어 이용 가능, 초급 난이도. 평지라 28개월 유모차 밀기 좋다. 단 반려견 출입 불가(서울시 안내).',
      routes: [
        { label: '동선 A — 짧게 (2~3시간, 유모차 추천)', text: '집 → 도보 31분(1.9km) → 양재천산책길(개포동 648, 영동6교 옆) → 영동6교 ↔ 영동5교 ↔ 영동4교 왕복(벚꽃·메타세쿼이아 길) → 37.5 시그니처 개포점(도보 9분/0.5km)에서 점심·브런치 → 카페 한 잔 → 귀가.' },
        { label: '동선 B — 길게 (4~5시간, 걸을 만한 날)', text: '양재천산책길(영동6교) → 서쪽으로 영동4교 → 영동2교 (2.6km/42분) → 개포4동·양재 카페거리에서 식사·커피 → 버스/도보 귀가.' }
      ],
      timeline: [
        { home: true, name: '집' },
        { name: '양재천산책길 (영동6교 옆)', note: '도보 31분/1.9km', place: 'yangjaecheon' },
        { name: '영동6교 ↔ 영동5교 ↔ 영동4교 왕복', note: '벚꽃·메타세쿼이아 길' },
        { name: '37.5 시그니처 개포점', note: '도보 9분/0.5km · 점심·브런치', place: 'signature-375' },
        { name: '카페 한 잔', note: '예: 떼르드카페 양재점(양재천 변)', place: 'terredcafe-yangjae' },
        { home: true, name: '귀가' }
      ],
      bridges: [
        { name: '영동6교', addr: '개포동 648', url: 'https://place.map.kakao.com/8001843' },
        { name: '영동5교', addr: '개포동 648-1', url: 'https://place.map.kakao.com/8001842' },
        { name: '영동4교', addr: '대치동 504-2', url: 'https://place.map.kakao.com/10641703' },
        { name: '영동2교', addr: '서초구 양재동 99-5', url: 'https://place.map.kakao.com/8009270' }
      ],
      views: [
        '총 7.8km / 약 2시간 / 초급 · 이용시간 제한 없음 · 주차장 없음 · 유모차·휠체어 이용 가능 · 반려견 출입 불가',
        '이동식 화장실: 영동2·3·4·6교 / 고정식: 학여울공원, 출발마당, 탄천·양재천방문자센터',
        '메타세쿼이아 길(영동2~6교 약 3km, 2023 블로그), 밀리미 다리(핑크뮬리), 벼농사학습장(영동4~5교), 가로공원 물레방아(영동6교~대치교), 은행나무길, 감나무길, 징검다리, 맨발 황톳길',
        '진입: 3호선 학여울역 1번 출구 → 대치교 방향(서울시 안내) / 분당선 개포동역 2·3번 출구 → 약 100m(서울 미디어허브)'
      ],
      winterTip: '겨울 팁 — 양재천은 바람 길목 + 하천 그늘이라 체감이 더 낮다. 상단 둑길(양재천길)이 햇볕이 잘 들어 오늘처럼 -6°C인 날에 낫다. 유모차는 상단길·데크 구간으로. 화장실은 영동4·6교 이동식, 학여울공원 고정식 — 미리 들르기.',
      places: ['yangjaecheon', 'signature-375', 'millan-guksu', 'ppalgan-odeng', 'yeongdong-olbaengi', 'riae', 'rapino', 'minimale-bakery', 'glyn-coffee', 'accept-coffee', 'terredcafe-yangjae', 'cafe-moho', 'second-breath', 'bryans-coffee', 'simjae-dogok', 'roomservice301', 'cafe-bimil', 'starbucks-hagyeoul']
    },
    {
      n: 3,
      title: '롯데월드타워·석촌호수 반나절',
      subtitle: '실내외 반나절',
      who: '온 가족 / 눈·한파 날',
      travel: '버스 3413 약 36분',
      duration: '4~5시간',
      ratio: '실내 70%',
      strollerKid: '유모차 OK(전망대 반입 불가)',
      day: '월 12/28(눈), 목 12/31(눈)',
      tags: ['stroller', 'sunday', 'indoor', 'kids'],
      transit: [
        '3413번 버스: 집 → 래미안 개포 루체하임 정류장 도보 5분 → 잠실역 1·11번 출구 20분 → 도보 2분. 총 약 36분(10:09→10:36, 2026-12-26 10:00 출발 기준 Google).',
        '또는 집 → 일원역 도보 18분(1.0km) → 일원역에서 3413(강동차고지 방향) → 잠실역 약 34분. (지하철 3호선→2호선 환승보다 버스가 빠름)',
        '잠실역 1·2·10·11번 출구 → 에비뉴엘·롯데월드몰 지하 직결(지하 연결 통로로 유모차 이동 가능).'
      ],
      timeline: [
        { home: true, name: '집 → 잠실역', note: '버스 3413 약 36분' },
        { name: '롯데월드 아쿠아리움', note: '롯데월드몰 지하 1~2층 · 실내', place: 'lotte-aquarium' },
        { name: '점심: 롯데월드몰 5~6층 식당가', note: '쌤쌤쌤·딘타이펑·디라이프스타일키친·진가와', place: 'ssamssamssam' },
        { name: '서울스카이', note: '롯데월드타워 117~123층', place: 'seoul-sky' },
        { name: '해 질 녘 석촌호수 한 바퀴', note: '2.5km · 40~60분 · 평지 · 눈·한파면 생략', place: 'seokchon-lake' },
        { name: '호수 카페에서 커피', note: '예: 카페드로잉 석촌호수점', place: 'cafe-drawing' },
        { home: true, name: '귀가' }
      ],
      parking: [
        '롯데월드몰 주차장: 평일 낮(10~20시) 10분당 600원 / 주말·공휴일 800원, 20:00~10:00 10분당 200원 (2026-09-01 개정). 일반 쇼핑·식당 구매엔 무료 할인 없음.',
        '아쿠아리움·서울스카이 당일 티켓 사전정산 시 최대 4시간 10분당 200원(4시간 4,800원) — 무인정산기에서 티켓 바코드 먼저 등록. 하이패스로 그냥 나가면 할인 누락.',
        '12/26~27 같은 주말 낮엔 차보다 버스(3413) 편함.'
      ],
      places: ['lotte-aquarium', 'seoul-sky', 'seokchon-lake', 'ssamssamssam', 'dintaifung', 'delifestyle-kitchen', 'jingawa', 'cafe-drawing', 'cafe-cinnamon', 'wicker-park-west', 'cafe-eclipse', 'angel-in-us-seokchon', 'twosome-seokchon']
    },
    {
      n: 4,
      title: '러닝 겸 힐링 + 브런치',
      subtitle: '',
      who: '혼자 러닝 / 아내와 둘이',
      travel: '도보·러닝',
      duration: '1~2시간',
      ratio: '취향대로',
      strollerKid: '둘만의 코스',
      day: '화 12/29 아침·한낮',
      tags: [],
      runs: [
        { name: '양재천 평지 런 (인터벌·페이스 훈련용)', body: '집 → 양재천산책길(영동6교) 도보 31분/1.9km (워밍업 겸) → 영동6교 → 영동4교 → 영동2교 편도 약 2.6km, 왕복 5.2km. 더 길게는 서울둘레길 양재천 코스 전체 7.8km(약 2시간, 초급) 또는 학여울역 방향.', tip: '화장실: 영동2·4·6교 이동식, 학여울공원 고정식. 물·바람 주의. 평지라 4\'30"~5\'00" 페이스 훈련하기 좋음. 한파 러닝: 오늘(토) -13~-6°C, 내일 -12~-2°C. 해가 든 10:30~15:00에, 양재천 상단길(햇볕) 쪽으로. 그늘·다리 밑 빙판 주의.' },
        { name: '대모산 오르막 런/파워하이크 (언덕 훈련)', body: '집 → 대모산 등산로 입구(일원장미공원) 도보 28분/1.6km → 정상까지 약 30분(성인, 블로그·2021) · 서울시 안내 대모산 숲길 1.6km/50분/초급. 내려올 때 무릎 보호. 자락길(무장애 데크 1.3km)은 완만해서 회복 걷기용.' }
      ],
      timeline: [
        { home: true, name: '집' },
        { name: '하치타치 브런치', note: '토 10:30 오픈 직후 · 라스트오더 1시간 전', place: 'hachitachi' },
        { name: '일원동/대모산 자락길 짧은 산책', note: '도보', place: 'daemosan-jarakgil' },
        { name: '카페알케미', note: '토·일 12:00~21:00', place: 'cafe-alchemy' },
        { home: true, name: '집' }
      ],
      combo: '토요일 10:30 하치타치 브런치(오픈 직후) → 일원동/대모산 자락길 짧은 산책 → 카페알케미 / 또는 양재천 영동2교·개포4동 산책 → 37.5 시그니처 늦은 점심(예약).',
      note: '★ 아내와 둘이면 첫째 돌봄 필요 — 코스 4는 "둘만의 시간" 전제다. 시간 제약이 있으면 같은 일원동·양재천 안에서 2~3시간으로.',
      places: ['hachitachi', 'signature-375', 'cafe-inthemood', 'cafe-alchemy', 'dongyang-teahouse', 'simjae-dogok', 'terredcafe-yangjae', 'sushiryu', 'bokdaegam', 'roomservice301', 'yangjaecheon', 'daemosan-jarakgil', 'daemosan-peak']
    },
    {
      n: 5,
      title: '수서역·탄천·광평로 나들이',
      subtitle: '집 가까운 평지 산책 + 한식·카페',
      who: '가족·아내와·아이와',
      travel: '도보 20~29분(1.3~1.9km)',
      duration: '2~4시간',
      ratio: '반반',
      strollerKid: '유모차 OK(평지 산책로)',
      day: '화 12/29(맑음), 수 12/30',
      tags: ['stroller', 'sunday', 'kids'],
      intro: '왜 여기인가 — 집(일원1동)에서 도보 20분이면 닿는 일원에코파크·탄천어울림공원과 수서역 상권을 묶은 코스. 탄천변이라 완만한 평지이고, 수서역사와 지하 1층에 식당·카페가 모여 있어 날씨가 급변해도 실내로 바로 들어갈 수 있다.',
      transit: [
        '도보: 집 → 일원에코파크 20분(1.3km) → 탄천어울림공원 2.4km → 수서역 0.7km → 집 2.1km (모두 Kakao 도보 경로 2026-12-28).',
        '수서역까지: 집에서 도보 29분(1.9km). 3호선·수인분당선·SRT가 만나 어디로든 되돌아오기 쉽다.'
      ],
      timeline: [
        { home: true, name: '집' },
        { name: '일원에코파크 (온실·연못)', note: '도보 20분 / 1.3km', place: 'ilwon-ecopark' },
        { name: '탄천어울림공원 산책', note: '2.4km · 평지 · 탄천변', place: 'tancheon-eoulrim' },
        { name: '수서역 점심', note: '수서역에서 도보 2~8분', place: 'cheonggukjang-boribap-suseo' },
        { name: '수서역 카페', note: '예: 스타벅스 수서역R점(평일 07:00 오픈)', place: 'sbux-suseo-r' },
        { home: true, name: '집', note: '수서역에서 도보 29분 / 1.9km' }
      ],
      views: [
        '일원에코파크: 탄천물재생센터 상부 복개공원(2017 개장) · 온실 식물원 · 연못 · 초화원 · 풋살장·족구장 · 평탄한 산책길(한국관광공사·서울시 2017 보도)',
        '탄천어울림공원: 수서동 722 탄천변 공원 · 탄천공원 개방화장실(수서동 722) · 광평교 남단 진출입로로 산책로 연결',
        '수서역: 3호선 · 수인분당선 · SRT 환승역 — 비·눈이 와도 역 대합실과 수서역사(지하 1층)로 피할 수 있음'
      ],
      tips: [
        '유모차: 일원에코파크 산책길과 탄천변은 평탄(한국관광공사·공원 안내 기준).',
        '겨울: 탄천변은 바람 길목 → 한낮 12~15시에 짧게. 체감이 낮으면 일원에코파크 온실·수서역사 실내로 전환.',
        '점심: 청국장과보리밥(11:00~21:00)·효미역(09:00~22:00)·플레이팅(06:00~21:00) 모두 일찍 문을 연다. 스미식당은 일요일 휴무.'
      ],
      winterTip: '겨울 팁 — 12/28(월) 눈 55%, 12/29(화) 맑음 2~-6°C 예보 기준: 맑은 화요일 한낮에 일원에코파크·탄천 산책, 눈 오는 날은 수서역사 실내(플레이팅·스타벅스·폴 바셋)만 묶어 다녀오기.',
      places: ['ilwon-ecopark', 'tancheon-eoulrim', 'cheonggukjang-boribap-suseo', 'hyomiyeok-suseo', 'seumi-sikdang', 'plating-suseo', 'sbux-suseo-r', 'paul-bassett-suseo', 'notime-for-you', 'starbucks-hagyeoul']
    },
    {
      n: 6,
      title: '삼성·코엑스·선정릉',
      subtitle: '실내 중심 · 지하 연결',
      who: '온 가족 / 눈·한파 날',
      travel: '마을버스 강남06 약 25~30분',
      duration: '4~6시간',
      ratio: '실내 85%',
      strollerKid: '유모차 OK(코엑스몰 지하 연결)',
      day: '월 12/28(눈), 목 12/31(눈)',
      tags: ['stroller', 'sunday', 'indoor', 'kids'],
      intro: '왜 여기인가 — 한파·눈 예보에 가장 안전한 실내 코스. 강남06번 마을버스로 집에서 25~30분이면 삼성역·코엑스에 닿고, 스타필드 코엑스몰 지하에서 별마당 도서관·아쿠아리움·식당·카페가 한 동선으로 이어진다. 눈이 그치면 바로 옆 선릉과 정릉 산책을 붙인다.',
      transit: [
        '강남06 마을버스: 집 → 삼성의료원사거리 승차(도보 4분) → 전시장 하차(10:13→10:26) → 도보 3분 = 약 30분(집→코엑스, 2026-12-28 10:00 출발 Google).',
        '삼성역 하차 기준 약 25분(10:13→10:25) — 코엑스몰 지하 연결통로로 이어짐.'
      ],
      timeline: [
        { home: true, name: '집 → 코엑스', note: '강남06 마을버스 약 25~30분' },
        { name: '별마당 도서관', note: '스타필드 코엑스몰 B1 · 10:30 오픈', place: 'byeolmadan-library' },
        { name: '점심: 코엑스몰 B1·별관', note: '무탄·일상정원·우도옥·중앙해장', place: 'mutan-coex' },
        { name: '씨라이프 코엑스 아쿠아리움', note: '10:00~20:00 · 실내', place: 'coex-aquarium' },
        { name: '카페: 테라로사·가배도·텟어텟·북앤레스트', note: '모두 일요일 영업', place: 'terarosa-coex' },
        { name: '선릉과 정릉 (눈 그치면)', note: '삼성역에서 도보 21분 / 1.3km · 월요일 휴무', place: 'seolleung-jeongneung' },
        { home: true, name: '귀가', note: '강남06 마을버스' }
      ],
      views: [
        '별마당 도서관: 스타필드 코엑스몰 B1 열린 도서관 · 매일 10:30~22:00 · 무료',
        '씨라이프 코엑스 아쿠아리움: 코엑스몰 안 · 매일 10:00~20:00(Google Maps) · 요금·유모차 대여는 공식 홈페이지 확인',
        '선릉과 정릉: 조선 왕릉 · 화~일 06:00~21:00 · 월요일 휴무 · 삼성역 도보 21분/1.3km'
      ],
      parking: [
        '코엑스·롯데월드몰과 달리 코엑스몰 주차요금은 확인하지 못했다 → 방문 전 주차 안내 확인.',
        '눈·한파 예보 날엔 차보다 강남06 마을버스(집에서 도보 4분 승차) 편함.'
      ],
      tips: [
        '실내: 별마당 도서관·아쿠아리움·코엑스몰 B1 식당가 모두 지하 연결통로로 이어져 유모차로 이동 가능.',
        '일요일 영업: 무탄·일상정원·우도옥·중앙해장(20:30까지)·테라로사·가배도·텟어텟·북앤레스트 모두 일요일 영업.',
        '선릉과 정릉은 월요일 휴무 — 12/28(월)에는 빼고, 12/29(화) 이후에 붙이기.'
      ],
      winterTip: '겨울 팁 — 12/28(월)·12/31(목) 눈 예보(55%, 77%) 날 코스 6이 정답. 실내 85%. 별마당 도서관(10:30 오픈) → 점심 → 아쿠아리움 → 카페 순서면 실내에서 반나절이 다 간다.',
      places: ['byeolmadan-library', 'coex-aquarium', 'seolleung-jeongneung', 'mutan-coex', 'ilsang-jeongwon-coex', 'udook-samseong', 'junghaejang-samseong', 'terarosa-coex', 'gabaedo-coex', 'tess-eotet', 'book-n-rest']
    },
    {
      n: 7,
      title: '올림픽공원·방이동 먹자골목·송리단길',
      subtitle: '넓은 산책로 + 맛집·카페',
      who: '가족·아내와',
      travel: '버스 3413 약 43분',
      duration: '4~6시간',
      ratio: '야외 70%',
      strollerKid: '유모차 OK(평지 산책로)',
      day: '화 12/29(맑음), 토 1/2',
      tags: ['stroller', 'sunday', 'kids'],
      intro: '왜 여기인가 — 올림픽공원은 43만 평 공원 안에 공식 조깅 코스 5개(1.3~4.3km)가 있고, 밖으로 나오면 방이동 먹자골목·송리단길 식당·카페가 이어진다. 산책 중간에 호반의 길(몽촌해자) 1.3km를 끼워 아이와 한 바퀴 돌기 좋다.',
      transit: [
        '3413번 버스: 집 → 래미안 개포 루체하임 승차(도보 5분) → 올림픽공원역 하차(10:14→10:42), 약 43분(2026-12-28 10:00 출발 Google).',
        '올림픽공원역(5·9호선)에서 공원까지 도보 18분 / 1.2km · 몽촌토성역(8호선)에서 몽촌해자 입구까지 도보 9분 / 0.6km.'
      ],
      timeline: [
        { home: true, name: '집 → 올림픽공원역', note: '버스 3413 약 43분' },
        { name: '몽촌호 호반의 길', note: '몽촌토성역 도보 9분 · 1.3km 한 바퀴', place: 'mongchon-lake' },
        { name: '올림픽공원 산책', note: '호반의 길·토성의 길 2.2km·젊음의 길 3.2km', place: 'olympic-park' },
        { name: '점심: 청와옥 본점', note: '한성백제역 3번 출구 도보 1~2분', place: 'cheongwaok' },
        { name: '카페: 앙떼띠·오쿠쿠·포모르', note: '방이동·송리단길', place: 'anteti-roastery' },
        { name: '송리단길 산책', note: '몽촌토성역에서 도보 22분 / 1.4km', place: 'songridan-gil' },
        { home: true, name: '귀가', note: '버스 3413' }
      ],
      views: [
        '올림픽공원 공식 산책·조깅 코스: 호반의 길 1,302m · 토성의 길 2,210m · 추억의 길 3,350m · 연인의 길 4,290m · 젊음의 길 3,150m',
        '몽촌해자 호반의 길: 평화의광장 → 곰말다리 → 소마미술관 → 평화의광장 · 수변무대 옆 음수대, 세계평화의문 양편 화장실(run-pick 정리)',
        '방이동 먹자골목: 태양곱창(새벽 2시까지) · 보승회관(24시간) · 홍교집 등 밤늦게까지 여는 식당이 모여 있음(Google Maps 2026-12-28)'
      ],
      parking: [
        '올림픽공원 주차장 요금은 확인하지 못했다 → 공원 홈페이지/현장 안내 확인.',
        '주말 낮엔 3413번 버스가 집에서 올림픽공원역까지 직행(약 43분)이라 차 없이도 편함.'
      ],
      tips: [
        '유모차: 몽촌해자 호반의 길(1.3km)과 주변 산책로는 넓고 평탄 — 다만 공원 일부 구간은 경사가 있으니 안내판 확인.',
        '일요일 영업: 청와옥·빈체로·태양곱창·태이재·앙떼띠·오쿠쿠·포모르·리프커피바 모두 일요일 영업(Google Maps 기준).',
        '아이와: 청와옥 어린이국수 5,000원 · 편백정식 16,000원(2026-12 기준).'
      ],
      winterTip: '겨울 팁 — 12/29(화) 맑음 2~-6°C에 야외 산책, 눈·한파 날이면 실내 비중을 늘려 식당·카페만. 해가 짧으니(일몰 17:21) 12:00~15:30 사이에 공원 산책을 끝내고 카페로 들어가기.',
      places: ['olympic-park', 'mongchon-lake', 'songridan-gil', 'cheongwaok', 'vincero-olympic', 'taeyang-gopchang', 'taeijae', 'anteti-roastery', 'okuku-bakery', 'pomor-bangi', 'leaf-coffee-bar']
    }
,
    {
      n: 8,
      title: '성수·서울숲·뚝섬 한강',
      subtitle: '숲 + 한강 + 성수동 맛집·카페',
      who: '가족·아내와·아이와',
      travel: '전철 31분 (대청역 3호선→도곡역 환승→수인분당선 서울숲역)',
      duration: '4~6시간',
      ratio: '야외 60% · 실내 40%',
      strollerKid: '유모차 OK(서울숲·한강 평지)',
      day: '화 12/29(맑음), 수 12/30(구름)',
      tags: ['stroller', 'sunday', 'kids'],
      intro: '왜 여기인가 — 집(일원1동)에서 대청역 3호선 → 도곡역 환승 → 수인분당선으로 서울숲역까지 31분(10:04→10:35, Google Maps 2026-12-28 10:00 기준). 숲·한강·성수동 맛집·카페가 한 동네에 있다. 서울숲 한 바퀴는 약 2.5~3km, 서울숲에서 뚝섬한강공원까지는 편도 약 3.5km(한겨레 2025-07)라 체력에 맞춰 숲만 또는 한강까지 고른다.',
      transit: [
        '집 → 대청역 도보 9분(524m) → 3호선 구파발 방면 10:14 → 도곡역 10:19 → 수인분당선 왕십리 방면 10:23 → 서울숲역 10:34. 총 31분(9.5km, Google Maps 2026-12-28 10:00 출발).',
        '서울숲역 3번 출구 → 서울숲 입구 도보 약 5분(서울숲컨서번시 공식) · 4번 출구에서 약 2분(2026-10 KforAll).',
        '뚝섬한강공원은 7호선 자양(뚝섬한강공원)역 2·3번 출구와 바로 연결(도보 1분) — 서울숲에서 걸어가면 편도 약 3.5km.'
      ],
      timeline: [
        { home: true, name: '집 → 서울숲역', note: '대청역 3호선 → 도곡역 환승 → 수인분당선 · 약 31분' },
        { name: '서울숲공원 산책', note: '서울숲역 3번 출구 도보 약 5분 · 한 바퀴 약 3km', place: 'seoul-forest-park' },
        { name: '점심: 성수다락 (양식) 또는 스시도쿠 더 성수', note: '성수역 도보 10분 / 서울숲역 5번 출구 5~7분', place: 'seongsu-darak' },
        { name: '카페: 5to7 성수본점 (수플레)', note: '서울숲역 5번 출구 도보 5분 · 12:00 오픈', place: '5to7-seongsu' },
        { name: '뚝섬한강공원 (체력껏)', note: '서울숲에서 편도 약 3.5km · 또는 자양역 2·3번 출구 바로', place: 'tukseom-hangang' },
        { name: '성수 카페 한 곳 더 (어니언·블루보틀·밀도)', note: '성수역·뚝섬역·서울숲역 도보 2~3분', place: 'onion-seongsu' },
        { home: true, name: '귀가', note: '서울숲역 → 도곡역 → 대청역 · 약 31분' }
      ],
      views: [
        '서울숲: 5개 테마 숲(문화예술·생태·습지·자연체험·한강수변) · 매일 24시간 무료 · 한 바퀴 약 2.5~3km (한겨레 2025-07·런픽 2026-06)',
        '뚝섬한강공원: 24시간 무료 강변 공원 · 자전거·피크닉·수상 레포츠 (2026-10 KforAll) · 서울숲에서 성수구름다리로 내려가는 길',
        '성수동 먹거리: 서울숲2길·서울숲4길·서울숲6길에 맛집·카페 밀집(서울숲역 5번 출구 도보 5~7분), 성수연무장길은 성수역 2번 출구 쪽'
      ],
      parking: [
        '서울숲 주차장 211면(무브노트) — 주차요금 미확인 → 방문 전 확인.',
        '집에서 서울숲역까지 전철 31분(대청역 도보 9분)이라 차 없이도 편함. 주말 낮 성수동 골목은 차가 막힌다.'
      ],
      tips: [
        '유모차: 서울숲 산책로·한강공원은 평지 위주 — 숲 안 흙길·데크는 비·눈에 미끄럼 주의.',
        '일요일 영업: 스시도쿠·성수다락·연남토마·할머니의 레시피·5to7·어니언·블루보틀·밀도 모두 일요일 영업(Google Maps 2026-12-28).',
        '아이와: 할머니의 레시피 쌈밥정식 15,000원·한우떡갈비정식 17,000원 / 성수다락 다락 오므라이스 17,000원 — 유아의자 있는 곳: 성수다락·스시도쿠·할머니의 레시피.',
        '동선: 서울숲역 도착 → 서울숲 2~3시간 → 점심 → 카페 → 한강은 편도 3.5km 중 일부만 다녀오기.'
      ],
      winterTip: '겨울 팁 — 12/29(화) 맑음 2~-6°C·12/30(수) 구름 2~-5°C에 야외. 서울숲 그늘·한강 바람 길목이라 11:00~15:30 사이에 숲·한강을 끝내고 점심·카페로 실내 전환(일몰 17:21~17:25).',
      places: ['seoul-forest-park', 'tukseom-hangang', 'seongsu-darak', 'sushidoku-seongsu', 'yeonnam-toma-seongsu', 'grandmothers-recipe', '5to7-seongsu', 'onion-seongsu', 'bluebottle-seongsu', 'mildo-seongsu']
    },
    {
      n: 9,
      title: '압구정·도산공원·가로수길',
      subtitle: '도심 산책 + 파스타·돈카츠·오코노미야키',
      who: '아내와·가족 / 눈·한파 아닌 날',
      travel: '버스 343 약 40분 (삼성의료원사거리 → 압구정역)',
      duration: '3~5시간',
      ratio: '야외 40% · 실내 60%',
      strollerKid: '유모차 가능(인도 좁은 구간 있음)',
      day: '화 12/29(맑음), 수 12/30(구름)',
      tags: ['sunday', 'indoor', 'kids'],
      intro: '왜 여기인가 — 집에서 도보 4분인 삼성의료원사거리에서 간선버스 343번을 타면 압구정역까지 22분, 총 40분(10:13→10:39, Google Maps 2026-12-28 10:00 기준). 도산공원(도산 안창호)·가로수길·세로수길을 한 동선으로 묶어 한낮 산책 뒤 파스타·돈카츠·오코노미야키·북경오리 중 골라 먹는 코스. 가로수길은 쇼핑 거리, 신사역 8번 출구에서 도산공원 옆으로 이어지는 뒷골목(세로수길)은 먹거리 거리다(비짓서울).',
      transit: [
        '343번 간선버스: 집 → 삼성의료원사거리 승차(도보 4분, 232m) 10:17 → 압구정역 3번 출구 10:38 → 도보 1분 = 총 40분(10:13→10:39, 8.7km, Google Maps 2026-12-28 10:00 출발).',
        '돌아올 때: 신사역 3호선 16:09 → 대청역 16:29(10개 역) → 도보 → 집, 총 30분(16:07→16:38, Google Maps 2026-12-28 16:00 기준).',
        '도산공원까지: 압구정역 2·3번 출구에서 약 882m(비짓서울) · 가로수길까지: 신사역 8번 출구에서 454m(비짓서울 2026-11).'
      ],
      timeline: [
        { home: true, name: '집 → 압구정역', note: '간선 343번 약 22분 + 도보 → 총 약 40분' },
        { name: '도산공원 산책', note: '압구정역 2·3번 출구 약 882m · 기념관 주중 10:00~18:00', place: 'dosan-park' },
        { name: '점심: 이태리국시 도산 (파스타·뇨끼)', note: '토·일 브레이크 없이 11:30~21:30', place: 'italy-guksi-dosan' },
        { name: '카페: 세시셀라 도산공원점', note: '도산공원 바로 옆 · 11:30~22:00', place: 'sessisella-dosan' },
        { name: '신사동 가로수길 산책', note: '신사역 8번 출구 454m · 압구정로 120 일대', place: 'garosu-gil' },
        { name: '카페: 뉴스틸페이퍼커피 또는 카페 키츠네', note: '가로수길 골목 · 신사역 8번 출구 쪽', place: 'newsteelpaper-garosu' },
        { home: true, name: '귀가', note: '신사역 3호선 → 대청역 · 약 30분' }
      ],
      views: [
        '도산공원: 도산 안창호 동상·기념관 · 기념관 10:00~18:00, 일요일·설날·추석·크리스마스 휴관(비짓서울)',
        '가로수길: 신사역 8번 출구 454m · 압구정로 120 일대 — 쇼핑·갤러리·카페(비짓서울 2026-11-20 수정)',
        '세로수길: 신사역 8번 출구에서 도산공원 옆으로 이어지는 뒷골목, 식당 밀집(비짓서울)'
      ],
      parking: [
        '가로수길·도산공원 일대 주차요금 미확인 → 방문 전 확인. 골목이 좁아 차보다 343번 버스가 편함.',
        '343번: 집 앞 삼성의료원사거리 정류장(도보 4분) → 압구정역 22분, 돌아올 때는 신사역 3호선 30분.'
      ],
      tips: [
        '유모차: 도산공원·가로수길 보도는 평지지만 가로수길 인도가 좁고 사람이 많아 주말 낮엔 번거로움(현장 기준).',
        '일요일 영업: 이태리국시·카츠바이콘반·핫쵸·미림양장·카페 공명·뉴스틸페이퍼·카페 키츠네·세시셀라 모두 일요일 영업(Google Maps 2026-12-28).',
        '아이와: 카츠바이콘반 로스카츠 17,000원·카츠카레 13,000원 / 핫쵸 오코노미야키 16,000~20,000원 — 미림양장·이태리국시는 예약 가능(뽈레).',
        '도산공원~가로수길은 직선 약 1.1km(도보 15분 안팎, 좌표 기준) — 중간에 핫쵸·카페 공명 등 세로수길 가게들이 있다.'
      ],
      winterTip: '겨울 팁 — 도산공원·가로수길은 야외 1~1.5시간만, 나머지는 식당·카페 실내. 12/29(화) 맑음 한낮 12~15시에 압구정역 → 도산공원 → 가로수길 순서로 걷고, 일몰(17:21~17:25) 전에 신사역으로 들어가기.',
      places: ['dosan-park', 'garosu-gil', 'italy-guksi-dosan', 'katsu-by-konban', 'hotcho-garosu', 'mirim-yangjang', 'cafe-gongmyeong-garosu', 'newsteelpaper-garosu', 'cafe-kitsune-seoul', 'sessisella-dosan']
    },
    {
      n: 10,
      title: '판교·분당 정자동 카페거리',
      subtitle: '카페골목 + 율동공원 호수 산책',
      who: '아내와·가족 / 한낮 산책',
      travel: '전철 45분 (대청역 3호선→양재역 환승→신분당선 정자역)',
      duration: '4~5시간',
      ratio: '야외 30% · 실내 70%',
      strollerKid: '유모차 OK(카페거리·공원 평지)',
      day: '화 12/29(맑음), 수 12/30(구름)',
      tags: ['stroller', 'sunday', 'indoor', 'kids'],
      intro: '왜 여기인가 — 집(일원1동)에서 대청역 3호선 → 양재역 환승 → 신분당선으로 정자역까지 45분(10:04→10:49, Google Maps 2026-12-28 10:00 기준). 정자역 5번 출구에서 도보 4분(264m)이면 정자동 카페거리 — 정자일로 210~240과 정자일로213번길에 카페·베이커리·식당이 골목으로 모여 있다. 한 정거장 더 나가면 율동공원(호수 순환로 1.8km)이 있어 반나절이면 카페거리만, 하루면 호수 산책까지 묶는다.',
      transit: [
        '대청역 3호선(구파발 방면) 10:14 → 양재역 10:23 → 신분당선(광교 방면) 10:27 → 정자역 10:44 → 5번 출구 → 도보 4분(264m) → 정자동 카페거리 10:49. 총 45분(21.3km, Google Maps 2026-12-28 10:00 출발).',
        '돌아올 때: 정자역 16:08 → 양재역 16:25 → 3호선(오금 방면) 16:30 → 대청역 16:39 → 도보 9분(524m) → 집, 총 46분(16:02→16:48, Google Maps 2026-12-28 16:00 기준).',
        '카페거리 안: 정자역 5번 출구에서 버터앤쉘터 도보 5분(326m)·제주클래식 도보 9분(546m)·효원식당 410m — 나머지 가게는 직선거리로 표기.',
        '율동공원: 정자역에서 버스 17번 약 51분(13:10→13:50, 5.6km) · 집에서 바로는 대모산입구역 수인분당선 10:18 → 서현역 10:40 → 602-1A 10:51 → 율동공원 11:04 → 도보 11분, 총 75분(Google Maps 2026-12-28 10:00 기준).'
      ],
      timeline: [
        { home: true, name: '집 → 정자역', note: '대청역 3호선 → 양재역 환승 → 신분당선 · 약 45분' },
        { name: '정자동 카페거리 산책', note: '정자역 5번 출구 도보 4분/264m · 정자일로 210~240 일대', place: 'jeongja-cafe-street' },
        { name: '점심: 제주클래식 분당점 또는 효원식당', note: '제주 흑돼지(일 휴무) · 등갈비찜 효원식당', place: 'jeju-classic-bundang' },
        { name: '카페: 버터앤쉘터 (버터샌드·쿠키)', note: '정자역 5번 출구 도보 5분 · 매일 10:00~22:00', place: 'butter-shelter-bundang' },
        { name: '브레젠트 베이커리에서 빵 사기', note: '하나플라자 1층 · 정자역 5번 출구 직선 약 250m', place: 'bregent' },
        { name: '율동공원 호수 한 바퀴 (체력껏)', note: '정자역에서 버스 17번 약 51분 · 호수 순환로 1.8km', place: 'yuldong-park' },
        { home: true, name: '귀가', note: '정자역 → 양재역 → 대청역 · 약 46분' }
      ],
      views: [
        '정자동 카페거리: 정자역 5번 출구에서 도보 4분(264m) — 정자일로 210~240·정자일로213번길 일대에 카페·베이커리·식당이 골목으로 모여 있다(Google Maps 2026-12-28).',
        '율동공원: 성남시 안내 호수 주변 산책로 1.8km 순환 — 러닝온 1.8km(오르막 합 13m)·무브노트 경로선 3.9km(안내 1.8~2km)·루트핏 1.8km(평지 98%)로 자료가 갈린다. 번지점프대·책테마파크·황톳길.',
        '정자역: 신분당선·수인분당선 환승역 — 양재역 4정거장(17분), 수내·서현역 1~2정거장.'
      ],
      parking: [
        '율동공원 B주차장(무브노트 출발점) — 주차요금 미확인 → 현장 확인.',
        '정자동 카페거리 골목은 주차가 어렵다 — 버터앤쉘터 건물 주차 2시간 가능(2025 후기)·브레젠트 주차 유료(핫플) → 매장별 확인.',
        '집에서 전철 45분이라 차 없이도 편함 — 정자역 5번 출구와 카페거리가 264m.'
      ],
      tips: [
        '유모차: 카페거리 보도와 율동공원 호수 산책로는 평지 — 공원 흙길·황톳길은 비·눈에 미끄럼 주의.',
        '일요일 영업: 버터앤쉘터·카페엠·브레젠트·땡큐한·불고기미식관·효원식당은 일요일 영업(Google Maps 2026-12-28) · 제주클래식·스시언은 일요일 휴무 → 일요일에 가면 효원식당·불고기미식관으로.',
        '아이와: 효원제육한상 9,900원·곤드레나물밥(2인) 6,000원·계란찜 4,000원 / 버터앤쉘터 버터샌드 3,200원·버터바 4,700원 / 브레젠트 수제팥빵 3,000원 — 브레젠트는 포장 가능.',
        '동선: 정자역 5번 출구 → 카페거리 산책 → 점심 → 카페 → (선택) 율동공원 호수 한 바퀴 → 정자역. 율동공원을 넣으면 버스 왕복으로 1시간 40분이 더 든다 → 반나절이면 카페거리만.',
        '메뉴·가격 출처: 네이버 플레이스 등록(2026-10), 식신·뽈레·다이닝코드·eatrank·가자고서치(2026-11) — 방문 전 확인.'
      ],
      winterTip: '겨울 팁 — 12/29(화) 맑음 2~-6°C·12/30(수) 구름 2~-5°C에 야외. 정자동 카페거리는 골목이라 바람이 덜하고, 율동공원 호수는 그늘·바람 길목 → 12:00~15:30 사이에 호수 산책을 끝내고 카페로 들어가기(일몰 17:21~17:25).',
      places: ['jeongja-cafe-street', 'yuldong-park', 'jeju-classic-bundang', 'bulgogi-misikgwan', 'hyowon-sikdang-bundang', 'sushieon', 'butter-shelter-bundang', 'cafe-m', 'bregent', 'thankyouhan']
    }

  ];


  /* ─────────────── 러닝+카페 루트 (2026-12-28) — 일원1동 출발 ─────────────── */
  var RUN_ROUTES = [
    {
      id: 'run-4k-recovery', name: '회복 4.4km — 마루공원·일원역 + 카페알케미',
      dist: '약 4.4km', time: '약 24~29분 (5:30~6:30/km)',
      level: '아주 쉬움 · 평지', surface: '동네 보도·공원 산책로 (신호등 몇 곳)',
      lights: '가로등 있는 동네 길 — 일출 후~일몰 전(17:21) 권장',
      summary: '몸이 무거운 날 회복 조깅. 마루공원 한 바퀴 → 일원역 → 집 앞 카페알케미에서 커피로 마무리.',
      legs: [
        { name: '집 → 마루공원', km: '1.0km' },
        { name: '마루공원 → 일원역', km: '1.8km' },
        { name: '일원역 → 카페알케미 (집 앞 경유: 1.0 + 0.3)', km: '1.3km' },
        { name: '카페알케미 → 집', km: '0.3km' }
      ],
      timeline: [
        { home: true, name: '집' },
        { name: '마루공원', note: '1.0km · 잔디밭·놀이터 옆길', place: 'maru-park' },
        { name: '일원역', note: '1.8km · 분당선 일원역' },
        { name: '카페알케미', note: '1.3km(집 앞 경유) · 카페 스톱', place: 'cafe-alchemy' },
        { home: true, name: '집', note: '0.3km' }
      ],
      cafe: 'cafe-alchemy',
      cafeTip: '월~금 11:00 오픈 · 토·일 12:00 오픈 · 일요일 영업 — 집에서 0.3km.',
      tips: [
        '거리 합: 1.0 + 1.8 + 1.3 + 0.3 = 4.4km (일원역→카페알케미 1.3km는 일원역→집 1.0km + 집→카페 0.3km 합, Kakao 도보 경로 2026-12-28).',
        '신호등·횡단보도 몇 곳 — 아침·저녁 시간엔 차량 적은 골목 위주로.',
        '회복런은 페이스 여유 있게(6:30~7:00/km), 다음 날 훈련 부담 줄이기.'
      ],
      map: 'https://map.kakao.com/link/by/walk/%EC%B6%9C%EB%B0%9C,37.4836,127.0844/%EB%8F%84%EC%B0%A9,37.4969,127.0805',
      tags: ['sunday']
    },
    {
      id: 'run-5k-ilwon', name: '가볍게 5.1km — 마루공원·대모산 자락길 입구·일원역 한 바퀴',
      dist: '약 5.1km', time: '약 28~33분 (5:30~6:30/km)',
      level: '쉬움 · 평지 + 완만한 내림', surface: '동네 보도·공원길·아스팔트 (신호등 적음)',
      lights: '가로등 있는 동네 길 — 해 있는 시간 권장',
      summary: '집에서 가볍게 돌아오는 기본 5km. 마루공원 → 대모산 자락길 입구(일원장미공원) → 일원역 폴 바셋 일원역점에서 커피 한 잔.',
      legs: [
        { name: '집 → 마루공원', km: '1.0km' },
        { name: '마루공원 → 대모산 자락길 입구(일원장미공원)', km: '2.4km' },
        { name: '입구 → 일원역', km: '0.6km' },
        { name: '일원역 → 폴 바셋 일원역점 → 집', km: '1.1km' }
      ],
      timeline: [
        { home: true, name: '집' },
        { name: '마루공원', note: '1.0km · 잔디밭·놀이터 옆길', place: 'maru-park' },
        { name: '대모산 자락길 입구(일원장미공원)', note: '2.4km · 데크길 진입로', place: 'daemosan-jarakgil' },
        { name: '폴 바셋 일원역점', note: '0.6km + 0.1km · 카페 스톱', place: 'paul-bassett-ilwon' },
        { home: true, name: '집', note: '1.0km' }
      ],
      cafe: 'paul-bassett-ilwon',
      cafeTip: '평일 07:00 오픈 · 주말 08:00 오픈 · 일요일 영업 — 아침 러닝 뒤 첫 커피.',
      tips: [
        '거리 합: 1.0 + 2.4 + 0.6 + 1.1 = 5.1km (Kakao 도보 경로 2026-12-28 조회).',
        '자락길 입구에서 데크길로 들어가 짧게 돌아오면 거리 조절 가능 — 겨울 데크는 얼음 주의.',
        '일원역 구간은 신호등 1~2곳, 대모산 방향은 오르내리막이 조금 있음.'
      ],
      map: 'https://map.kakao.com/link/by/walk/%EC%B6%9C%EB%B0%9C,37.4836,127.0844/%EB%8F%84%EC%B0%A9,37.4969,127.0805',
      tags: ['sunday']
    },
    {
      id: 'run-9k-yangjaecheon', name: '양재천 8.8km — 영동6교·영동4교 왕복 + 스타벅스 학여울역점',
      dist: '약 8.8km', time: '약 48~57분 (5:30~6:30/km)',
      level: '보통 · 하천 평지', surface: '보도 + 양재천 산책로 (하천 구간 무신호, 다리 진입로 경사)',
      lights: '하천변 가로등 — 겨울·야간엔 상단 둑길(양재천길)이 밝고 바람 막힘',
      summary: '집 → 양재천(영동6교) → 영동4교까지 갔다가 되돌아와 학여울역 스타벅스에서 커피. 하천 평지라 페이스 훈련에 좋다.',
      legs: [
        { name: '집 → 양재천 (영동6교)', km: '1.9km' },
        { name: '영동6교 → 영동4교', km: '1.8km' },
        { name: '영동4교 → 영동6교 (복귀)', km: '1.8km' },
        { name: '영동6교 → 스타벅스 학여울역점', km: '0.9km' },
        { name: '스타벅스 학여울역점 → 집', km: '2.4km' }
      ],
      timeline: [
        { home: true, name: '집' },
        { name: '양재천산책길 (영동6교)', note: '1.9km', place: 'yangjaecheon' },
        { name: '영동4교', note: '1.8km · 반환점', place: 'yangjaecheon' },
        { name: '스타벅스 학여울역점', note: '0.9km · 카페 스톱 (학여울역)', place: 'starbucks-hagyeoul' },
        { home: true, name: '집', note: '2.4km' }
      ],
      cafe: 'starbucks-hagyeoul',
      cafeTip: '매일 07:00~22:00 · 일요일 영업 — 학여울역에서 3호선으로 귀가해도 된다.',
      tips: [
        '거리 합: 1.9 + 1.8 + 1.8 + 0.9 + 2.4 = 8.8km (Kakao 도보 경로 2026-12-28 조회).',
        '영동6교 ↔ 영동4교 구간(1.8km)을 반복하면 페이스·인터벌 조절이 쉽다. 서울둘레길 양재천 코스 전체는 7.8km(서울시 안내).',
        '화장실: 이동식 영동2·3·4·6교 / 고정식 학여울공원. 하천은 바람 길목이라 겨울엔 상단 둑길로.'
      ],
      map: 'https://map.kakao.com/link/by/walk/%EC%B6%9C%EB%B0%9C,37.4836,127.0844/%EB%8F%84%EC%B0%A9,37.4917,127.0701',
      tags: ['sunday']
    },
    {
      id: 'run-7k-daemosan', name: '대모산 7.1km — 일원장미공원·대모산 숲길 업힐 + 카페알케미',
      dist: '약 7.1km', time: '약 45~60분 (업힐 포함)',
      level: '어려움 · 업힐·내리막', surface: '보도 + 등산로·데크 (계단·흙길, 겨울 얼음 주의)',
      lights: '산길은 조명 없음 — 반드시 해 있는 시간(일출 후~일몰 전)에',
      summary: '집 → 일원장미공원(대모산 입구) → 대모산 숲길 오르내리기 → 일원동 카페알케미. 언덕 훈련 겸 회복 걷기용.',
      legs: [
        { name: '집 → 대모산 입구(일원장미공원)', km: '1.6km' },
        { name: '입구 → 정상 방향 (대모산 숲길 안내 편도)', km: '약 1.6km' },
        { name: '하산 → 입구', km: '약 1.6km' },
        { name: '입구 → 카페알케미', km: '2.0km' },
        { name: '카페알케미 → 집', km: '0.3km' }
      ],
      timeline: [
        { home: true, name: '집' },
        { name: '대모산 자락길 입구 · 일원장미공원', note: '1.6km · 엘리베이터 있는 진입로', place: 'daemosan-jarakgil' },
        { name: '대모산 숲길 (업힐)', note: '약 1.6km 편도 · 서울시 안내 50분(걷기)', place: 'daemosan-peak' },
        { name: '카페알케미', note: '2.0km · 카페 스톱', place: 'cafe-alchemy' },
        { home: true, name: '집', note: '0.3km' }
      ],
      cafe: 'cafe-alchemy',
      cafeTip: '월~금 11:00 오픈 · 토·일 12:00 오픈 · 일요일 영업 — 업힐 후 늦은 오전 커피.',
      tips: [
        '거리 합: 1.6 + 1.6 + 1.6 + 2.0 + 0.3 = 7.1km — 산길 편도 1.6km는 서울시 대모산 숲길 안내(1.6km·50분·초급, 중산고 옆 입구 기준)를 참고한 값이라 실제와 조금 다를 수 있음.',
        '완만하게: 대모산 자락길(무장애 데크 1.3km 왕복 2.6km)만 돌면 약 6.5km(1.6 + 2.6 + 2.0 + 0.3).',
        '겨울 산길은 그늘·얼음 구간 주의 · 물·장갑 필수. 정상까지 오르막은 블로그 기준 성인 약 30분.'
      ],
      map: 'https://map.kakao.com/link/by/walk/%EC%B6%9C%EB%B0%9C,37.4836,127.0844/%EB%8F%84%EC%B0%A9,37.4806,127.081',
      tags: ['sunday']
    },
    {
      id: 'run-9k-tancheon', name: '탄천·수서 9.5km — 탄천어울림공원 → 스타벅스 학여울역점',
      dist: '약 9.5km', time: '약 52~62분 (5:30~6:30/km)',
      level: '보통 · 하천 평지', surface: '보도 + 탄천변 산책로 (하천 구간 무신호, 자전거 통행 주의)',
      lights: '하천변 가로등 — 일부 어두운 구간 있음, 야간엔 밝은 길로',
      summary: '집 → 탄천어울림공원 → 탄천을 따라 학여울역 스타벅스까지. 평지 하천길로 거리를 쌓기 좋다.',
      legs: [
        { name: '집 → 탄천어울림공원', km: '2.6km' },
        { name: '탄천어울림공원 → 스타벅스 학여울역점 (탄천 따라)', km: '4.5km' },
        { name: '스타벅스 학여울역점 → 집', km: '2.4km' }
      ],
      timeline: [
        { home: true, name: '집' },
        { name: '탄천어울림공원', note: '2.6km · 탄천변 산책로 진입', place: 'tancheon-eoulrim' },
        { name: '스타벅스 학여울역점', note: '4.5km · 카페 스톱 (탄천 합류부)', place: 'starbucks-hagyeoul' },
        { home: true, name: '집', note: '2.4km' }
      ],
      cafe: 'starbucks-hagyeoul',
      cafeTip: '매일 07:00~22:00 · 일요일 영업 — 학여울역 3호선 타고 귀가도 가능.',
      tips: [
        '거리 합: 2.6 + 4.5 + 2.4 = 9.5km (Kakao 도보 경로 2026-12-28 조회).',
        '짧게: 일원에코파크 1.3km → 탄천어울림공원 2.4km → 수서역 스타벅스 수서역R점 0.7km → 집 2.1km = 약 6.5km.',
        '탄천변 개방화장실(수서동 722). 자전거도로와 겹치는 구간은 보행자 쪽으로.'
      ],
      map: 'https://map.kakao.com/link/by/walk/%EC%B6%9C%EB%B0%9C,37.4836,127.0844/%EB%8F%84%EC%B0%A9,37.4874195,127.1062745',
      tags: ['sunday']
    },
    {
      id: 'run-13k-seokchon', name: '장거리 13.3km — 양재천·탄천·석촌호수 한 바퀴 + 카페드로잉',
      dist: '약 13.3km', time: '약 1시간 13분~1시간 26분 (5:30~6:30/km)',
      level: '어려움 · 장거리 평지', surface: '보도 + 양재천·탄천·석촌호수 산책로 (도로 건너는 구간 있음)',
      lights: '하천·호수 조명 · 야간엔 밝은 길 위주, 겨울 해 지기 전 출발 권장',
      summary: '집 → 양재천(영동6교) → 탄천 합류부 거쳐 석촌호수 → 호수 한 바퀴 → 카페드로잉. 장거리 훈련날 쓰는 코스.',
      legs: [
        { name: '집 → 양재천 (영동6교)', km: '1.9km' },
        { name: '영동6교 → 석촌호수 (양재천·탄천 합류부 거쳐)', km: '4.5km' },
        { name: '석촌호수 한 바퀴', km: '2.5km' },
        { name: '카페드로잉 → 집', km: '4.4km' }
      ],
      timeline: [
        { home: true, name: '집' },
        { name: '양재천산책길 (영동6교)', note: '1.9km', place: 'yangjaecheon' },
        { name: '석촌호수 한 바퀴', note: '4.5km + 2.5km · 2.5km 순환', place: 'seokchon-lake' },
        { name: '카페드로잉 석촌호수점', note: '카페 스톱 · 호수 남쪽', place: 'cafe-drawing' },
        { home: true, name: '집', note: '4.4km (또는 버스 3413·지하철로 귀가)' }
      ],
      cafe: 'cafe-drawing',
      cafeTip: '매일 09:30~23:30 · 일요일 영업 — 브런치 21,900원대 · 아메리카노 5,900원(2026-08 블로그).',
      tips: [
        '거리 합: 1.9 + 4.5 + 2.5 + 4.4 = 13.3km (Kakao 도보 경로 합산 기준 — 합류부~호수 구간 실제 길과는 조금 다를 수 있음).',
        '귀가가 길면 카페드로잉에서 4.4km 대신 버스 3413 또는 8·9호선으로 돌아와도 된다.',
        '석촌호수는 100m 간격 거리 표시(서울 공식관광) — 랩 조절이 쉽다. 카페드로잉 건물 지하주차 2시간 무료(기존 조사).'
      ],
      map: 'https://map.kakao.com/link/by/walk/%EC%B6%9C%EB%B0%9C,37.4836,127.0844/%EB%8F%84%EC%B0%A9,37.4917,127.0701',
      tags: ['sunday']
    },
    {
      id: 'run-108-seoulforest', name: '서울숲·뚝섬 한강 원정 10.6km — 서울숲 한 바퀴 + 한강 왕복 + 5to7 수플레',
      dist: '약 10.6km', time: '약 58~69분 (5:30~6:30/km)',
      level: '보통 · 평지 (서울숲 완만한 흙길·데크)',
      surface: '서울숲 흙길·나무데크 + 한강 자전거길·보도 (자전거 통행 주의)',
      lights: '서울숲·한강공원 가로등 있음 — 겨울엔 해 있는 시간(일몰 17:21~17:25)에',
      start: '서울숲역 3번 출구 (집에서 전철 약 31분)',
      summary: '집 → 서울숲역(전철 31분) → 서울숲 한 바퀴 → 뚝섬한강공원 왕복 → 5to7 성수본점 수플레로 마무리. 숲과 한강을 한 번에 뛰는 원정 코스.',
      legs: [
        { name: '서울숲역 → 서울숲 입구', km: '약 0.3km' },
        { name: '서울숲 한 바퀴', km: '약 3.0km' },
        { name: '서울숲 → 뚝섬한강공원 (편도)', km: '약 3.5km' },
        { name: '뚝섬한강공원 → 서울숲역 (복귀)', km: '약 3.5km' },
        { name: '서울숲역 → 5to7 성수본점 (경유) → 서울숲역', km: '약 0.3km' }
      ],
      timeline: [
        { home: true, name: '집 → 서울숲역', note: '대청역 3호선 → 도곡역 환승 → 수인분당선 · 약 31분 (10:04→10:35)' },
        { name: '서울숲공원', note: '약 0.3km · 서울숲역 3번 출구 도보 약 5분', place: 'seoul-forest-park' },
        { name: '서울숲 한 바퀴', note: '약 3.0km · 한겨레 2025·런픽 2026 약 3km', place: 'seoul-forest-park' },
        { name: '뚝섬한강공원', note: '편도 약 3.5km · 한강 자전거길', place: 'tukseom-hangang' },
        { name: '5to7 성수본점', note: '서울숲역 5번 출구 도보 5분 · 카페 스톱', place: '5to7-seongsu' },
        { home: true, name: '귀가', note: '서울숲역 → 도곡역 → 대청역 · 전철 약 31분' }
      ],
      cafe: '5to7-seongsu',
      cafeTip: '매일 12:00~21:00 · 일요일 영업 — 서울숲역 5번 출구 도보 5분(316m). 망고스틴 수플레 28,000원·생망고 수플레 23,000원.',
      tips: [
        '거리 합: 0.3 + 3.0 + 3.5 + 3.5 + 0.3 = 약 10.6km — 서울숲 한 바퀴 약 3.0km(한겨레 2025-07·런픽 2026-06), 서울숲→뚝섬한강공원 편도 약 3.5km(한겨레 2025-07). 서울숲역↔입구·카페 구간 0.3km는 직선거리 기준(서울숲 공식: 서울숲역 3번 출구 도보 약 5분).',
        '짧게: 서울숲 한 바퀴(약 3km)만 돌고 5to7에서 마무리 — 약 3.6km, 20~23분.',
        '중간에 그만두려면 뚝섬한강공원 쪽 7호선 자양(뚝섬한강공원)역 2·3번 출구(바로 연결)로 나와 전철로 돌아와도 된다.',
        '집 → 서울숲역 전철: 대청역 3호선 10:14 → 도곡역 10:19 → 수인분당선 10:23 → 서울숲역 10:34 (31분, Google Maps 2026-12-28 10:00 기준). 귀가도 같은 역 방향.'
      ],
      map: 'https://map.kakao.com/link/by/walk/%EC%84%9C%EC%9A%B8%EC%88%B2%EC%97%AD,37.5431275,127.0445665/%EC%84%9C%EC%9A%B8%EC%88%B2%EA%B3%B5%EC%9B%90,37.5443878,127.0374424',
      tags: ['sunday']
    }

  ];

  /* ─────────────── 서울·근교 유명 러닝코스 (2026-12-28) ─────────────── */
  var RUN_SPOTS = [
    /* 강남·송파 (4) */
    {
      id: 'spot-olympicpark', region: 'gangnam', name: '올림픽공원 조깅 코스 5개', sub: '공원 순환 · 호반·토성·젊음의 길',
      area: '송파구 방이동 · 올림픽로 424',
      dist: '1.3km(호반) ~ 4.3km(연인) · 5개 코스', surface: '아스팔트·보도블록·흙길 혼합 (완만한 오르내림)', level: '초급~중급',
      lights: '야간 조명 미확인 · 공원 안쪽 도보 출입 05:00~22:00(run-pick)',
      access: '5·9호선 올림픽공원역 3·4번 출구 / 8호선 몽촌토성역 1번 출구 · 화장실·음수대',
      fromHome: '버스 3413 약 43분 (10:14→10:42, 올림픽공원역)',
      rating: 4.6, reviews: 3072, hours: '매일 05:00~24:00', addr: '송파구 올림픽로 424',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/8023565' }],
      tips: [
        '공식 코스: 호반의 길 1,302m · 토성의 길 2,210m · 추억의 길 3,350m · 연인의 길 4,290m · 젊음의 길(자전거 순환도로) 3,150m (올림픽공원 홈페이지)',
        '마라톤 대회가 열리는 젊음의 길은 외곽 순환도로 — 긴 거리 훈련에 적합',
        '출처: 올림픽공원 홈페이지(ksponco.or.kr) · run-pick 정리(2026-10)'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-seokchon', region: 'gangnam', name: '석촌호수 한 바퀴', sub: '호수 순환 · 초보 러너 첫 코스',
      area: '송파구 잠실 · 송파나루길 206',
      dist: '2.5km (한 바퀴) · 두 바퀴 5km', surface: '아스팔트 조깅로 · 평지', level: '쉬움',
      lights: '호수변 조명 · 100m 간격 거리·방향 표시(서울 공식관광)',
      access: '2·8호선 잠실역 2·3번 출구 도보 5분 / 8·9호선 석촌역',
      fromHome: '약 38분 (강남05→송파역→303, 잠실역)',
      rating: 4.5, reviews: 5177, hours: '24시간', addr: '송파구 송파나루길 206',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=13750433432067094988' }],
      tips: [
        '한 바퀴 2.5km · 100m 간격으로 트랙 길이·보행자 방향 표시(서울 공식관광)',
        '주변 롯데월드타워·카페거리 — 러닝 후 카페 한 잔 동선이 자연스럽다(서울 공식관광)',
        '출처: 서울 공식관광(korean.visitseoul.net) · Runflake(2025-04)'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-yangjaecheon', region: 'gangnam', name: '양재천 러닝코스 (영동6교~영동2교)', sub: '하천 평지 · 페이스 훈련',
      area: '강남구 개포동~서초구 양재동 · 양재천',
      dist: '영동6교→영동2교 2.6km(편도) · 왕복 5.2km · 서울둘레길 양재천 7.8km',
      surface: '하천 산책로 (수변 자전거길·중단·상단 둑길) · 평지', level: '쉬움',
      lights: '하천변 가로등 · 겨울·야간엔 상단 둑길(양재천길)이 밝고 바람 막힘',
      access: '3호선 학여울역 1번 출구 → 대치교 방향 / 분당선 개포동역 2·3번 출구 약 100m',
      fromHome: '도보 31분 / 1.9km (영동6교)',
      rating: 4.3, reviews: 15, hours: '이용시간 제한 없음 (서울시 안내)', addr: '강남구 개포동 648 (영동6교 옆)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=10179071964827552938' }],
      tips: [
        '서울둘레길 강남구 양재천 코스 7.8km / 약 2시간 / 초급 · 유모차·휠체어 이용 가능(서울시 안내)',
        '이동식 화장실 영동2·3·4·6교, 고정식 학여울공원·출발마당 — 미리 들르기',
        '출처: 서울시 서울둘레길 안내 · Kakao 도보 경로(영동6교→영동4교 1.8km, 2026-12-28)'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-tancheon', region: 'gangnam', name: '탄천 서울 구간 (탄천어울림공원~학여울)', sub: '하천 직선 · 무신호 장거리',
      area: '강남구 수서동~대치동 · 탄천',
      dist: '탄천어울림공원→스타벅스 학여울역점 4.5km (편도)',
      surface: '하천 둔치 산책로·자전거길 분리 · 평지', level: '쉬움~중급 (거리 조절)',
      lights: '하천변 조명 — 일부 어두운 구간 있음(미확인)',
      access: '수서역 · 3호선 학여울역 · 탄천어울림공원(광평교 남단 진출입로)',
      fromHome: '탄천어울림공원까지 도보 40분 / 2.6km',
      rating: 4.3, reviews: 26, hours: '미확인', addr: '강남구 수서동 722 (탄천어울림공원)',
      maps: [{ label: '지도 열기 ↗', url: 'https://place.map.kakao.com/669072391' }],
      tips: [
        '탄천은 성남~서울을 잇는 하천 — 서울 구간은 수서·일원에서 학여울 방향으로 이어짐',
        '탄천공원 개방화장실(수서동 722) 있음',
        '출처: Kakao Map·Google Maps 2026-12-28 · Kakao 도보 경로(탄천어울림공원→학여울 4.5km)'
      ],
      tags: ['sunday']
    },
    /* 한강 (4) */
    {
      id: 'spot-banpo', region: 'river', name: '반포한강공원 (달빛무지개분수)', sub: '한강 평지 · 야경 러닝',
      area: '서초구 신반포로11길 40',
      dist: '공원 길이 7.2km (편도 끝~끝) · 왕복 14.4km', surface: '한강 강변 산책로 · 평지 (자전거도로 분리 구간)', level: '쉬움',
      lights: '야간 조명 · 달빛무지개분수(총길이 1,140m, 세계 최장 교량분수)',
      access: '3·7·9호선 고속터미널역 8-1·8-2번 출구 · 안내센터 02-3780-0541',
      fromHome: '약 39분 (3호선 대청역 → 고속터미널)',
      rating: 4.4, reviews: 7996, hours: '24시간', addr: '서초구 신반포로11길 40',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=17126176669691147798' }],
      tips: [
        '서울시 공원 길이 7.2km — 반포대교 잠수교 왕복이 약 1.5km라 거리 조절이 쉽다(Runflake)',
        '분수 운영 시간대엔 사람이 몰림 — 속도 훈련은 한산한 시간에(공원 안내 정리)',
        '출처: 서울시 미래한강본부 공식 자료(2026-09 확인 정리) · Runflake(2024-08)'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-yeouido', region: 'river', name: '여의도한강공원', sub: '한강 평지 · 10K·하프 준비',
      area: '영등포구 여의동로 330',
      dist: '공원 길이 8.4km · 여의도 둘레길 8.4km', surface: '강변 산책로 · 평지 · 여의롤장 러닝트랙',
      level: '쉬움',
      lights: '야간 조명 · 여의나루역 러너스테이션(물품보관함·샤워실)',
      access: '5호선 여의나루역(공원 바로 옆) · 안내센터 02-3780-0561',
      fromHome: '약 66분 (3호선 대청역 → 고속터미널 → 360번 버스)',
      rating: 4.5, reviews: 18553, hours: '24시간', addr: '영등포구 여의동로 330',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=11878392033566344492' }],
      tips: [
        '서울시 공원 길이 8.4km · 5호선 여의나루역이 공원에 붙어 있다(Runflake)',
        '여의나루역 러너스테이션(2024-05 개소) — 물품보관함 58개·탈의실(Runflake 2024-08)',
        '출처: 서울시 미래한강본부 공식 자료 · Runflake(2024-08)'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-tukseom', region: 'river', name: '뚝섬한강공원', sub: '한강 최장 구간 · LSD 장거리',
      area: '광진구 강변북로 139',
      dist: '공원 길이 11.5km (편도 끝~끝) · 왕복 23km', surface: '강변 산책로 · 평지', level: '중급 (거리 위주)',
      lights: '야간 조명 — 구간별 상이(미확인)',
      access: '7호선 뚝섬유원지역 · 자양역(7호선) 2·3번 출구 · 안내센터 02-3780-0521',
      fromHome: '약 48분 (강남06→삼성역→2호선 건대입구)',
      rating: 4.6, reviews: 811, hours: '24시간', addr: '광진구 강변북로 139',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=9887225714262480147' }],
      tips: [
        '한강공원 4곳 중 가장 긴 공원 길이 11.5km(서울시 미래한강본부)',
        '체력단련장·X게임장·인공암벽장 등 운동시설(공원 소개)',
        '출처: 서울시 미래한강본부 공식 자료 정리'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-jamsil-riverside', region: 'river', name: '잠실한강공원', sub: '한강 평지 · 첫 5K',
      area: '송파구 한가람로 65',
      dist: '공원 길이 4.8km (편도) · 왕복 9.6km', surface: '강변 산책로 · 평지', level: '쉬움 (첫 5K 추천)',
      lights: '야간 조명(공원) · 잠실대교~청담대교 강변 산책로 3.2km(편도)',
      access: '2호선 잠실나루역 3·4번 출구 도보 8분 · 2·8호선 잠실역 5·6번 출구 도보 15분 · 안내센터 02-3780-0511',
      fromHome: '약 47분 (강남05→송파역→3317)',
      rating: 4.5, reviews: 4445, hours: '24시간', addr: '송파구 한가람로 65',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=9176166987598102470' }],
      tips: [
        '서울시 공원 길이 4.8km — 끝~끝 왕복 9.6km로 10km 안쪽(서울시 미래한강본부)',
        '트랙광장·청소년광장·체력단련장 · 잠실종합운동장 인접',
        '출처: 서울시 미래한강본부 공식 자료 정리'
      ],
      tags: ['sunday']
    },
    /* 도심·강북 (4) */
    {
      id: 'spot-namsan', region: 'city', name: '남산 북측순환로', sub: '차·자전거 없는 오르내림 훈련장',
      area: '중구 삼일대로 231 (남산공원)',
      dist: '편도 약 3.4km(왕복 약 7km) · 남산둘레길 전체 7.5km',
      surface: '포장도로(옛 찻길) · 완만한 오르내림 · 나무 그늘', level: '중급 (업다운 반복)',
      lights: '남산타워 조명 · 야간 이용은 일부 구간 확인 필요',
      access: '4호선 명동역(케이블카 쪽 끝) · 국립극장 앞 정류장(반대쪽 끝) · 남산 순환버스',
      fromHome: '약 50분 (3호선 대청역 → 충무로 → 4호선 명동역)',
      rating: 4.7, reviews: 2710, hours: '24시간', addr: '중구 삼일대로 231',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=6087123368962069807' }],
      tips: [
        '서울시 남산둘레길 7.5km 중 가장 많이 뛰는 구간 — 편도 약 3.4km(러닝 가이드 2026-12 확인)',
        '차량·자전거 통행 금지, 포장길 — 국립극장 쪽과 케이블카 쪽이 양 끝',
        '출처: 서울 공식관광 · yourfriendinkorea(2026-12-17) · Runflake'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-cheonggyecheon', region: 'city', name: '청계천', sub: '도심 하천 · 신호등 없는 평지',
      area: '종로구·중구 청계천 (청계광장~)',
      dist: '복원 구간 5.84km (편도)', surface: '하천 산책로 · 평지 (계단·징검다리 곳곳)', level: '쉬움 (평지)',
      lights: '도심 조명 · 야간 산책로(운영시간 확인 필요)',
      access: '1·2호선 시청역 · 5호선 광화문역(청계광장) · 2호선 을지로입구역',
      fromHome: '약 58분 (3호선 대청역 → 종로3가 → 1호선 시청역)',
      rating: 4.6, reviews: 11477, hours: '24시간', addr: '서울 종로구 (청계광장~)',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=13656878272694669012' }],
      tips: [
        '복원 구간 5.84km · 다리 22개 — 도로보다 낮아 신호등 없음(한국관광공사·서울시설공단 개요)',
        '비 많이 온 뒤엔 출입 통제될 수 있음(서울시 안내 정리)',
        '출처: 서울 공식관광 · 서울시설공단 개요 · 무브노트'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-seoulforest', region: 'city', name: '서울숲', sub: '숲길 순환 · 도심 힐링',
      area: '성동구 뚝섬로 273',
      dist: '순환 1.4~2.5km(1바퀴) · 공원길 2km · 서울숲~뚝섬한강공원 왕복 약 6km',
      surface: '숲길 산책로 · 흙길·우레탄·아스팔트 혼합', level: '쉬움',
      lights: '야간 조명 일부 · 22:00 이후 출입 제한 여부 미확인',
      access: '수인분당선 서울숲역 3번 출구 · 2호선 뚝섬역',
      fromHome: '약 54분 (4312→145 버스, 서울숲)',
      rating: 4.6, reviews: 11135, hours: '24시간', addr: '성동구 뚝섬로 273',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=15968524466520016538' }],
      tips: [
        '서울시 테마산책길 공원길 2km · 순환 1.4~2.5km(무브노트 정리)',
        '서울숲~뚝섬한강공원 편도 약 3.5km — 3~10km로 조절(한겨레 2025-07)',
        '출처: 서울 공식관광 · 한겨레(2025-07-05)'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-bukseoul', region: 'city', name: '북서울꿈의숲', sub: '숲길 순환 · 여름 야간 러닝',
      area: '강북구 월계로 173',
      dist: '순환 2.3km(1바퀴) · 나들길 4.7km', surface: '숲길·보도 · 오르내림 있음', level: '초급~중급',
      lights: '야간 조명(순환 둘레길) — 무브노트 여름 야간 러닝 추천',
      access: '버스 환승(6011 등) · 가장 가까운 지하철역은 미확인',
      fromHome: '약 69분 (3호선 대청역 → 안국역 → 6011번 버스)',
      rating: 4.5, reviews: 4802, hours: '24시간', addr: '강북구 월계로 173',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=2062050188270673990' }],
      tips: [
        '북서울꿈의숲 러닝코스 2.3km 순환(무브노트) · 서울시 테마산책길 나들길 4.7km',
        '지하철역이 멀어 버스 환승이 필요 — 집에서는 3호선 안국역에서 6011번(10:56→11:06)',
        '출처: 서울 공식관광 · 무브노트 · Google Maps 2026-12-28'
      ],
      tags: ['sunday']
    },
    /* 경기 근교 (4) */
    {
      id: 'spot-misa', region: 'gyeonggi', name: '미사호수공원·미사경정공원', sub: '호수·조정호수 평지 · 야간 러닝',
      area: '경기 하남시 미사대로 505 (미사경정공원)',
      dist: '미사호수공원 순환 약 5.5km · 미사경정공원 4~6km · 조정호수 길이 2.2km',
      surface: '보도블록·우레탄·데크·흙길 · 거의 평지', level: '쉬움 (평지)',
      lights: '미사호수공원 조명 밝음 · 미사경정공원 외곽 일부 어두움',
      access: '5호선 미사역 → 미사경정공원 도보 약 11분(0.7km)',
      fromHome: '약 62분 (3호선 대청역 → 8호선 천호 → 5호선 미사)',
      rating: 4.5, reviews: 1909, hours: '매일 05:00~20:00 (미사경정공원)', addr: '경기 하남시 미사대로 505',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=14871688409270301298' }],
      tips: [
        '하남시 러닝 가이드(2026-05): 미사경정공원 광장→수변 산책길→조정경기장 약 4~6km · 미사호수공원 순환→망월천 약 5~6km',
        '미사호수공원 산책로 5.6km(하남시 2025-02) · 조정호수 길이 2.2km·폭 140m(러닝온)',
        '출처: 하남시 청정하남(2026-05) · 러닝온 · 마라톤플러스(2026-08)'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-gwanggyo', region: 'gyeonggi', name: '광교호수공원', sub: '원천호수·신대호수 순환',
      area: '경기 수원시 영통구 광교호수로 102',
      dist: '원천호수 3km · 신대호수 3.5km · 이어서 6.5km', surface: '순환보행로 · 평지', level: '쉬움',
      lights: '야간 조명 좋음(러닝온 2026-10) — 신대호수는 가로등 적음(루트핏 2026-11)',
      access: '신분당선 광교중앙역(원천호수)·상현역(신대호수) 도보 약 20분 · 제1주차장(광교호수로 75)',
      fromHome: '약 70분 (3호선 대청역 → 양재 → 신분당선 상현역)',
      rating: 4.6, reviews: 6170, hours: '24시간', addr: '경기 수원시 영통구 광교호수로 102',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=1557680727288426148' }],
      tips: [
        '수원시 안내: 순환보행로 6.5km(원천호수 3km + 신대호수 3.5km)',
        '주말엔 산책 인파로 붐빔(러닝온) — 야간 조명이 좋아 퇴근 후 러닝에 무난',
        '출처: 수원관광 · 러닝온(2026-10) · Runflake(2025-04)'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-ilsan', region: 'gyeonggi', name: '일산호수공원', sub: '국내 최대 인공호수 · 수도권 러닝 성지',
      area: '경기 고양시 일산동구 호수로 595',
      dist: '한 바퀴 약 4.7km · 산책길 1번 2.8km·2번 2.7km·3번 1.0km · 메타세쿼이아길 1.7km',
      surface: '우레탄·아스팔트 혼합 · 고저차 거의 없음', level: '쉬움',
      lights: '야간 조명 잘 갖춰짐',
      access: '3호선 정발산역 도보 약 11분(0.7km)',
      fromHome: '약 102분 (3호선 대청역 → 정발산역 직통)',
      rating: 4.6, reviews: 6205, hours: '연중무휴 무료 개방 (러닝온 2026-10)', addr: '경기 고양시 일산동구 호수로 595',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=16332245652735139565' }],
      tips: [
        '고양시 안내: 일주순환 자전거길 4.7km · 산책길 1번 2.8km·2번 2.7km·3번 1.0km · 메타세쿼이아길 1.7km',
        '한 바퀴 4.7km 수치는 자전거길 기준 — 산책로 주행 거리는 달라질 수 있음(런맵 2026-09)',
        '출처: 고양시 공원시설(2026-01) · 러닝온(2026-10) · 한겨레(2026-04)'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-bundang-tancheon', region: 'gyeonggi', name: '분당 탄천 러닝코스 (야탑~정자)', sub: '하천 직선 · 무신호 평지',
      area: '경기 성남시 분당구 탄천 (야탑·이매·서현·수내·정자)',
      dist: '성남 구간 15.7km · 야탑~오리 약 10km · 탄천종합운동장~정자 편도 2.5km(왕복 5km)',
      surface: '하천 둔치 산책로·자전거도로 분리 · 거의 평지(남쪽 완만한 오르막)', level: '쉬움 (거리 조절)',
      lights: '하천변 가로등(구간별 상이) · 야간 이용 확인 필요',
      access: '수인분당선 야탑·이매·서현·수내·정자역이 하천을 따라 · 탄천종합운동장 주차 884대',
      fromHome: '약 42분 (수인분당선 대모산입구역 → 수내역)',
      rating: 4.5, reviews: 77, hours: '24시간', addr: '경기 성남시 분당구 정자1동 탄천 일대',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=5871461380539844082' }],
      tips: [
        '성남시 구간 15.70km — 분당선 야탑·이매·서현·수내·정자·미금·오리역이 하천을 따라(런픽 2026-08)',
        '탄천종합운동장 앞에서 정자 방면 2.5km 왕복 5km, 정자 지나 미금까지 늘릴 수 있음',
        '출처: 런픽(2026-08) · 분당 탄천 정리(2025-04)'
      ],
      tags: ['sunday']
    },
    {
      id: 'spot-yuldong', region: 'gyeonggi', name: '율동공원 호수 순환로', sub: '호수 한 바퀴 1.8km · 평지 순환',
      area: '경기 성남시 분당구 율동 399 (율동공원)',
      dist: '호수 주변 산책로 1.8km(성남시 안내·러닝온) · 무브노트 경로선 3.9km(안내 1.8~2km로 자료 갈림) · 한 바퀴 반복으로 거리 조절',
      surface: '포장 + 황톳길 구간 · 평지 98%(루트핏 추정, 상승 약 6~13m)', level: '쉬움',
      lights: '조명 구간 확인되지 않음(루트핏) · 공원 24시간(Google Maps) · 해 있는 시간 권장',
      access: '출발 율동공원 B주차장(무브노트) · 정자역에서 버스 17번 약 51분 · 서현역에서 602-1A 약 24분 · 화장실 5곳·카페 4곳 반경 500m(루트핏)',
      fromHome: '약 75분 (수인분당선 대모산입구역→서현역→602-1A) · 정자역에서 환승하면 버스 17번 약 51분',
      rating: 4.6, reviews: 3389, hours: '매일 24시간', addr: '경기 성남시 분당구 율동 399',
      maps: [{ label: '지도 열기 ↗', url: 'https://maps.google.com/?cid=14861262385647357070' }],
      tips: [
        '성남시 2026년 공원 안내 호수 주변 산책로 1.8km — 러닝온 1.8km(2026-10-20 확인), 무브노트 경로선 3.9km·안내 1.8~2km·2.5km는 잘못된 정보라는 후기',
        '호수를 거의 한 바퀴 돌면 번지점프대로 빠지고 책테마파크·황톳길이 나온다 — 책테마파크 옆 오르막 산길로 업힐 훈련 가능(러닝온)',
        '분당중앙공원·탄천 쪽으로 이어 붙이면 거리를 크게 늘릴 수 있다(러닝온) · 평지 98%라 초보·아이 동반에도 무난',
        '출처: 러닝온(2026-10-20) · 무브노트 · 루트핏(2026-11-09) · 율동 파크 인포(2026-10) · Google Maps 2026-12-28'
      ],
      tags: ['sunday']
    }
  ];

  /* ── 스케치런 (GPS 아트런) ───────────────── */
  var SREGIONS = { all: '전체', gangnam: '서울 강남·송파', river: '서울 한강', city: '서울 도심·강북', gyeonggi: '경기', local: '지방' };
  var SKETCH_RUNS = [
    {
      id: 'sr-pizza', emoji: '🍕', name: '양재시민의숲 피자런', region: 'gangnam', area: '서울 서초 · 양재시민의숲',
      dist: '약 5.7km', time: '약 37분', level: '쉬움', start: '양재시민의숲 안 (신분당선 양재시민의숲역 인근)',
      shape: '피자 조각',
      desc: '양재시민의숲 숲길과 여의천·양재천 산책로를 이어 피자 조각 한 점을 그려요. 출발점으로 돌아오는 순환 코스라 집에서 가까운 강남 스케치런으로 좋아요.',
      tips: [
        '거리: 아트런 캔버스 약 5.7km · RunSpot 피자코스 6.0km · RunnersLikeMe 매헌시민의숲 피자런 6km — 사이트마다 조금씩 달라요.',
        'GPS 트랙 기준 0km 양재시민의숲 출발 → 1.8km 양재시민의숲역 → 4.1km 양재천 합류(피자 넓은 쪽) → 5.7km 원점 회귀 (아트런 캔버스).',
        '숲 안 도로에 우레탄이 솟은 곳이 있어 발밑 주의, 평일 오전이 한산해요. 경향신문 「뛸지도」의 치즈피자런 3.7km는 토핑 없는 짧은 변형.'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://artruncanvas.com/course/8c982d5e-9497-4967-8b52-be2b95068696' },
      source: '아트런 캔버스 · RunSpot · RunnersLikeMe'
    },
    {
      id: 'sr-dachshund', emoji: '🐕', name: '송파 닥스훈트런', region: 'gangnam', area: '서울 송파 · 석촌·송파나루',
      dist: '약 7.8km', time: '약 51분', level: '쉬움', start: '석촌역·석촌고분역·송파나루역 일대 (순환 코스)',
      shape: '닥스훈트(긴 몸통 댕댕이)',
      desc: '석촌·송파나루·잠실 일대를 한 바퀴 돌며 닥스훈트의 긴 몸통을 그려요. 출발점으로 돌아오는 순환 코스예요.',
      tips: [
        '거리: 아트런 캔버스 약 7.8km · RunSpot 7.9km · Run With Me Seoul 8.1km.',
        '가까운 역: 석촌·석촌고분·송파나루·송파·잠실역 (RunSpot). GPS 트랙 기준 시계 방향 순환 코스.',
        '그림 크기 동서 1.8km × 남북 1.2km, 꺾임 37번·급커브 5번 — 지도를 자주 확인하면 좋아요 (아트런 캔버스).'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://artruncanvas.com/course/64e308f9-1bfb-4619-b0a9-47288a909a02' },
      source: '아트런 캔버스 · RunSpot · Run With Me Seoul'
    },
    {
      id: 'sr-sweetpotato', emoji: '🍠', name: '여의도 작은 고구마런', region: 'river', area: '서울 영등포 · 여의도',
      dist: '약 8.2km', time: '약 53분', level: '쉬움', start: '여의나루역 2번 출구 → 한강공원',
      shape: '고구마 한 알',
      desc: '여의나루역에서 출발해 한강공원과 샛강생태공원을 잇는 섬 둘레를 한 바퀴 돌면 지도에 고구마가 남아요. 여의도 대표 아트런이에요.',
      tips: [
        '거리: 아트런 캔버스 8.2km · 러닝온 8.3km · Run With Me Seoul 8.6km · 이랜드 매거진(2026-06) 약 8km.',
        '3.1km 고구마 서쪽 끝에서 「여의도 샛강」 표지를 따라 진입 → 5.1km 샛강생태공원 → 6.9km 63스퀘어에서 한강변 복귀 (아트런 캔버스).',
        '여의나루역 러너스테이션에서 짐 보관 가능. 여의도한강공원 개방형 샤워장 06:30~22:00(청소 시간 제외).',
        '한강 구간 자전거 주의, 샛강 쪽은 밤에 상대적으로 어두워요 (러닝온).'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://artruncanvas.com/course/0f1c5036-9756-40c4-a53b-0b8e92625415' },
      source: '아트런 캔버스 · 러닝온 · Run With Me Seoul · 이랜드 매거진'
    },
    {
      id: 'sr-puppy', emoji: '🐶', name: '광화문 땡땡런', region: 'city', area: '서울 종로 · 광화문·경복궁',
      dist: '약 7.5~8.5km', time: '약 49~55분', level: '보통', start: '광화문역 9번 출구 (또는 종각역·경복궁역)',
      shape: '강아지(경복궁 한 바퀴)',
      desc: '광화문광장에서 출발해 경복궁 서쪽 담장·청와대 앞길·북촌·청계천을 돌면 지도에 강아지 한 마리가 그려져요. 가장 유명한 서울 아트런이에요.',
      tips: [
        '거리: 아트런 캔버스 7.5km · RunSpot 7.6km · Run With Me Seoul 8.3km · 러닝온 8.5km · RunnersLikeMe 8.7km — 트랙·버전마다 차이가 있어요.',
        'Run With Me Seoul: 광화문역 9번 출구에서 반시계 방향 출발, 6:00/km 페이스 약 50분. 종각역·경복궁역도 루프 위라 어디서 합류해도 돼요.',
        '도심 관광지라 낮·주말은 붐비니 이른 아침이나 늦은 저녁 추천, 횡단보도 신호 지키기. 약 5km 지점 북촌 뉴발란스 런 허브에서 러닝화 대여(11:00~20:00).',
        '아트런 캔버스: 종각역 출발 기준 0.0km 종각역 → 0.9km 광화문광장 → 2.8km 경복궁 북쪽 → 4.6km 안국역 → 7.5km 종각역. 오르막 구간 있어요.'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://artruncanvas.com/course/9595cd07-ed1e-4929-a692-4a3cc7149798' },
      source: '아트런 캔버스 · RunSpot · Run With Me Seoul · 러닝온 · RunnersLikeMe'
    },
    {
      id: 'sr-heart', emoji: '❤️', name: '남산 하트런', region: 'city', area: '서울 중구·용산 · 남산',
      dist: '약 8.7km', time: '약 56분', level: '도전(업힐)', start: '장충동 남산 북측순환로 입구(국립극장 옆) · 숭의여대 건너편',
      shape: '하트',
      desc: '남산 북측순환로와 한남동 쪽 남측 길을 이어 하트 모양을 그려요. 오르막·내리막과 계단이 이어지는 업힐 코스예요.',
      tips: [
        '거리: 아트런 캔버스 8.7km · RunSpot 8.8km · RunnersLikeMe 참고 거리 10km.',
        '아트런 캔버스: 0km 국립극장 옆 북측순환로 입구 → 3.5km 남산도서관(하트 위쪽 두 봉우리) → 4~6km 한남동 방향(아래 꼭짓점) → 7.2km 버티고개역 → 8.0km 약수역 → 8.7km 원점 회귀.',
        '북측순환로는 차량이 다니지 않아 조용한 대신 오르막·내리막 반복. 긴 계단과 좁은 인도 주의 (러닝온).',
        '아트런 캔버스 인증 팁: 실제로 걸어보니 9km·2시간 30분 걸렸다는 후기 (2026-11-15).'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://artruncanvas.com/course/455d0fa7-3c66-4a2e-9efc-017cf70930a4' },
      source: '아트런 캔버스 · RunSpot · 러닝온 · RunnersLikeMe'
    },
    {
      id: 'sr-cat', emoji: '🐱', name: '홍대 냥냥이런', region: 'city', area: '서울 마포 · 홍대·연남·성산',
      dist: '약 8.7km', time: '약 56분', level: '보통', start: '홍대입구역 3번 출구',
      shape: '고양이',
      desc: '홍대입구역에서 경의선숲길 연남길, 성산근린공원, 서교동 골목을 달려 고양이를 그려요. 골목이 복잡해 지도를 자주 보는 재미가 있어요.',
      tips: [
        '거리: 아트런 캔버스 8.7km · 러닝온 8.5~9km · 러너 기록 8.5~9km.',
        '1km당 꺾임 5.8번(꺾임 50번·급커브 7번) — 따라 달리기 화면이나 GPX를 켜고 지도를 자주 확인하세요 (아트런 캔버스).',
        '골목 차량 주의, 성산근린공원 오르막을 빼면 대체로 평지 (러닝온).',
        '아트런 캔버스 인증: 러닝이 아닌 트레킹으로 완주했다는 후기 (2026-09-12).'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://artruncanvas.com/course/8750b396-47af-4d91-9279-e65cfe34d21a' },
      source: '아트런 캔버스 · 러닝온'
    },
    {
      id: 'sr-bungeoppang', emoji: '🐟', name: '어린이대공원 붕어빵런', region: 'city', area: '서울 광진 · 어린이대공원',
      dist: '약 2.6km', time: '약 17분', level: '쉬움', start: '어린이대공원 정문·구의문·후문(아차산역) 중 어디서나',
      shape: '붕어빵',
      desc: '어린이대공원 안쪽 순환 산책로를 한 바퀴 돌면 붕어빵이 돼요. 공원 안이라 차가 없어 아이와 걷기에도 좋아요.',
      tips: [
        '거리: 아트런 캔버스 2.6km · 러닝온 2.5km · 와리가리 2.6km. RunSpot·Run With Me Seoul에는 성수·뚝섬 5.2km 버전도 있어요.',
        '아트런 캔버스: 0km 공원 남쪽 산책로 출발 → 0.5km 동물원 옆 → 2.4km 놀이동산 옆 → 2.6km 원점 회귀. 정문 출발 버전도 있어요.',
        '공원 안이라 차가 없고 걸어서 30~40분이면 충분, 완만한 오르내림이 있어요. 밤에는 조명이 다소 어둡고 꼬리 쪽 좁은 길을 놓치기 쉬워요 (러닝온).',
        '아트런 캔버스 인증 4건 — 아침부터 붕어빵을 판매한다는 후기까지 (2026-10-19).'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://artruncanvas.com/course/3485a96c-e06f-48c8-98fd-5c8f160cd2f1' },
      source: '아트런 캔버스 · 러닝온 · 와리가리 · Run With Me Seoul'
    },
    {
      id: 'sr-bread', emoji: '🍞', name: '서울숲 식빵런', region: 'city', area: '서울 성동 · 서울숲',
      dist: '약 1.4km(한 바퀴)', time: '약 9분(한 바퀴)', level: '쉬움', start: '서울숲역 쪽 입구 · 바닥분수 · 방문자센터 일대',
      shape: '식빵 한 조각',
      desc: '서울숲 안을 한 바퀴 돌면 식빵 모양이 남아요. 가장 짧은 스케치런이라 여러 바퀴 돌아 거리를 채우거나 처음 도전하기에 좋아요.',
      tips: [
        '거리: 아트런 캔버스 1.4km · 러닝온 1.23~1.5km · RunnersLikeMe 1.4km.',
        '출발하는 곳은 러너마다 달라요 — 서울숲역 쪽 입구, 바닥분수, 방문자센터 등 (러닝온).',
        '아트런 캔버스: 그림 크기 동서 514m × 남북 400m, 꺾임 2번뿐이라 길을 익히기 쉬워요.',
        '그림 코스를 처음 해 보는 사람과 아이에게 부담이 가장 적어요.'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://artruncanvas.com/course/c34a4b6f-d12f-4297-a63a-a7ce6b76dd69' },
      source: '아트런 캔버스 · 러닝온 · RunnersLikeMe'
    },
    {
      id: 'sr-capybara', emoji: '🦫', name: '마곡 카피바라런', region: 'city', area: '서울 강서 · 마곡·서울식물원',
      dist: '약 7.6km', time: '약 49분', level: '보통', start: '서울식물원 방문자센터 (마곡나루역 3번 출구, 도보 5분)',
      shape: '카피바라',
      desc: '서울식물원 둘레와 마곡 시내를 이어 카피바라를 그려요. 마곡·여의도 러닝크루 런앤브루크루(RNBC)가 고안한 강서 대표 아트런이에요.',
      tips: [
        '거리: 러닝온 7.6km · 아트런 캔버스(마곡나루역 캐피바라) 7.7km · RunnersLikeMe 7.5km · 이랜드 매거진(2026-06) 약 7.5km.',
        '경로: 서울식물원 → LG사이언스파크 → 식물원 온실·습지원 → 마곡 시내 → 방신전통시장 → 서울식물원 (러닝온·이랜드 매거진).',
        '횡단보도·신호가 많고 방신시장 관통 구간은 길이 좁아요. 마곡나루역 2번 출구에서 방문자센터까지 도보 5분, 걸어서 완주(8km·2시간)한 인증도 있어요 (아트런 캔버스 2026-10-03).'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://artruncanvas.com/course/4105e824-cd4e-4e67-8eb0-e9cf027b3822' },
      source: '아트런 캔버스 · 러닝온 · RunnersLikeMe · 이랜드 매거진'
    },
    {
      id: 'sr-whale-gwanggyo', emoji: '🐋', name: '광교호수공원 고래런', region: 'gyeonggi', area: '경기 수원 · 광교호수공원',
      dist: '약 10.8km(전체형)', time: '약 1시간 10분', level: '보통', start: '원천호수 공영주차장 (광교중앙역 인근)',
      shape: '고래',
      desc: '원천호수와 신대호수, 먼섬숲 산책로를 크게 돌며 고래를 그려요. 간략형은 7.5~8km, 지느러미와 물줄기까지 그리는 전체형은 약 11km예요.',
      tips: [
        '거리: 아트런 캔버스 10.8km · 러닝온 전체형 약 11km·간략형 7.5~8km · RunSpot 11.3km.',
        '러닝온: 원천호수 공영주차장 → 신대호수 → 먼섬숲 산책로 → 원천호수. 꼬리·분수 구간은 호수를 벗어나 신호·아파트 주변을 지나요.',
        'RunSpot 가까운 역: 광교중앙역(도보 10분 이내). 일부 구간 신호·아파트 주변 주의 (러닝온).'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://artruncanvas.com/course/64062f8b-f259-4e81-9ba7-8191e95ff6ed' },
      source: '아트런 캔버스 · 러닝온 · RunSpot'
    },
    {
      id: 'sr-butterfly', emoji: '🦋', name: '백운호수 나비런', region: 'gyeonggi', area: '경기 의왕 · 백운호수',
      dist: '약 2.9km', time: '약 19분', level: '쉬움', start: '경기 의왕시 백운호수 일대 (호수 순환)',
      shape: '나비',
      desc: '백운호수를 돌며 나비를 그려요. 짧고 아기자기한 호수 순환 코스라 가볍게 다녀오기 좋아요.',
      tips: [
        '거리: 아트런 캔버스 2.9km · RunSpot 2.9km.',
        '아트런 캔버스: GPS 지점 186개, 그림 크기 동서 717m × 남북 857m, 꺾임 7번.',
        '출발점(초록 점)과 주차 위치는 코스 페이지 지도에서 확인하세요.'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://artruncanvas.com/course/02b94574-0905-4742-98cb-fb2954712fa3' },
      source: '아트런 캔버스 · RunSpot'
    },
    {
      id: 'sr-beanie', emoji: '🧢', name: '화서역 서호 털모자 런', region: 'gyeonggi', area: '경기 수원 · 화서역·서호',
      dist: '약 3.3km', time: '약 21분', level: '쉬움', start: '수원 화서역 일대',
      shape: '털모자',
      desc: '수원 화서역과 서호 주변을 달려 겨울 털모자 모양을 그려요. 짧은 겨울 시즌 코스로 가볍게 즐기기 좋아요.',
      tips: [
        '거리: 아트런 캔버스 3.3km (GPS 지점 167개).',
        '그림 크기 동서 636m × 남북 1.1km, 시계 방향 순환, 꺾임 13번 (아트런 캔버스).',
        '코스 등록자 인증: 그림이 완벽하진 않지만 실제 걸어보면 털모자와 비슷하다는 후기 (2026-09-19).'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://artruncanvas.com/course/fc729ef4-eead-4d1e-adf6-8e4e9eae88e5' },
      source: '아트런 캔버스'
    },
    {
      id: 'sr-whale-gangneung', emoji: '🐋', name: '강릉 경포 고래런', region: 'local', area: '강원 강릉 · 경포호',
      dist: '약 10km', time: '약 1시간 안팎', level: '쉬움(평지)', start: '경포호수광장 · 경포생태저류지 (3·1독립만세운동기념탑 주차장)',
      shape: '고래(경포호 산책로 자체가 고래 모양)',
      desc: '경포호와 경포생태저류지, 초당 솔숲을 이으면 지도에 고래 한 마리가 그려져요. 경포호 주변 산책로 자체가 고래 모양이라 일부러 길을 꺾지 않아도 돼요.',
      tips: [
        '거리: 연합뉴스 약 10km·1시간 안팎 · RunnersLikeMe 가이드 10.14km · 러닝온 후기 9~10km 다수(12km 기록도) · 블로그 약 10km(호수 표지판 12km).',
        '경포호가 몸통, 경포저류지가 꼬리, 초당동 솔숲 인근이 지느러미. 경포호수광장·경포생태저류지·삼일공원·경포대 주차장 어디서 출발해도 한 바퀴면 완성 (연합뉴스 2026-12-13).',
        '차도를 건너지 않고 달릴 수 있어 안전성이 높고, 호숫가 산책로는 자전거길과 분리돼 있어요. 화장실·주차장이 곳곳에 있어요.',
        '일부 차도 옆 보도는 좁고 울퉁불퉁하며 그늘은 적어요 (러닝온).'
      ],
      link: { label: '코스 정보 보기 ↗', url: 'https://runningon.co.kr/courses/rc-1246' },
      source: '연합뉴스(2026-12-13) · 러닝온 · RunnersLikeMe · 오마이뉴스'
    },
    {
      id: 'sr-carrot', emoji: '🥕', name: '제주 김녕 당근런', region: 'local', area: '제주 구좌읍 · 김녕리',
      dist: '약 4km', time: '약 26분', level: '쉬움', start: '김녕중학교(뿌리) ~ 김녕해수욕장(잎사귀) 일대, 어디서든 출발',
      shape: '당근',
      desc: '당근 주산지 구좌읍 김녕리에서 마을길과 바닷가를 이어 당근을 그려요. 코스 안 어디서 시작해도 되고 방향도 자유로워요.',
      tips: [
        '거리: RunnersLikeMe 참고 거리 4km · 내셔널지오그래픽 트래블러(2026-07) 4km.',
        '김녕중학교를 당근 뿌리, 김녕해수욕장 방향을 잎사귀로 그려요. 바다를 등지고 내륙 방향으로 출발 (내셔널지오그래픽 트래블러).',
        '2026 제주러닝위크에서도 「당근런」 프로그램으로 운영 (노컷뉴스 2026-10-21).',
        '길가 돌담·밭담과 청굴물이 볼거리. 해안가라 그늘이 적으니 물을 챙기세요.'
      ],
      link: { label: '소개 기사 보기 ↗', url: 'https://www.natgeotraveler.co.kr/article.php?idx=388&type=s' },
      source: '내셔널지오그래픽 트래블러(2026-07) · RunnersLikeMe · 노컷뉴스(2026-10-21)'
    },
    {
      id: 'sr-turtle-sejong', emoji: '🐢', name: '세종 거북이런', region: 'local', area: '세종특별자치시 · 고운동·종촌동·다정동',
      dist: '약 7.33km', time: '약 47분 (6:30/km)', level: '보통(업힐)', start: '세종 고운동 2107 (코스 시작점)',
      shape: '거북이',
      desc: '세종 고운동·종촌동·다정동·아름동 일대를 돌며 거북이 모양을 그려요. 고도 상승 +138m·하강 -138m로 언덕이 제법 있는 도심 코스예요.',
      tips: [
        '거리 7.33km · 획득 고도 +138m / 하강 -138m · 예상 시간 47분 · 목표 페이스 6:30/km (러닝라이프 코스 4042).',
        '구간: 고운동 2107 출발 → 고운동 → 종촌동 → 다정동 → 아름동 → 고운동 2107 회귀 (러닝라이프).',
        '출발점 좌표·GPX는 러닝라이프 코스 페이지에서 확인하세요.'
      ],
      link: { label: '코스·GPX 보기 ↗', url: 'https://runninglife.co.kr/courses/4042' },
      source: '러닝라이프(코스 4042)'
    }
  ];

  var WINTER = [
    '한파(-10°C 이하)·풍속 17km/h: 28개월 아이 동반 야외는 30~40분 이내, 실내 전환(카페·마트). 핫팩·목·장갑·귀마개·유아 보행기/유모차 방한커버.',
    '눈·빙판(12/28, 12/31, 1/1~1/3): 양재천·대모산 데크·계단 미끄럼 → 코스 6(코엑스몰)·코스 3(롯데월드몰 지하 직결) 또는 실내 카페 중심으로.',
    '실내 대안 한 줄: 비·눈 시 → 롯데월드몰(아쿠아리움·서울스카이·식당가) / 일원동 카페(카페알케미·인더무드·37.5 시그니처) / 폴 바셋 일원역점(08:00~22:00).',
    '오늘(토) 실제 적용 순서(걸어서): 11:00 시올돈 일원점 오픈 직후 점심(토 점심 ~14:30) → 12:00 대모산 자락길(일원장미공원 엘리베이터까지 도보 20분) → 12:20~13:10 왕복 산책 → 13:25 마루공원(도보 18분) 40분 → 14:15 카페알케미(토 12:00 오픈) → 15:30 귀가(도보 15분).'
  ];

  var SOURCES = {
    basis: [
      '표기 원칙: 영업시간·평점·주소는 2026-12-26 02:10 KST 조회 시점의 Google Maps(next_7_days) / Kakao Map 값. 평점 뒤 괄호는 리뷰 수.',
      '메뉴·가격·주차 등은 출처(블로그·정리 사이트)와 기준 날짜를 붙였다. 확인 못 한 항목은 "미확인"으로 적었다.',
      '지도 링크: 한국 업체는 Kakao Map(place.map.kakao.com/…)이 우선이고, Kakao에 없으면 Google Maps 링크를 썼다.',
      '지도·영업시간·평점: maps places(Kakao Map·Google Maps) 2026-12-26 02:10 KST 조회. Google hours_kind: next_7_days, business_status: OPERATIONAL인 것만 사용.',
      '도보·대중교통 시간: maps directions — 도보는 Kakao Map(duration_estimate), 대중교통은 Google Maps 2026-12-26 10:00 출발 기준. 모두 일원1동(일원1동 행정동 기준) 출발 기준.',
      '아쿠아리움·서울스카이 요금·시간: 한국과학관협회 2026-07-01 공지, nowyeogi 2026-10-26 정리, 롯데월드몰 주차 blog.canvasm.dev 2026-12-20 / koreatravel114 2026-11-05',
      '메뉴·가격: 시올돈 다이닝코드·길포스트(2026-10)·Mudung(2026-05), 37.5 시그니처 2025-12·2026-10 블로그, 하치타치 식신·다이닝코드, 쌤쌤쌤 tvmatzip(2026-08), 카페드로잉 2026-05·08 블로그',
      '마루공원 시설·주차: 2023 블로그(요금·면수 변동 가능), 마루공원 테니스장 2023 블로그',
      '1차 확장(2026-12-28): 새 코스 5~7·신규 장소 32곳은 maps places/directions 2026-12-28 00:10~00:20 KST 조회(Kakao Map·Google Maps, hours_kind next_7_days, OPERATIONAL만 사용). 도보 거리는 Kakao 도보 경로, 대중교통은 Google Maps 2026-12-28 10:00 출발 기준.',
      '러닝+카페 루트: 구간 거리는 Kakao 도보 경로 합, 예상 시간은 5:30~6:30/km(업힐 루트는 45~60분) 기준. 카페 영업시간·휴무는 Google Maps 2026-12-28 조회.',
      '서울·근교 유명 러닝코스: 거리·코스는 올림픽공원 홈페이지, 서울시 미래한강본부 공식 자료 정리, 서울 공식관광(korean.visitseoul.net), 고양시·하남시 공식 안내, 수원관광, 러닝온·런픽·Runflake 등 2025~2026 정리를 교차 확인. 집에서 이동 시간은 Google Maps 대중교통 2026-12-28 10:00 출발 기준.',
      '날씨: Apple Weather 2026-12-28 00:10 KST 조회(일원1동 기준), 대기질 AirKorea 송파구 측정소(12/27 23:00).',
      '2차 확장(2026-12-28 02:15~02:40): 코스 8(성수·서울숲·뚝섬 한강)·코스 9(압구정·도산공원·가로수길) 신규 장소 20곳과 러닝+카페 1개는 maps places 2026-12-28 02:15~02:30 KST 조회(Google Maps, hours_kind next_7_days, OPERATIONAL만 사용 — Kakao Map 후보는 rate_limited로 이번 회차 미사용, 지도 링크는 Google Maps cid). 대중교통은 Google Maps 2026-12-28 10:00(갈 때)·16:00(올 때) 출발 기준. 도보 시간은 서울숲컨서번시·비짓서울·각 가게 등록 정보(eatrank·GAJA·tripinfo·2026 블로그)에서 확인했고, 확인 못 한 곳은 직선거리만 적고 도보 시간 미확인으로 표기.',
      '3차 확장(2026-12-28 02:40~03:10): 코스 10(판교·분당 정자동 카페거리) 신규 장소 10곳과 유명 러닝코스 1개(율동공원 호수 순환로)·스케치런 1개(세종 거북이런)는 maps places·directions 2026-12-28 02:40~03:00 KST 조회(Google Maps, hours_kind next_7_days, OPERATIONAL만 — Kakao 후보는 rate_limited, 지도 링크는 Google cid)와 러닝온·무브노트·루트핏·러닝라이프 공개 자료로 검증. 메뉴·가격은 네이버 플레이스 등록(2026-10)·식신·뽈레·다이닝코드·eatrank·가자고서치(2026-11)에서 교차 확인했고, 2차 확장에서 미확인이었던 7곳(어니언·블루보틀·카페 공명·뉴스틸페이퍼·카페 키츠네·세시셀라·밀도)의 대표 메뉴·가격도 이때 보강.'
    ],
    links: [
      { t: '서울시 서울둘레길 — 대모산 숲길', u: 'https://gil.seoul.go.kr/trail/view.do?key=2405200007&sc_trailSeCd=SE001&sc_trailSn=143' },
      { t: '서울시 서울둘레길 — 강남구 양재천', u: 'https://gil.seoul.go.kr/trail/view.do?sc_trailSeCd=SE004&sc_trailSn=176' },
      { t: '강남구 강남라이프(2026, 대모산 자락길 무장애)', u: 'https://www.gangnam.go.kr/gangnamlife/2026/html/vol374/sub01_07.html' },
      { t: '서울관광 석촌호수공원', u: 'https://korean.visitseoul.net/attractions/석촌호수공원/KOP001136' },
      { t: '올림픽공원 공식 — 산책/조깅코스', u: 'https://www.ksponco.or.kr/menu.es?mid=a20202000000' },
      { t: '서울 공식관광 — 서울 러닝 코스', u: 'https://korean.visitseoul.net/editorspicks/%EC%B4%88%EB%B3%B4%EC%9E%90%EB%B6%80%ED%84%B0-%EB%A7%88%EB%8B%88%EC%95%84%EA%B9%8C%EC%A7%80-%EB%AA%A8%EB%91%90-%EC%A6%90%EA%B8%B0%EB%8A%94-%EC%84%9C%EC%9A%B8-%EB%9F%AC%EB%8B%9D-%EC%BD%94%EC%8A%A4/KON040486' },
      { t: '고양시 — 일산호수공원 산책길', u: 'https://www.goyang.go.kr/park/park02/park02_5.jsp' },
      { t: '하남시 — 하남 러닝 가이드(2026-05)', u: 'https://www.hanam.go.kr/cleanh/cleanhBbsNttWebView.do?key=4348&nttNo=3358' },
      { t: 'AirKorea · 한국환경공단', u: 'https://www.airkorea.or.kr/' },
      { t: 'Apple Weather 데이터 출처', u: 'https://developer.apple.com/weatherkit/data-source-attribution/' },
      { t: '서울숲컨서번시 — 오시는 길', u: 'https://seoulforest.or.kr/info/map' },
      { t: '서울 공식관광 — 신사동 가로수길', u: 'https://korean.visitseoul.net/area/신사동-가로수길/KOP000291' },
      { t: 'Mudung — 정자동 카페거리 맛집·카페 11곳(2026-10-14)', u: 'https://mudungglobal.com/post/bundang-jeongja-cafe-street-restaurants-guide' },
      { t: '러닝온 — 성남 분당 율동공원 러닝 코스', u: 'https://runningon.co.kr/courses/rc-238' },
      { t: '무브노트 — 율동공원 호수 순환로', u: 'https://movenote.co.kr/course/gyeonggi/%EC%9C%A8%EB%8F%99%EA%B3%B5%EC%9B%90-%ED%98%B8%EC%88%98-%EC%88%9C%ED%99%98%EB%A1%9C/' },
      { t: '한겨레 — 서울 러닝 코스 4곳(2025-07-05)', u: 'https://www.hani.co.kr/arti/specialsection/esc_section/1206454.html' }
    ],
    unknown: '미확인으로 남긴 것: 미표기 업체의 영업시간·대표메뉴(동양찻집·티의수채화·신의주찹쌀순대·그로타지간테·일언 주먹고기·엔제리너스·투썸 등), 시올돈 유아의자, 아쿠아리움 유모차 대여, 37.5 시그니처 주차 무료 시간(자료 상이), 아쿠아리움 생태설명회 시간(10월 기준), 마루공원 현행 주차요금 · 1차 확장분: 탄천어울림공원 이용시간, 스미식당·노타임포유·빈체로·태이재·테라로사·가배도·북앤레스트·포모르·리프커피바 대표 메뉴·가격, 아쿠아리움 요금·유모차 대여, 선릉과 정릉 입장료·유모차 가능 여부, 올림픽공원 주차요금, 코엑스몰 주차요금, 유명 러닝코스의 일부 야간 조명·주차 정보, 탄천·잠실 등 일부 공원의 상세 조명 · 2차 확장분: 서울숲·뚝섬한강공원 주차요금, 미림양장·세시셀라·카페 키츠네·뉴스틸페이퍼커피의 도보 시간(카페 공명은 eatrank 2026-10-13에 도보 9분/616m 확인), 카츠바이콘반·이태리국시·핫쵸·도산공원·서울숲·뚝섬한강공원 일부 시간(네이버·비짓서울과 Google Maps가 달라 양쪽 병기), 5to7 성수본점·서울숲·뚝섬한강공원의 유모차 세부 통행 · 3차 확장분: 카페엠 대표 메뉴·가격, 율동공원·정자동 카페거리 주차요금, 제주클래식·불고기미식관·효원식당·스시언의 유아의자 유무, 땡큐한·카페엠·브레젠트·불고기미식관·스시언의 도보 시간.',
    caution: '모든 메뉴 가격·주차요금은 변동 가능 → 방문 전 매장/공식 홈페이지 확인이 안전.'
  };


  const REMOVED_IDS = new Set([
    "second-breath",     // 양재천 폐업
    "cafe-cinnamon",     // 석촌호수 폐업
    "wicker-park-west",  // 석촌호수 폐업
    "cafe-m",            // 분당 정자 폐업/미확인
    "bregent",           // 분당 정자 폐업
    "thankyouhan",       // 분당 정자 폐업/미확인
    "sessisella-dosan",  // 도산공원 폐업
    "plating-suseo",     // 수서 서비스 종료/폐업
    "vincero-olympic",   // 올림픽공원 폐업/미확인
    "pomor-bangi"        // 방이동 폐업
  ]);

  const CLEAN_PLACES = PLACES.filter((p) => !REMOVED_IDS.has(p.id));

  // Add newly verified local walking & forest-running gem
  CLEAN_PLACES.push({
    id: "dalteo-park",
    cat: "walk",
    name: "달터근린공원",
    sub: "숲길 산책로 · 일원~개포 녹지축 연결",
    area: "개포동·일원동",
    courses: [1, 2, 4],
    rating: null,
    reviews: null,
    hours: "24시간 개방",
    closed: "",
    addr: "서울 강남구 개포동 1282 일대 (대청역·일원역·개포동역 인접)",
    reach: "일원1동에서 도보 약 12~18분 · 대모산 자락길과 숲길 연결",
    maps: [],
    tags: ["sunday", "kids"],
    tips: [
      "일원동·개포동 아파트 단지 사이로 길게 이어지는 숨은 녹지축 숲길로, 대모산 자락길과 자연스럽게 연결됩니다.",
      "데크·정비된 흙길 구간이 섞여 있어 가벼운 산책과 회복 조깅(트레일 입문) 모두 쾌적합니다.",
      "화장실·벤치가 중간마다 배치돼 있고 차도 간섭이 적어 아이와 걷거나 저녁 산책하기 좋습니다."
    ]
  });

  const CLEAN_RUN_ROUTES = RUN_ROUTES.slice();
  CLEAN_RUN_ROUTES.splice(2, 0, {
    id: "run-56k-dalteo",
    name: "달터숲길 5.6km — 일원역·달터근린공원·개포 + 로와이드 일원",
    dist: "5.6km",
    est: "약 36~44분",
    surface: "숲길 흙길 + 데크 + 보도",
    level: "쉬움~중간",
    area: "일원동·개포동",
    start: "일원1동 출발",
    tags: ["sunday"],
    steps: [
      { place: "일원1동 출발", note: "일원역 방향 워밍업 조깅" },
      { place: "달터근린공원 숲길", note: "녹지축 따라 개포 방면 왕복 약 3km" },
      { place: "로와이드 일원 (LOWIDE)", note: "복귀 전 커피·베이커리 스톱", goto: "lowide" }
    ],
    tips: [
      "차도 신호가 적은 녹지축 중심 루트라 평일 아침·주말 가벼운 러닝에 좋습니다.",
      "비 온 다음 날엔 흙길 구간이 미끄러울 수 있어 데크·보도 위주로 조절하세요."
    ],
    maps: []
  });

  // Clean removed IDs from course references
  const CLEAN_COURSES = COURSES.map((c) => {
    const cleanSteps = (c.steps || []).filter((st) => !st.goto || !REMOVED_IDS.has(st.goto));
    const cleanAlts = (c.alts || []).filter((id) => !REMOVED_IDS.has(id));
    return { ...c, steps: cleanSteps, alts: cleanAlts };
  });

  // Course preview route coordinates (approximate public landmarks for Leaflet minimap)
  const COURSE_PATHS = {
    1: { center: [37.4848, 127.0815], zoom: 14, points: [
      { name: "일원1동", lat: 37.4885, lng: 127.0842 },
      { name: "마루공원", lat: 37.4969, lng: 127.0805 },
      { name: "대모산 자락길", lat: 37.4808, lng: 127.0808 },
      { name: "일원동 카페거리", lat: 37.4892, lng: 127.0825 }
    ]},
    2: { center: [37.4860, 127.0620], zoom: 13, points: [
      { name: "일원1동", lat: 37.4885, lng: 127.0842 },
      { name: "양재천 영동6교", lat: 37.4917, lng: 127.0701 },
      { name: "영동4교", lat: 37.4865, lng: 127.0585 },
      { name: "개포4동·양재천 카페", lat: 37.4792, lng: 127.0472 }
    ]},
    3: { center: [37.5125, 127.1025], zoom: 14, points: [
      { name: "잠실역", lat: 37.5133, lng: 127.1001 },
      { name: "롯데월드몰", lat: 37.5136, lng: 127.1036 },
      { name: "석촌호수", lat: 37.5095, lng: 127.1018 }
    ]},
    4: { center: [37.4880, 127.0760], zoom: 13, points: [
      { name: "일원1동", lat: 37.4885, lng: 127.0842 },
      { name: "달터근린공원", lat: 37.4862, lng: 127.0736 },
      { name: "대모산 자락길", lat: 37.4808, lng: 127.0808 },
      { name: "양재천", lat: 37.4917, lng: 127.0701 }
    ]},
    5: { center: [37.4885, 127.0980], zoom: 14, points: [
      { name: "일원1동", lat: 37.4885, lng: 127.0842 },
      { name: "일원에코파크", lat: 37.4926, lng: 127.0915 },
      { name: "수서역", lat: 37.4875, lng: 127.1018 },
      { name: "탄천어울림공원", lat: 37.4900, lng: 127.1095 }
    ]},
    6: { center: [37.5085, 127.0560], zoom: 14, points: [
      { name: "선정릉", lat: 37.5045, lng: 127.0490 },
      { name: "코엑스·별마당", lat: 37.5117, lng: 127.0596 },
      { name: "삼성동 카페", lat: 37.5080, lng: 127.0620 }
    ]},
    7: { center: [37.5160, 127.1180], zoom: 14, points: [
      { name: "올림픽공원", lat: 37.5209, lng: 127.1215 },
      { name: "몽촌호", lat: 37.5165, lng: 127.1190 },
      { name: "방이동·송리단길", lat: 37.5105, lng: 127.1112 }
    ]},
    8: { center: [37.5410, 127.0520], zoom: 14, points: [
      { name: "서울숲", lat: 37.5444, lng: 127.0374 },
      { name: "성수동 카페거리", lat: 37.5446, lng: 127.0560 },
      { name: "뚝섬한강공원", lat: 37.5293, lng: 127.0695 }
    ]},
    9: { center: [37.5230, 127.0300], zoom: 14, points: [
      { name: "도산공원", lat: 37.5245, lng: 127.0352 },
      { name: "가로수길", lat: 37.5203, lng: 127.0229 }
    ]},
    10: { center: [37.3720, 127.1150], zoom: 13, points: [
      { name: "정자동 카페거리", lat: 37.3672, lng: 127.1082 },
      { name: "율동공원", lat: 37.3775, lng: 127.1365 }
    ]}
  };

  return {
    CATS,
    CHIPS,
    REGIONS,
    SREGIONS,
    PLACES: CLEAN_PLACES,
    COURSES: CLEAN_COURSES,
    RUN_ROUTES: CLEAN_RUN_ROUTES,
    RUN_SPOTS,
    SKETCH_RUNS,
    COURSE_PATHS,
    WINTER,
    SOURCES,
    REMOVED_COUNT: REMOVED_IDS.size
  };
})();
