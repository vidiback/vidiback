const translations = {
  "ko": {
    "langLabel": "한국어",
    "navFeatures": "주요 기능",
    "navWorkflow": "편집 방법",
    "navTools": "무료 도구",
    "headerDownload": "무료 다운로드",
    "menu": "메뉴', close: '닫기",
    "footerTagline": "누구나 쉽고 빠르게 완성하는 모바일 AI 영상 에디터",
    "footerPolicy": "정책",
    "footerTerms": "서비스 약관",
    "footerPrivacy": "개인정보처리방침",
    "footerLicenses": "오픈소스 라이선스",
    "footerContact": "문의하기",
    "companyInfo": "상호명: 모그레빅스 (Mogrevix) · 대표자: 이상준 · 사업자등록번호: 427-33-01973<br>주소: 대구광역시 서구 국채보상로81길 59-9 · 이메일: vidiback.app@gmail.com",
    "contents": "목차",
    "search": "라이브러리 또는 라이선스 검색",
    "empty": "검색 결과가 없습니다.",
    "top": "맨 위로",
    "terms": {
      "meta": "시행일: 2026-07-07 · 모그레빅스(Mogrevix) · vidiback.app@gmail.com",
      "description": "Vidiback 모바일 애플리케이션(Google Play) 서비스 약관입니다.",
      "title": "Vidiback 서비스 약관"
    },
    "privacy": {
      "meta": "시행일: 2026-07-07 · Mogrevix · vidiback.app@gmail.com",
      "description": "Vidiback 개인정보처리방침입니다.",
      "title": "Vidiback 개인정보처리방침"
    }
  },
  "en": {
    "langLabel": "English",
    "navFeatures": "Features",
    "navWorkflow": "How It Works",
    "navTools": "Free Tools",
    "headerDownload": "Free Download",
    "menu": "Menu', close: 'Close",
    "footerTagline": "Simple, fast AI mobile video editing for every creator",
    "footerPolicy": "Legal",
    "footerTerms": "Terms of Service",
    "footerPrivacy": "Privacy Policy",
    "footerLicenses": "Open Source Licenses",
    "footerContact": "Contact",
    "companyInfo": "Company: Mogrevix · Representative: Sangjun Lee · Business Registration No.: 427-33-01973<br>Address: 59-9, Gukchaebosang-ro 81-gil, Seo-gu, Daegu, Republic of Korea · Email: vidiback.app@gmail.com",
    "contents": "Contents",
    "search": "Search libraries or licenses",
    "empty": "No matches found.",
    "top": "Back to top",
    "terms": {
      "meta": "Effective date: 2026-07-07 · Mogrevix · vidiback.app@gmail.com",
      "description": "Terms of Service for the Vidiback mobile application on Google Play.",
      "title": "Vidiback Terms of Service"
    },
    "privacy": {
      "meta": "Effective date: 2026-07-07 · Mogrevix · vidiback.app@gmail.com",
      "description": "Vidiback Privacy Policy.",
      "title": "Vidiback Privacy Policy"
    }
  },
  "ja": {
    "langLabel": "日本語",
    "navFeatures": "主な機能",
    "navWorkflow": "編集の流れ",
    "navTools": "無料ツール",
    "headerDownload": "無料ダウンロード",
    "menu": "メニュー', close: '閉じる",
    "footerTagline": "誰でも手軽に高品質な動画を作れるAIモバイルエディター",
    "footerPolicy": "ポリシー",
    "footerTerms": "利用規約",
    "footerPrivacy": "プライバシーポリシー",
    "footerLicenses": "オープンソースライセンス",
    "footerContact": "お問い合わせ",
    "companyInfo": "屋号: Mogrevix（モグレビックス） · 代表者: 李相俊 (Lee Sangjun) · 事業者登録番号: 427-33-01973<br>住所: 大邱広域市 西区 国彩報償路81ギル 59-9 · Eメール: vidiback.app@gmail.com",
    "contents": "目次",
    "search": "ライブラリやライセンスを検索",
    "empty": "検索結果がありません。",
    "top": "ページ上部へ",
    "terms": {
      "meta": "施行日: 2026-07-07 · Mogrevix · vidiback.app@gmail.com",
      "description": "Google Play向けVidibackモバイルアプリの利用規約です。",
      "title": "Vidiback 利用規約"
    },
    "privacy": {
      "meta": "施行日: 2026-07-07 · Mogrevix · vidiback.app@gmail.com",
      "description": "Vidibackプライバシーポリシーです。",
      "title": "Vidiback プライバシーポリシー"
    }
  }
};

function normalizeLang(value) {
  const v = String(value || '').toLowerCase();
  if (v.startsWith('ja') || v === 'jp') return 'ja';
  if (v.startsWith('en')) return 'en';
  if (v.startsWith('ko') || v === 'kr') return 'ko';
  return '';
}


function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const fromUrl = normalizeLang(params.get('lang'));
  if (translations[fromUrl]) return fromUrl;
  try {
    const fromStorage = normalizeLang(localStorage.getItem('vidiback-lang'));
    if (translations[fromStorage]) return fromStorage;
  } catch (_) {}
  const fromBrowser = normalizeLang(navigator.language);
  return translations[fromBrowser] ? fromBrowser : 'ko';
}


const lang = detectInitialLang();
const copy = translations[lang];
const page = document.querySelector('[data-page]').dataset.page;
const langSwitcher = document.getElementById('languageSwitcher');
document.documentElement.lang = lang;
document.title = copy[page]?.title || copy.footerLicenses + ' | Vidiback';
if (copy[page]) {
  document.querySelector('.meta').textContent = copy[page].meta;
  document.querySelector('meta[name="description"]').content = copy[page].description;
}

document.querySelectorAll('[data-i18n]').forEach(node => {
  node.textContent = copy[node.dataset.i18n];
});
document.querySelector('.company-info').innerHTML = copy.companyInfo;
document.querySelectorAll('[data-label]').forEach(node => {
  node.setAttribute('aria-label', copy[node.dataset.label]);
});
document.querySelectorAll('a[href*=".html"]').forEach(link => {
  const url = new URL(link.href);
  if (url.origin !== location.origin || !/\/(index|terms|privacy|licenses)\.html$/.test(url.pathname)) return;
  url.searchParams.set('lang', lang);
  link.href = url.href;
});
document.querySelectorAll('.lang-option').forEach(option => {
  option.setAttribute('aria-current', String(option.dataset.lang === lang));
  option.addEventListener('click', () => {
    try { localStorage.setItem('vidiback-lang', option.dataset.lang); } catch {}
  });
});
document.addEventListener('click', event => {
  if (!langSwitcher.contains(event.target)) langSwitcher.open = false;
});

const menu = document.querySelector('.mobile-menu');
const navigation = document.querySelector('#navigation');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
  if (open) langSwitcher.open = false;
}
menu.addEventListener('click', () => setMenu(!navigation.classList.contains('open')));
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (langSwitcher.open) {
    langSwitcher.open = false;
    langSwitcher.querySelector('summary').focus();
  }
  if (navigation.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});


function buildContents(panel) {
  document.querySelectorAll('[data-lang-section]').forEach(section => {
    section.classList.toggle('is-active', section.dataset.langSection === lang);
  });
  const compact = matchMedia('(max-width: 950px)');
  const nav = panel.querySelector('nav');
  nav.setAttribute('aria-label', copy.contents);
  const headings = [...document.querySelectorAll('.is-active h3')];
  const links = headings.map((heading, index) => {
    heading.id = 'section-' + (index + 1);
    const link = document.createElement('a');
    link.href = '#' + heading.id;
    link.textContent = heading.textContent;
    link.addEventListener('click', () => {
      if (compact.matches) panel.open = false;
    });
    nav.append(link);
    return link;
  });
  panel.hidden = false;
  panel.open = !compact.matches;
  compact.addEventListener('change', () => { panel.open = !compact.matches; });
  let last = -1;
  function highlight() {
    const index = Math.max(0, headings.findLastIndex(h => h.getBoundingClientRect().top <= 135));
    if (last === index) return;
    links[last]?.removeAttribute('aria-current');
    const active = links[index];
    active.setAttribute('aria-current', 'location');
    if (panel.open && !compact.matches) {
      const rect = active.getBoundingClientRect();
      const bounds = nav.getBoundingClientRect();
      if (rect.bottom > bounds.bottom) nav.scrollTop += rect.bottom - bounds.bottom;
      if (rect.top < bounds.top) nav.scrollTop -= bounds.top - rect.top;
    }
    last = index;
  }
  highlight();
  window.addEventListener('scroll', highlight, {passive: true});
}

function setupSearch(bar) {
  const field = bar.querySelector('input');
  const items = [...document.querySelectorAll('.notice-item')];
  field.placeholder = copy.search;
  field.setAttribute('aria-label', copy.search);
  bar.hidden = false;
  function filter() {
    const query = field.value.toLowerCase().trim();
    let count = 0;
    for (const item of items) {
      item.hidden = !item.textContent.toLowerCase().includes(query);
      if (!item.hidden) count++;
    }
    bar.querySelector('output').textContent = count + ' / ' + items.length;
    document.querySelector('#empty').hidden = count !== 0;
  }
  field.addEventListener('input', filter);
  filter();
}

if (page === 'licenses') setupSearch(document.querySelector('.search-bar'));
else buildContents(document.querySelector('.contents'));
