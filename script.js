/* ═══════════════════════════════════════
   SleepApp Branding Page — Interactions
   ═══════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initMobileMenu();
  initScreenTabs();
  initCountUp();
  initScrollAnimations();
  initCopyButton();
});

/* ── Nav scroll effect ── */
function initNavScroll() {
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── Mobile menu toggle ── */
function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const links = document.querySelector('.nav-links');

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    const isOpen = links.classList.contains('open');
    toggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  });

  links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => links.classList.remove('open'));
  });
}

/* ── Screen tabs ── */
const screenData = {
  login: {
    title: '로그인 및 인증',
    desc: '이메일/비밀번호, Google 소셜 로그인, 비회원 체험 3가지 방식을 지원합니다. 비회원도 무료 콘텐츠를 즉시 체험할 수 있으며, 이후 프로필에서 정식 회원으로 전환할 수 있습니다.',
    list: [
      '이메일 / 비밀번호 로그인 및 회원가입',
      'Google 소셜 로그인 (OAuth)',
      '비회원 체험 (Guest) 모드',
      '로그인 ↔ 회원가입 모드 전환'
    ],
    image: 'images/01_login.png'
  },
  home: {
    title: '홈 화면',
    desc: '시간대에 따라 인사말이 자동 변경되며, 퀵 액션 그리드와 Rule-based 추천 엔진이 사용자에게 최적의 콘텐츠를 제안합니다.',
    list: [
      '시간대별 인사말 (아침/오후/저녁/밤)',
      '퀵 액션 그리드 (수면/명상/집중/기분)',
      'Rule-based 시간대 추천 콘텐츠',
      '인기 콘텐츠 목록 + PRO 배지'
    ],
    image: 'images/02_home.png'
  },
  meditation: {
    title: '명상 (Meditation)',
    desc: '6개 카테고리 필터로 원하는 유형의 명상을 빠르게 찾을 수 있습니다. 각 콘텐츠 카드에 제목, 아티스트, 재생 시간이 표시됩니다.',
    list: [
      '전체 / 가이드 명상 / 수면 명상',
      '불안 해소 / 집중 명상 / 호흡',
      '콘텐츠 카드 탭 → 플레이어 모달',
      'PRO 배지 (Premium 전용 콘텐츠)'
    ],
    image: 'images/03_meditation.png'
  },
  sleep: {
    title: '수면 (Sleep)',
    desc: 'Sleep Story, 수면 음악, 빗소리, 백색 소음, 자연의 소리 등 6종의 수면 보조 콘텐츠를 제공합니다. 남색 계열의 차분한 테마를 사용합니다.',
    list: [
      '수면 이야기 / 수면 음악 / 빗소리',
      '백색 소음 / 수면 명상 / 자연의 소리',
      '남색(#5C6BC0) 수면 테마 색상',
      'Sleep Timer 연동 가능'
    ],
    image: 'images/04_sleep.png'
  },
  focus: {
    title: '집중 / 포모도로 (Focus)',
    desc: '포모도로 기법의 3가지 프리셋으로 집중 시간을 관리합니다. 자동 전환, 세션 통계, 집중용 배경 음악이 함께 제공됩니다.',
    list: [
      '3 프리셋: 25/5×4, 50/10×3, 15/3×6',
      'MM:SS 타이머 + 상태 표시',
      '총 집중 시간 / 완료 세션 통계',
      'Lo-Fi, 클래식 집중 음악'
    ],
    image: 'images/05_focus.png'
  },
  profile: {
    title: '프로필 및 구독',
    desc: '사용자 정보, Premium 구독 관리, 앱 설정을 한곳에서 관리합니다. Guest 사용자에게 회원가입 유도 배너가 표시됩니다.',
    list: [
      '아바타 + 이름/이메일 표시',
      'Premium 업그레이드 카드',
      '사용 통계 (집중 시간, 감정 기록)',
      '설정 메뉴 + 로그아웃'
    ],
    image: 'images/06_profile.png'
  },
  mood: {
    title: '감정 기록 (Mood Journal)',
    desc: '이모지 기반 5단계 기분, 스트레스, 수면 품질 척도로 매일의 감정을 기록합니다. 선택적 메모와 히스토리 조회를 지원합니다.',
    list: [
      '기분: 이모지 5단계 (😫~😊)',
      '스트레스 / 수면 품질: 1~5 척도',
      '선택적 메모 입력',
      '과거 기록 히스토리 조회'
    ],
    image: 'images/07_mood.png'
  },
  player: {
    title: '오디오 플레이어',
    desc: '콘텐츠 선택 시 모달로 열리는 전체 화면 플레이어입니다. expo-av 기반으로 백그라운드 재생과 Sleep Timer를 지원합니다.',
    list: [
      '재생/일시정지, ±15초 이동, 정지',
      '진행률 바 + Seek 기능',
      'Sleep Timer (5/10/15/30/60분)',
      '미니 플레이어 + 반복 재생'
    ],
    image: 'images/08_player.png'
  }
};

function initScreenTabs() {
  const tabs = document.querySelectorAll('.screen-tab');
  const titleEl = document.getElementById('screenTitle');
  const descEl = document.getElementById('screenDesc');
  const listEl = document.getElementById('screenList');
  const imageEl = document.getElementById('screenImage');
  const phone = document.querySelector('.screen-phone');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.screen;
      const data = screenData[key];
      if (!data) return;

      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      imageEl.style.opacity = '0';
      phone.style.transform = 'scale(0.95)';

      setTimeout(() => {
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;
        listEl.innerHTML = data.list.map(li => `<li>${li}</li>`).join('');
        imageEl.src = data.image;
        imageEl.alt = data.title;

        imageEl.style.opacity = '1';
        phone.style.transform = 'scale(1)';
      }, 200);
    });
  });
}

/* ── Count-up animation ── */
function initCountUp() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        counters.forEach(counter => {
          const target = parseInt(counter.dataset.target, 10);
          animateCounter(counter, target);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.stats');
  if (statsSection) observer.observe(statsSection);
}

function animateCounter(el, target) {
  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);

    if (progress < 1) {
      requestAnimationFrame(tick);
    }
  }

  requestAnimationFrame(tick);
}

/* ── Scroll animations ── */
function initScrollAnimations() {
  const cards = document.querySelectorAll('.feature-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach(card => observer.observe(card));
}

/* ── Copy button ── */
function initCopyButton() {
  const btn = document.getElementById('copyBtn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    const code = btn.previousElementSibling.textContent;
    navigator.clipboard.writeText(code).then(() => {
      btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>';
      setTimeout(() => {
        btn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>';
      }, 2000);
    });
  });
}
