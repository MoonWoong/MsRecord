/**
 * M's Record — 방 오브젝트 설정
 *
 * 방 화면의 포인트를 누르면 영화관 모드 프레임으로 열리는 6개 핵심 공간입니다.
 * - Kitchen (CookMaster), Running (PaceMaster), Vocal (VocalMaster), Local (CourseMaster)는
 *   각각 독립 배포된 외부 사이트가 연결돼 있습니다.
 * - To-Do (todo.html), Budget (subscriptions.html)는 같은 사이트 안의 자체 페이지입니다.
 *
 * 도메인에 따른 자동 링크 전환
 * - *.netlify.app 으로 열리면 → 외부 앱 4곳을 각 앱의 Netlify 주소로 연결합니다.
 * - 그 밖의 호스트(vercel.app, localhost, 127.0.0.1, 미리보기 등)에서는 Vercel 주소를 기본값으로 씁니다.
 *   (2027-01-27 Netlify 크레딧 리셋 전까지 Vercel 단일 운영)
 */
(function () {
  const APP_URLS = {
    netlify: {
      // CookMaster는 아직 Netlify 프로젝트가 없어(2026-12-31 연결 보류) 기존 Vercel 주소로 연결합니다.
      // 나중에 CookMaster를 Netlify에 연결하면 "https://cookmaster-ms.netlify.app/"로 바꾸면 됩니다.
      fridge: "https://cookmaster-six.vercel.app/",
      running: "https://remarkable-phoenix-fa1ec2.netlify.app/",
      vocal: "https://vocalmaster-ms.netlify.app/",
      local: "https://coursemaster-ms.netlify.app/"
    },
    vercel: {
      fridge: "https://cookmaster-six.vercel.app/",
      running: "https://dashboard-eta-woad-47.vercel.app/",
      vocal: "https://vocalmaster-theta.vercel.app/",
      local: "https://coursemaster-chi.vercel.app/"
    }
  };

  const host = (window.location && window.location.hostname ? window.location.hostname : "").toLowerCase();
  const isNetlify = host === "netlify.app" || host.endsWith(".netlify.app");
  const usingVercel = !isNetlify;
  const urls = usingVercel ? APP_URLS.vercel : APP_URLS.netlify;
  window.MSRECORD_LINK_TARGET = usingVercel ? "vercel" : "netlify";

  window.ROOM_OBJECTS = [
    {
      id: "fridge",
      title: "CookMaster 냉장고를 부탁해",
      shortLabel: "Kitchen",
      category: "Kitchen",
      url: urls.fridge,
      image: "assets/obj-fridge.jpg",
      description: "냉장고 재고와 유통기한을 챙기고 오늘 먹을 레시피를 바로 고르는 주방 코너.",
      hint: "문 위의 메모를 누르면 CookMaster가 화면 안에 열려요.",
      color: "#c96f53",
      hotspot: { left: 6, top: 42, width: 13, height: 43, pinX: 50, pinY: 22 }
    },
    {
      id: "todo",
      title: "할 일 스티커 보드",
      shortLabel: "To-Do",
      category: "To-Do",
      url: "todo.html",
      image: "assets/obj-todo.jpg",
      description: "해야 할 일을 스티커 메모처럼 자유롭게 붙이고, 필요할 때만 기한을 넣는 벽면 달력 코너.",
      hint: "달력을 누르면 할 일 스티커 보드가 화면 안에 열려요.",
      color: "#c98b32",
      hotspot: { left: 29.8, top: 33, width: 11.4, height: 17.2, pinX: 50, pinY: 14 }
    },
    {
      id: "running",
      title: "PaceMaster 러닝일지",
      shortLabel: "Running",
      category: "Running",
      url: urls.running,
      image: "assets/obj-running.jpg",
      description: "러닝화 마일리지, 훈련 부하(ACWR), 양천 하프·경주 풀 준비 기록이 모인 러닝 벤치.",
      hint: "러닝 벤치와 신발을 누르면 대시보드가 열려요.",
      color: "#5b8e72",
      hotspot: { left: 28, top: 52, width: 14.5, height: 26.5, pinX: 50, pinY: 82 }
    },
    {
      id: "subs",
      title: "구독 · 고정지출 보드",
      shortLabel: "Budget",
      category: "Budget",
      url: "subscriptions.html",
      image: "assets/obj-subs.jpg",
      description: "OTT · AI 툴 · 통신비 · 보험 · 대출 이자의 결제일과 해지 검토일을 달력·스티커로 가볍게 정리.",
      hint: "보조 책상 위 서류·메모를 누르면 구독 보드가 화면 안에 열려요.",
      color: "#7a5ea8",
      hotspot: { left: 54.5, top: 51, width: 11.4, height: 30, pinX: 52, pinY: 36 }
    },
    {
      id: "karaoke",
      title: "남자 보컬 추천곡",
      shortLabel: "Vocal",
      category: "Vocal",
      url: urls.vocal,
      image: "assets/obj-karaoke.jpg",
      description: "TJ·금영 번호 복사, 초성 검색, 키 조절·개인 메모, 랜덤 선곡을 담은 VocalMaster.",
      hint: "노래 부스를 누르면 노래방 페이지가 화면 안에 열려요.",
      color: "#5e6da8",
      hotspot: { left: 66.2, top: 38, width: 15.2, height: 38, pinX: 46, pinY: 22 }
    },
    {
      id: "courses",
      title: "동네 맛집·러닝·산책 코스",
      shortLabel: "Local",
      category: "Local",
      url: urls.local,
      image: "assets/obj-map.jpg",
      description: "일원1동 출발 서울·분당 14개 코스와 네이버 지도, 실시간 날씨 추천, 미니맵을 담은 CourseMaster.",
      hint: "동네 지도를 누르면 코스 페이지가 화면 안에 열려요.",
      color: "#b8873c",
      hotspot: { left: 82, top: 31, width: 12.5, height: 51, pinX: 50, pinY: 18 }
    }
  ];
})();
