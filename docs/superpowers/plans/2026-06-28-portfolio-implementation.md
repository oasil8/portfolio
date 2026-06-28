# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 미니멀 다크 테마 개인 포트폴리오 사이트를 HTML/CSS/바닐라 JS 3개 파일로 구현한다.

**Architecture:** index.html이 구조를 담고, style.css가 모든 시각적 스타일(다크 테마, 반응형, 애니메이션)을 담당하며, main.js가 타이핑 애니메이션·스크롤 이벤트·햄버거 메뉴·폼 유효성 검사를 처리한다.

**Tech Stack:** HTML5, CSS3 (CSS Grid, Flexbox, CSS Custom Properties), Vanilla JavaScript (ES6+), Google Fonts (Inter)

---

## File Map

| 파일 | 역할 |
|---|---|
| `index.html` | 전체 마크업 구조 (nav, hero, projects, contact) |
| `style.css` | 다크 테마 토큰, 레이아웃, 컴포넌트 스타일, 반응형 |
| `main.js` | 타이핑 애니메이션, 스크롤 nav, 햄버거 메뉴, 폼 검증 |

---

### Task 1: index.html — 전체 마크업 뼈대

**Files:**
- Create: `index.html`

- [ ] **Step 1: index.html 파일 생성**

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your Name · Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>

  <!-- NAV -->
  <nav class="nav" id="nav">
    <div class="nav__inner">
      <a href="#hero" class="nav__logo">YN.</a>
      <button class="nav__hamburger" id="hamburger" aria-label="메뉴 열기">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav__links" id="navLinks">
        <li><a href="#about" class="nav__link">About</a></li>
        <li><a href="#projects" class="nav__link">Projects</a></li>
        <li><a href="#contact" class="nav__link">Contact</a></li>
      </ul>
    </div>
  </nav>

  <!-- HERO -->
  <section class="hero" id="hero">
    <div class="hero__content">
      <p class="hero__greeting">Hello, I'm</p>
      <h1 class="hero__name">Your Name</h1>
      <p class="hero__role">
        <span class="hero__typed" id="typedText"></span>
        <span class="hero__cursor">|</span>
      </p>
      <a href="#projects" class="btn btn--primary">View My Work</a>
    </div>
  </section>

  <!-- ABOUT (앵커 타겟) -->
  <div id="about"></div>

  <!-- PROJECTS -->
  <section class="projects" id="projects">
    <div class="container">
      <h2 class="section__title">Projects</h2>
      <div class="projects__grid">

        <article class="card">
          <div class="card__bar"></div>
          <div class="card__body">
            <h3 class="card__title">Project One</h3>
            <p class="card__desc">웹 애플리케이션 설명이 여기에 들어갑니다. 문제를 어떻게 해결했는지 한두 문장으로 적으세요.</p>
            <ul class="card__tags">
              <li>React</li><li>Node.js</li><li>MongoDB</li>
            </ul>
            <a href="#" class="btn btn--outline">GitHub →</a>
          </div>
        </article>

        <article class="card">
          <div class="card__bar"></div>
          <div class="card__body">
            <h3 class="card__title">Project Two</h3>
            <p class="card__desc">두 번째 프로젝트 설명입니다. 사용한 기술과 성과를 간략히 서술하세요.</p>
            <ul class="card__tags">
              <li>Python</li><li>FastAPI</li><li>PostgreSQL</li>
            </ul>
            <a href="#" class="btn btn--outline">GitHub →</a>
          </div>
        </article>

        <article class="card">
          <div class="card__bar"></div>
          <div class="card__body">
            <h3 class="card__title">Project Three</h3>
            <p class="card__desc">세 번째 프로젝트 설명입니다. 핵심 기능과 배운 점을 포함해 작성하세요.</p>
            <ul class="card__tags">
              <li>TypeScript</li><li>Next.js</li><li>Tailwind</li>
            </ul>
            <a href="#" class="btn btn--outline">GitHub →</a>
          </div>
        </article>

      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section class="contact" id="contact">
    <div class="container">
      <h2 class="section__title">Contact</h2>
      <form class="contact__form" id="contactForm" novalidate>
        <div class="form__group">
          <label for="name">Name</label>
          <input type="text" id="name" name="name" placeholder="홍길동" />
          <span class="form__error" id="nameError"></span>
        </div>
        <div class="form__group">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" placeholder="you@example.com" />
          <span class="form__error" id="emailError"></span>
        </div>
        <div class="form__group">
          <label for="message">Message</label>
          <textarea id="message" name="message" rows="5" placeholder="안녕하세요!"></textarea>
          <span class="form__error" id="messageError"></span>
        </div>
        <button type="submit" class="btn btn--primary">Send Message</button>
        <p class="form__success" id="formSuccess"></p>
      </form>
    </div>
  </section>

  <footer class="footer">
    <p>© 2026 Your Name. Built with HTML, CSS & JS.</p>
  </footer>

  <script src="main.js"></script>
</body>
</html>
```

- [ ] **Step 2: 브라우저에서 index.html 열어 마크업 구조 확인**

`index.html`을 브라우저로 열었을 때 스타일 없는 텍스트 구조가 모두 보여야 한다. (nav, hero, projects 3개, contact form, footer)

- [ ] **Step 3: 커밋**

```bash
git add index.html
git commit -m "feat: add HTML skeleton for portfolio"
```

---

### Task 2: style.css — 토큰·리셋·레이아웃 기반

**Files:**
- Create: `style.css`

- [ ] **Step 1: CSS 커스텀 프로퍼티 + 리셋 + 베이스 작성**

```css
/* ===== TOKENS ===== */
:root {
  --bg:        #0F0F0F;
  --surface:   #1A1A2E;
  --accent:    #7C3AED;
  --accent-h:  #6D28D9;
  --text:      #E2E2E2;
  --text-muted:#8892A0;
  --border:    #2A2A3E;
  --radius:    12px;
  --font:      'Inter', sans-serif;
  --nav-h:     64px;
  --transition:0.25s ease;
}

/* ===== RESET ===== */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--bg);
  color: var(--text);
  font-family: var(--font);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
a { color: inherit; text-decoration: none; }
ul { list-style: none; }
img { max-width: 100%; display: block; }

/* ===== UTILITY ===== */
.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
}

.section__title {
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 700;
  margin-bottom: 48px;
  position: relative;
  display: inline-block;
}
.section__title::after {
  content: '';
  position: absolute;
  left: 0; bottom: -8px;
  width: 40px; height: 3px;
  background: var(--accent);
  border-radius: 2px;
}

/* ===== BUTTONS ===== */
.btn {
  display: inline-block;
  padding: 12px 28px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: background var(--transition), color var(--transition), border-color var(--transition), transform var(--transition);
  border: 2px solid transparent;
}
.btn--primary {
  background: var(--accent);
  color: #fff;
}
.btn--primary:hover {
  background: var(--accent-h);
  transform: translateY(-2px);
}
.btn--outline {
  border-color: var(--accent);
  color: var(--accent);
  background: transparent;
  padding: 8px 20px;
  font-size: 0.85rem;
}
.btn--outline:hover {
  background: var(--accent);
  color: #fff;
}
```

- [ ] **Step 2: 커밋**

```bash
git add style.css
git commit -m "feat: add CSS tokens, reset, utility and button styles"
```

---

### Task 3: style.css — 내비게이션 스타일

**Files:**
- Modify: `style.css` (하단에 추가)

- [ ] **Step 1: 내비게이션 CSS 추가**

```css
/* ===== NAV ===== */
.nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  height: var(--nav-h);
  z-index: 100;
  transition: background var(--transition), backdrop-filter var(--transition);
}
.nav.scrolled {
  background: rgba(15, 15, 15, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}
.nav__inner {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 24px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav__logo {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: -1px;
}
.nav__links {
  display: flex;
  gap: 36px;
}
.nav__link {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text-muted);
  transition: color var(--transition);
  position: relative;
}
.nav__link::after {
  content: '';
  position: absolute;
  left: 0; bottom: -4px;
  width: 0; height: 2px;
  background: var(--accent);
  transition: width var(--transition);
}
.nav__link:hover { color: var(--text); }
.nav__link:hover::after { width: 100%; }

/* hamburger — hidden on desktop */
.nav__hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}
.nav__hamburger span {
  display: block;
  width: 24px; height: 2px;
  background: var(--text);
  border-radius: 2px;
  transition: transform var(--transition), opacity var(--transition);
}

/* hamburger open state */
.nav__hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.nav__hamburger.open span:nth-child(2) { opacity: 0; }
.nav__hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
```

- [ ] **Step 2: 브라우저에서 nav 확인**

페이지를 열면 투명 nav가 보이고, 스크롤하면 배경이 흐릿하게 나타나야 한다 (JS 추가 전이므로 스크롤 효과는 Task 7에서 확인).

- [ ] **Step 3: 커밋**

```bash
git add style.css
git commit -m "feat: add nav styles with scroll-blur and hamburger states"
```

---

### Task 4: style.css — 히어로 섹션 스타일

**Files:**
- Modify: `style.css` (하단에 추가)

- [ ] **Step 1: 히어로 CSS 추가**

```css
/* ===== HERO ===== */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 24px;
  padding-top: var(--nav-h);
  background: radial-gradient(ellipse at 50% 0%, rgba(124,58,237,0.12) 0%, transparent 65%);
}
.hero__content { max-width: 680px; }

.hero__greeting {
  font-size: 1rem;
  color: var(--accent);
  font-weight: 500;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 12px;
}
.hero__name {
  font-size: clamp(2.8rem, 7vw, 5.5rem);
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -2px;
  margin-bottom: 20px;
}
.hero__role {
  font-size: clamp(1rem, 2.5vw, 1.4rem);
  color: var(--text-muted);
  min-height: 2em;
  margin-bottom: 40px;
}
.hero__typed { color: var(--text); }
.hero__cursor {
  color: var(--accent);
  animation: blink 0.8s step-end infinite;
}
@keyframes blink {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0; }
}
```

- [ ] **Step 2: 브라우저에서 히어로 섹션 확인**

풀스크린 히어로 영역이 중앙 정렬되어 보이고 인디고 라디얼 그라디언트 배경이 미묘하게 보여야 한다.

- [ ] **Step 3: 커밋**

```bash
git add style.css
git commit -m "feat: add hero section styles with gradient background"
```

---

### Task 5: style.css — 프로젝트 카드 스타일

**Files:**
- Modify: `style.css` (하단에 추가)

- [ ] **Step 1: 프로젝트 그리드·카드 CSS 추가**

```css
/* ===== PROJECTS ===== */
.projects {
  padding: 100px 0;
}
.projects__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

/* CARD */
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform var(--transition), box-shadow var(--transition);
}
.card:hover {
  transform: translateY(-6px);
  box-shadow: 0 20px 40px rgba(124, 58, 237, 0.18);
}
.card__bar {
  height: 4px;
  background: linear-gradient(90deg, var(--accent), #a78bfa);
}
.card__body {
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
}
.card__title {
  font-size: 1.1rem;
  font-weight: 600;
}
.card__desc {
  font-size: 0.9rem;
  color: var(--text-muted);
  line-height: 1.65;
  flex: 1;
}
.card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.card__tags li {
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--accent);
  background: rgba(124, 58, 237, 0.12);
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid rgba(124, 58, 237, 0.25);
}
```

- [ ] **Step 2: 브라우저에서 카드 3개 확인**

카드 3개가 가로로 나열되고, hover 시 위로 살짝 이동하며 인디고 그림자가 나타나야 한다.

- [ ] **Step 3: 커밋**

```bash
git add style.css
git commit -m "feat: add project card grid and hover styles"
```

---

### Task 6: style.css — Contact 폼·푸터·반응형

**Files:**
- Modify: `style.css` (하단에 추가)

- [ ] **Step 1: Contact 폼·푸터·반응형 CSS 추가**

```css
/* ===== CONTACT ===== */
.contact {
  padding: 100px 0;
  background: var(--surface);
}
.contact__form {
  max-width: 560px;
}
.form__group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
}
.form__group label {
  font-size: 0.85rem;
  font-weight: 500;
  color: var(--text-muted);
  letter-spacing: 0.5px;
}
.form__group input,
.form__group textarea {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text);
  font-family: var(--font);
  font-size: 0.95rem;
  padding: 12px 16px;
  transition: border-color var(--transition);
  resize: vertical;
}
.form__group input:focus,
.form__group textarea:focus {
  outline: none;
  border-color: var(--accent);
}
.form__group input::placeholder,
.form__group textarea::placeholder {
  color: var(--text-muted);
  opacity: 0.6;
}
.form__error {
  font-size: 0.8rem;
  color: #f87171;
  min-height: 1em;
}
.form__success {
  margin-top: 16px;
  font-size: 0.9rem;
  color: #4ade80;
  min-height: 1.4em;
}

/* ===== FOOTER ===== */
.footer {
  text-align: center;
  padding: 32px 24px;
  font-size: 0.8rem;
  color: var(--text-muted);
  border-top: 1px solid var(--border);
}

/* ===== RESPONSIVE ===== */
@media (max-width: 900px) {
  .projects__grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 600px) {
  .projects__grid { grid-template-columns: 1fr; }

  .nav__links {
    position: fixed;
    top: var(--nav-h); left: 0; right: 0;
    background: rgba(15, 15, 15, 0.97);
    backdrop-filter: blur(12px);
    flex-direction: column;
    align-items: center;
    gap: 32px;
    padding: 40px 0;
    transform: translateX(100%);
    transition: transform var(--transition);
    border-top: 1px solid var(--border);
  }
  .nav__links.open { transform: translateX(0); }
  .nav__hamburger { display: flex; }
}
```

- [ ] **Step 2: 브라우저 창을 600px 이하로 줄여 반응형 확인**

모바일 너비에서 카드가 1열로 바뀌고 햄버거 버튼이 나타나야 한다.

- [ ] **Step 3: 커밋**

```bash
git add style.css
git commit -m "feat: add contact form, footer styles and responsive breakpoints"
```

---

### Task 7: main.js — 모든 인터랙션 구현

**Files:**
- Create: `main.js`

- [ ] **Step 1: main.js 파일 작성**

```js
/* ============================================================
   1. TYPING ANIMATION
   ============================================================ */
const ROLES = ['Full Stack Developer', 'UI/UX Enthusiast', 'Problem Solver'];
const typedEl = document.getElementById('typedText');
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
  const current = ROLES[roleIndex];
  if (isDeleting) {
    typedEl.textContent = current.slice(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.slice(0, charIndex + 1);
    charIndex++;
  }

  let delay = isDeleting ? 60 : 100;

  if (!isDeleting && charIndex === current.length) {
    delay = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % ROLES.length;
    delay = 400;
  }

  setTimeout(type, delay);
}
type();

/* ============================================================
   2. SCROLL NAV (배경 blur 처리)
   ============================================================ */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ============================================================
   3. HAMBURGER MENU
   ============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  navLinks.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

// 링크 클릭 시 메뉴 닫기
navLinks.querySelectorAll('.nav__link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    hamburger.setAttribute('aria-label', '메뉴 열기');
  });
});

/* ============================================================
   4. CONTACT FORM VALIDATION
   ============================================================ */
const form        = document.getElementById('contactForm');
const nameInput   = document.getElementById('name');
const emailInput  = document.getElementById('email');
const msgInput    = document.getElementById('message');
const nameError   = document.getElementById('nameError');
const emailError  = document.getElementById('emailError');
const msgError    = document.getElementById('messageError');
const formSuccess = document.getElementById('formSuccess');

function validateEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
}

function clearErrors() {
  [nameError, emailError, msgError].forEach(el => { el.textContent = ''; });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  clearErrors();
  formSuccess.textContent = '';

  const name  = nameInput.value.trim();
  const email = emailInput.value.trim();
  const msg   = msgInput.value.trim();
  let valid = true;

  if (!name) {
    nameError.textContent = '이름을 입력해 주세요.';
    valid = false;
  }
  if (!email) {
    emailError.textContent = '이메일을 입력해 주세요.';
    valid = false;
  } else if (!validateEmail(email)) {
    emailError.textContent = '올바른 이메일 형식이 아닙니다.';
    valid = false;
  }
  if (!msg) {
    msgError.textContent = '메시지를 입력해 주세요.';
    valid = false;
  }

  if (valid) {
    form.reset();
    formSuccess.textContent = '메시지가 전송되었습니다. 감사합니다!';
    setTimeout(() => { formSuccess.textContent = ''; }, 4000);
  }
});
```

- [ ] **Step 2: 브라우저에서 모든 인터랙션 확인**

  - 히어로 영역에서 직함 타이핑 → 지우기 → 다음 직함 반복
  - 스크롤 시 nav 배경이 흐릿하게 전환
  - 창을 600px 이하로 줄이고 햄버거 클릭 → 메뉴 열림/닫힘
  - Contact 폼을 빈 채로 제출 → 에러 메시지 3개 표시
  - 올바른 값 입력 후 제출 → 성공 메시지 표시 후 4초 후 사라짐

- [ ] **Step 3: 커밋**

```bash
git add main.js
git commit -m "feat: add typing animation, scroll nav, hamburger menu and form validation"
```

---

### Task 8: 최종 크로스 브라우저 점검 및 완료 커밋

**Files:**
- 변경 없음 (검증 단계)

- [ ] **Step 1: 데스크톱(1280px) 브라우저에서 전체 페이지 스크롤 확인**

  - nav → hero → projects → contact → footer 순서로 섹션이 올바르게 보이는지 확인
  - 카드 3개 가로 배치, hover 효과 동작 여부 확인

- [ ] **Step 2: 브라우저 DevTools 모바일 시뮬레이터(iPhone 390px)에서 확인**

  - 카드 1열, 햄버거 메뉴, 폼 레이아웃 정상 여부

- [ ] **Step 3: 최종 커밋**

```bash
git add .
git commit -m "feat: complete minimal dark portfolio website"
```
