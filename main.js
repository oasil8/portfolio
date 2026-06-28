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
if (typedEl) type();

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

if (hamburger && navLinks) {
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
}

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
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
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
