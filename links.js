/**
 * M's Record — 방 오브젝트 & 기본 링크 설정
 *
 * 1) ROOM_OBJECTS: 방 화면의 오브젝트를 누르면 영화관 모드 프레임으로 열리는 5개 핵심 공간입니다.
 *    - 냉장고(CookMaster) & 러닝 벤치(PaceMaster)는 실서비스 주소가 연결돼 있습니다.
 *    - 할일목록(todo.html), 남자 노래방 신곡(karaoke.html), 우리 동네 코스(courses.html)는
 *      같은 사이트 안의 자체 페이지입니다.
 * 2) DEFAULT_LINKS: 방 아래 '더 모아둔 기록들'에 표시되는 추가 링크입니다.
 */
window.ROOM_OBJECTS = [
  {
    id: "fridge",
    title: "CookMaster 냉장고",
    shortLabel: "냉장고",
    category: "Kitchen",
    url: "https://cookmaster-six.vercel.app",
    image: "assets/obj-fridge.jpg",
    description: "냉장고 재고와 유통기한을 챙기고 오늘 먹을 레시피를 바로 고르는 주방 코너.",
    hint: "문 위의 메모를 누르면 CookMaster가 화면 안에 열려요.",
    color: "#c96f53",
    hotspot: { left: 6, top: 42, width: 13, height: 43, pinX: 50, pinY: 22 }
  },
  {
    id: "todo",
    title: "할일 스티커 보드",
    shortLabel: "할일목록",
    category: "To-Do",
    url: "todo.html",
    image: "assets/obj-todo.jpg",
    description: "해야 할 일을 스티커 메모처럼 자유롭게 붙이고, 필요할 때만 기한을 넣는 벽면 달력 코너.",
    hint: "달력을 누르면 할일 스티커 보드가 화면 안에 열려요.",
    color: "#c98b32",
    hotspot: { left: 29.8, top: 33, width: 11.4, height: 17.2, pinX: 50, pinY: 14 }
  },
  {
    id: "running",
    title: "PaceMaster 러닝",
    shortLabel: "러닝 대시보드",
    category: "Running",
    url: "https://remarkable-phoenix-fa1ec2.netlify.app",
    image: "assets/obj-running.jpg",
    description: "러닝화 마일리지, 훈련 부하(ACWR), 양천 하프·경주 풀 준비 기록이 모인 러닝 벤치.",
    hint: "러닝 벤치와 신발을 누르면 대시보드가 열려요.",
    color: "#5b8e72",
    hotspot: { left: 28, top: 52, width: 14.5, height: 26.5, pinX: 50, pinY: 82 }
  },
  {
    id: "karaoke",
    title: "남자 노래방 신곡",
    shortLabel: "노래 부스",
    category: "Music",
    url: "karaoke.html",
    image: "assets/obj-karaoke.jpg",
    description: "103곡(102장) TJ·금영 번호 복사, 추천 코스, 가사 영상까지 담은 자체 노래방 수첩.",
    hint: "노래 부스를 누르면 노래방 페이지가 화면 안에 열려요.",
    color: "#5e6da8",
    hotspot: { left: 60, top: 35, width: 21, height: 41, pinX: 48, pinY: 22 }
  },
  {
    id: "courses",
    title: "우리 동네 코스",
    shortLabel: "동네 지도",
    category: "Local",
    url: "courses.html",
    image: "assets/obj-map.jpg",
    description: "일원1동 출발 산책·맛집·카페, 유명 러닝코스와 스케치런을 꽂아 둔 자체 동네 지도.",
    hint: "동네 지도를 누르면 코스 페이지가 화면 안에 열려요.",
    color: "#b8873c",
    hotspot: { left: 82, top: 31, width: 12.5, height: 51, pinX: 50, pinY: 18 }
  }
];

window.DEFAULT_LINKS = [
  {
    id: "github",
    title: "GitHub",
    url: "https://github.com/MoonWoong",
    category: "Archive",
    icon: "🗂️",
    description: "지금까지 만든 코드와 작은 실험들을 보관하는 서랍.",
    updated: "2026.12"
  }
];
