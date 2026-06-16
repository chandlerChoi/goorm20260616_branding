# SleepApp 브랜딩 페이지 (GitHub Pages)

> Anthropic Light Theme 스타일의 SleepApp 홍보 랜딩 페이지

## 개요

SleepApp의 주요 기능과 화면을 소개하는 정적 브랜딩 웹페이지입니다.
GitHub Pages에 배포하여 프로젝트 홍보 및 포트폴리오 용도로 활용합니다.

## 기술 스택

| 항목 | 기술 |
|------|------|
| 마크업 | HTML5 |
| 스타일 | CSS3 (커스텀 속성, Grid, Flexbox, 반응형) |
| 인터랙션 | Vanilla JavaScript (ES6+) |
| 폰트 | Google Fonts — Inter |
| 디자인 | Anthropic Light Theme |

## 디자인 스타일

Anthropic 공식 사이트의 Light Theme를 참고한 디자인입니다:

- **배경**: 따뜻한 크림 톤 (`#FAF9F7`)
- **텍스트**: 깊은 차콜 (`#1A1A1A`) + 회색 보조 (`#5A5A5A`)
- **액센트**: SleepApp 보라색 (`#6C63FF`)
- **타이포그래피**: Inter 폰트, -0.02em 자간, 700/600/500 웨이트
- **레이아웃**: 넉넉한 여백, 1200px 컨테이너, 둥근 카드
- **인터랙션**: 미세한 호버 효과, 부드러운 전환(0.25s)

## 페이지 구성

### 1. Hero 섹션
- 앱 타이틀 "더 나은 수면, 더 깊은 평화"
- React Native + TypeScript MVP 배지
- GitHub 소스코드 링크 버튼
- 홈 화면 폰 목업 (다이내믹 아일랜드 스타일)

### 2. Stats Bar
- 8개 화면 / 12개 콘텐츠 / 4개 스토어 / 3개 프리셋
- IntersectionObserver 기반 카운트업 애니메이션

### 3. Features (6개 기능 카드)
- 수면 콘텐츠, 명상 프로그램, 포모도로 타이머
- 감정 기록, Sleep Timer, AI 추천
- 스크롤 시 순차 페이드인 애니메이션

### 4. Screens Showcase (8개 탭)
- 로그인 / 홈 / 명상 / 수면 / 집중 / 프로필 / 감정기록 / 플레이어
- 탭 클릭 시 설명 + 스크린샷 동시 전환 (스케일 + 페이드 애니메이션)
- 실제 앱 캡처 이미지를 폰 목업 안에 표시

### 5. Architecture
- 4개 기술 카드 (Expo SDK 56, Zustand, expo-av, Clean Architecture)
- Presentation → Domain ← Data 레이어 다이어그램 (색상 구분)

### 6. Roadmap
- Phase 1(MVP, 완료) → Phase 2 → Phase 3 → Phase 4
- 타임라인 UI (세로선 + 점 + 카드)

### 7. CTA (Call to Action)
- `git clone` 명령어 코드 블록 (원클릭 복사 버튼)
- GitHub 링크 버튼

### 8. Footer
- 브랜드 로고, 기술 스택, 저작권

## 파일 구조

```
docs/
├── index.html          # 메인 HTML (시맨틱 구조)
├── styles.css          # 전체 스타일 (CSS 커스텀 속성 기반)
├── script.js           # 인터랙션 (탭 전환, 카운트업, 스크롤 애니메이션)
├── images/             # 앱 화면 캡처 이미지 (Playwright로 자동 촬영)
│   ├── 01_login.png
│   ├── 02_home.png
│   ├── 03_meditation.png
│   ├── 04_sleep.png
│   ├── 05_focus.png
│   ├── 06_profile.png
│   ├── 07_mood.png
│   └── 08_player.png
└── README.md           # 이 파일
```

## 반응형 대응

| 브레이크포인트 | 대상 | 주요 변경 |
|--------------|------|----------|
| > 1024px | 데스크톱 | 2열 그리드, 좌우 배치 |
| 768~1024px | 태블릿 | 1열 전환, 중앙 정렬 |
| < 768px | 모바일 | 햄버거 메뉴, 카드 1열, 축소 폰 목업 |
| < 480px | 소형 모바일 | 버튼 100% 너비, 패딩 축소 |

## JavaScript 기능

| 기능 | 구현 방식 |
|------|----------|
| 네비게이션 스크롤 | `scroll` 이벤트 → `nav.scrolled` 클래스 토글 |
| 모바일 메뉴 | 햄버거 버튼 → `.nav-links.open` 토글 |
| 화면 탭 전환 | `data-screen` 속성 → 이미지/텍스트 동적 교체 |
| 카운트업 | `IntersectionObserver` + `requestAnimationFrame` |
| 스크롤 애니메이션 | `IntersectionObserver` → `.visible` 클래스 순차 추가 |
| 코드 복사 | `navigator.clipboard.writeText()` + 아이콘 전환 |

## 스크린샷 촬영 방법

Playwright(headless Chromium)로 자동 촬영:
- 뷰포트: 375×812 (모바일), 2x 스케일
- 다크 모드 (`prefers-color-scheme: dark`)
- 각 화면 네비게이션 후 2초 대기 → 캡처

## GitHub Pages 배포

1. GitHub 저장소 → Settings → Pages
2. Source: **Deploy from a branch**
3. Branch: `main`, Folder: `/docs`
4. Save → 1~2분 후 배포 완료

배포 URL: `https://chandlerchoi.github.io/Goorm260610Calm/`
