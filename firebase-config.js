/**
 * M's Record — Firebase Firestore 연결 설정 (개발자 메모 DB 저장용)
 *
 * 사용 방법:
 * 1. Firebase 콘솔(https://console.firebase.google.com)에서 프로젝트 선택 (또는 새 프로젝트 생성)
 * 2. 프로젝트 설정 → 일반 → 내 앱(웹)에서 firebaseConfig 값을 아래에 붙여넣기
 * 3. Firestore Database 생성 후, 같은 폴더의 firestore.rules 내용을 규칙 탭에 붙여넣어 게시
 *    - 기본 데이터베이스((default))를 쓰면 databaseId는 빈 문자열("")로 두세요.
 *    - 별도 이름의 DB를 만들었다면 databaseId에 그 DB ID를 적으세요.
 */
window.MSRECORD_FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
  databaseId: ""
};
