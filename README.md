# M's Record

소소한 기록들과 자주 머무는 사이트 링크들을 모아두는 **개인 다이어리형 중앙 허브 페이지**입니다.
별도의 빌드 도구 없이 순수 HTML / CSS / JavaScript로 만들어져 **GitHub Pages**에 바로 올릴 수 있습니다.

## 구성 파일

- `index.html` — 메인 페이지 구조
- `style.css` — 종이 다이어리 / 밤 책상 테마 스타일
- `links.js` — 기본 링크 목록 (여기만 수정하면 모든 기기에 반영됩니다)
- `app.js` — 카테고리 필터, 검색, 한 줄 메모, 링크 추가/수정/내보내기 기능

## 링크 수정 방법

1. **영구 반영**: `links.js` 파일의 `window.DEFAULT_LINKS` 배열을 수정한 뒤 GitHub에 커밋합니다.
2. **브라우저에서 먼저 정리하기**: 페이지 우측 상단의 **`+ 링크 추가`**로 편집한 다음, **`links.js 코드 복사`** 버튼을 눌러 `links.js`에 붙여넣습니다.

## GitHub Pages 배포 방법

1. GitHub 저장소의 **Settings → Pages** 이동
2. **Source**를 `Deploy from a branch`로 선택
3. Branch를 `main` / `/ (root)`로 지정하고 **Save**
