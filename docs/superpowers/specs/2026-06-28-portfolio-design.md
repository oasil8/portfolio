---
name: portfolio-design
description: 미니멀 다크 개인 포트폴리오 웹사이트 설계 문서
metadata:
  type: project
---

# 개인 포트폴리오 웹사이트 설계

## 개요

미니멀한 다크 테마의 개인 포트폴리오 사이트. HTML/CSS/바닐라 JS로 구현하며 반응형 디자인 지원.

## 파일 구조

```
portfolio/
├── index.html
├── style.css
└── main.js
```

## 섹션 구성

### 1. 내비게이션 (Nav)
- 좌측: 로고 텍스트 (`YN.`)
- 우측: `About` · `Projects` · `Contact` 앵커 링크
- 스크롤 시 배경 반투명 + `backdrop-filter: blur` 효과
- 모바일: 햄버거 버튼 → 드로어 메뉴 토글 (JS)

### 2. 히어로 섹션 (Hero)
- 풀스크린 높이 (`100vh`), 중앙 정렬
- `Hello, I'm` + 큰 이름 텍스트 (플레이스홀더: `Your Name`)
- 직함 타이핑 커서 애니메이션 (JS)
- 인디고 CTA 버튼 → `#projects` 섹션 스크롤

### 3. 프로젝트 카드 (Projects)
- 3열 CSS Grid, 모바일에서 1열
- 카드 구성: 상단 인디고 컬러 바 / 프로젝트명 / 한 줄 설명 / tech stack 태그 / GitHub 링크 버튼
- hover: 카드 translateY(-6px) + box-shadow 강조

### 4. Contact 폼
- 필드: Name / Email / Message
- 인디고 Submit 버튼
- JS 클라이언트사이드 유효성 검사 (빈 값, 이메일 형식)
- 제출 시 인라인 성공 메시지 표시 (실제 전송 없음)

## 스타일 토큰

| 항목 | 값 |
|---|---|
| 배경 | `#0F0F0F` |
| 표면 (카드) | `#1A1A2E` |
| 포인트 | `#7C3AED` |
| 텍스트 기본 | `#E2E2E2` |
| 텍스트 서브 | `#8892A0` |
| 폰트 | Inter (Google Fonts) |

## 반응형 브레이크포인트

| 화면 | 레이아웃 |
|---|---|
| `> 768px` | 3열 카드 그리드, 가로 내비 |
| `≤ 768px` | 1열 카드, 햄버거 메뉴 |

## 인터랙션 (JS)

1. **타이핑 애니메이션** — 히어로 직함 텍스트를 한 글자씩 타이핑 후 커서 깜빡임
2. **스크롤 내비** — 스크롤 이벤트로 nav 배경 투명→불투명 전환
3. **햄버거 메뉴** — 모바일 토글 드로어
4. **Contact 유효성 검사** — 제출 전 필드 검증, 오류 인라인 표시
5. **Smooth scroll** — 앵커 링크 클릭 시 부드러운 스크롤
