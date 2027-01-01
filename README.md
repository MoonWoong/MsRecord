# M's Record

편안한 방 일러스트 속 5개 오브젝트를 눌러 자주 쓰는 개인 도구로 이동하는 **중앙 허브 페이지**입니다.
별도의 빌드 도구 없이 순수 HTML / CSS / JavaScript로 동작하며, **Netlify / Vercel** 이중 호스팅 및 **Google AI Studio(Node `server.js`)** 실행을 모두 지원합니다.

## 구성 공간 (Room Objects)

- **Kitchen** — CookMaster 냉장고를 부탁해 (외부: Vercel)
- **To-Do** — 할 일 스티커 보드 (`todo.html`, Firestore 실시간 동기화)
- **Running** — PaceMaster 러닝일지 (외부: Netlify / Vercel 호스트 자동 분기)
- **Vocal** — VocalMaster 남자 보컬 추천곡 (외부: Netlify / Vercel 호스트 자동 분기)
- **Local** — CourseMaster 동네 맛집·러닝·산책 코스 (외부: Netlify / Vercel 호스트 자동 분기)

## 주요 파일

- `index.html` / `style.css` / `app.js` — 인터랙티브 방 허브, 영화관 모드 뷰어, Paper/Night 테마, 개발자 메모 모달
- `links.js` — 호스트 자동 분기 URL 및 Room Objects 메타데이터
- `todo.html` / `todo-db.js` — 할 일 스티커 보드 및 Firestore(`msrecord_todo/board`) 실시간 동기화
- `firebase-config.js` / `firebase-notes.js` — 개발자 메모(`devNotes`) Firestore 실시간 동기화 (Firebase Web SDK `11.4.0`)
- `firestore.rules` — 공용 DB(`elated-pattern-rmn89`) 통합 보안 규칙
- `manifest.webmanifest` / `assets/` — PWA 매니페스트 및 소파 아이콘(`favicon.svg`, `apple-touch-icon.png`, `icon-192/512.png`)
- `server.js` — 정적 허용 파일만 서빙하는 Express 서버 (미존재 정적 확장자 404 반환)

## 로컬 실행

```bash
npm start
# 기본 포트: http://localhost:3000
```
