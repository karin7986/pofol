# 강민정 취업용 개인 포트폴리오 웹사이트 (Nursing & NGO Portfolio)

인사 담당자(HR)가 강민정 지원자의 **인적사항, 활동사항, 자격사항 및 계획**을 쉽고 빠르게 확인하고 직관적으로 검토할 수 있도록 설계된 멀티페이지 포트폴리오 웹사이트입니다.

## 📂 프로젝트 구조

* **[index.html](file:///C:/Users/user/Documents/portfolio/index.html)** (인적사항 / 홈)
  * 인적사항, 학업 성취도(학점 4.03), 자기소개서 요약 및 SWOT(강점/약점/기회/위협) 자기 분석 카드 수록.
* **[activities.html](file:///C:/Users/user/Documents/portfolio/activities.html)** (활동사항 타임라인)
  * 심폐소생술 동아리 회장, RCY 대한적십자, 굿네이버스 NGO 행정봉사/서포터즈, 아동 복지 봉사 등 교내외 활동 타임라인 제공.
  * 카테고리별 실시간 분류 필터 탑재.
* **[certificates.html](file:///C:/Users/user/Documents/portfolio/certificates.html)** (자격 및 계획)
  * 실제 업로드된 8개의 증명서 및 서류 이미지([images/](file:///C:/Users/user/Documents/portfolio/images) 폴더)를 활용한 그리드 갤러리.
  * 이미지를 클릭하면 모달 팝업으로 확대해 볼 수 있는 라이트박스(Lightbox) 기능 지원.
  * 교내 학술제 및 약물용량계산대회 수상 계획, 토익 어학 점수 보완 계획 수록.
* **[style.css](file:///C:/Users/user/Documents/portfolio/style.css)** (디자인 시스템)
  * 보건/간호/NGO 분야에 부합하는 신뢰감 있고 편안한 **에메랄드 & 민트** 컬러 테마 적용.
  * 사용자 편의를 위한 반응형 웹 그리드 디자인 및 고급스러운 글래스모피즘(Glassmorphism) 스타일 카드.
  * 다크 모드(Dark Theme) 완벽 지원.
* **[main.js](file:///C:/Users/user/Documents/portfolio/main.js)** (기능 스크립트)
  * 다크 모드 교차 적용 및 로컬 저장소(`localStorage`)를 이용한 테마 설정 유지.
  * 모바일 기기 화면을 고려한 토글 반응형 메뉴바 제어.
  * 타임라인 필터링 및 증명서 라이트박스 팝업 기능.

---

## 🚀 실행 방법

### 1. 직접 열기
인터넷 연결 여부와 상관없이 웹 브라우저에서 바로 확인하실 수 있습니다.
* **[index.html](file:///C:/Users/user/Documents/portfolio/index.html)** 파일을 더블 클릭하여 크롬, 엣지, 사파리 등의 브라우저로 엽니다.

### 2. 로컬 웹 서버로 열기 (개발 및 테스트용)
만약 로컬 호스트 주소(`http://localhost`) 환경으로 띄우고 싶다면, VS Code의 **Live Server** 익스텐션을 사용하시거나 아래 명령어를 터미널에서 실행해 주세요.

**Node.js 패키지 서버 사용 시:**
```bash
npx http-server -p 3000
```
그 후 브라우저에서 `http://localhost:3000`으로 접속합니다.
