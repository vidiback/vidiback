/* ============================================================
   FIREBASE ANALYTICS (GA4)
   ============================================================ */
const firebaseMeasurementId = document.querySelector('meta[name="firebase-measurement-id"]')?.content?.trim() || '';
const hasValidFirebaseMeasurementId = /^G-[A-Z0-9]+$/i.test(firebaseMeasurementId);
const isAnalyticsDebug = ['localhost', '127.0.0.1'].includes(window.location.hostname);

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }

if (hasValidFirebaseMeasurementId) {
  const analyticsScript = document.createElement('script');
  analyticsScript.async = true;
  analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(firebaseMeasurementId)}`;
  document.head.appendChild(analyticsScript);

  gtag('js', new Date());
  gtag('config', firebaseMeasurementId, {
    send_page_view: true,
    anonymize_ip: true,
    debug_mode: isAnalyticsDebug
  });
}

function trackEvent(name, params = {}) {
  if (!hasValidFirebaseMeasurementId) return;
  const eventParams = isAnalyticsDebug ? { ...params, debug_mode: true } : params;
  gtag('event', name, eventParams);
  if (isAnalyticsDebug) console.debug('[Analytics]', name, eventParams);
}

document.querySelectorAll('[data-analytics="google-play"]').forEach((link) => {
  link.addEventListener('click', () => {
    trackEvent('store_click', {
      store: 'google_play',
      placement: link.dataset.analyticsLocation || 'unknown',
      link_url: link.href
    });
  });
});

const ctaSection = document.getElementById('ctaSection');
if (ctaSection && 'IntersectionObserver' in window) {
  let hasTrackedCtaView = false;
  const ctaObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!hasTrackedCtaView && entry.isIntersecting && entry.intersectionRatio >= 0.4) {
        hasTrackedCtaView = true;
        trackEvent('cta_view', { placement: 'cta' });
        ctaObserver.disconnect();
      }
    });
  }, { threshold: [0.4] });
  ctaObserver.observe(ctaSection);
}

/* ============================================================
   FEATURE VIDEOS AND LOCALIZED COPY
   ============================================================ */
const stageVideos = [
  './assets/videos/auto_caption_feature.mp4',
  './assets/videos/cutout_feature.mp4',
  './assets/videos/motion_tracking_feature.mp4',
  './assets/videos/time_remapping-web.mp4',
  './assets/videos/filter-web.mp4',
  './assets/videos/transition-web.mp4',
  './assets/videos/sticker_feature.mp4'
];

const translations = {
  ko: {
    pageTitle: 'Vidiback - AI 모바일 비디오 에디터',
    pageDesc: '누구나 쉽게 만드는 AI 모바일 비디오 에디터, Vidiback. 자동 자막, 배경 제거, 모션 트래킹, 타임 리매핑, 필터, 화면 전환까지 한 번에 편집하세요.',
    langLabel: '한국어',
    navFeatures: '주요 기능',
    navWorkflow: '편집 방법',
    navTools: '무료 도구',
    headerDownload: '무료 다운로드',
    heroTitle: '누구나 쉽게 하는<br><span>AI 영상 편집</span>',
    heroDesc: '컷 편집부터 AI 자동 자막, 배경 제거까지.<br>스마트폰 하나로 나만의 영상을 완성하세요.',
    heroExplore: '영상 보기',
    group0: '말소리는 자막으로,<br>배경은 원하는 대로',
    group1: '움직임에 맞춰<br>속도와 시선을 조절하세요',
    group2: '장면마다 나만의<br>분위기를 더하세요',
    menu: '메뉴', close: '닫기',
    play: '재생',
    pause: '일시정지',
    expand: '전체 화면',
    seek: '재생 위치',
    wfHeading: '영상 편집이 처음이라면',
    wfSub: '클립 선택부터 완성한 영상 내보내기까지 세 단계로 시작하세요.',
    toolsHeading: '매일 쓰는 편집 도구는 무료로',
    toolsSub: '영상 길이와 화면 비율을 바꾸고, 목소리와 텍스트를 더해 보세요.',
    ctaTitle: '지금 Vidiback으로<br>첫 영상을 만들어 보세요',
    tab0: '자동 자막', tab1: '배경 제거', tab2: '모션 트래킹', tab3: '타임 리매핑', tab4: '필터', tab5: '화면 전환', tab6: '스티커',
    f1Desc: '영상 속 음성을 인식해 자막을 자동으로 생성합니다. 타이핑 시간을 아끼고 편집 속도를 높이세요.',
    f2Desc: '복잡한 마스킹 없이 피사체만 정교하게 분리합니다. 원하는 배경이나 효과 위에 자연스럽게 합성해 보세요.',
    f3Desc: '움직이는 대상을 부드럽게 추적해 텍스트와 스티커를 자연스럽게 고정합니다.',
    f4Desc: '슬로우 모션부터 고속 재생까지 구간별 속도를 자유롭게 조절해 리듬감을 살려보세요.',
    f5Desc: '간단한 터치 한 번으로 영상 전체의 톤과 무드를 세련되게 완성할 수 있습니다.',
    f6Desc: '컷과 컷 사이를 매끄럽게 연결해 끊김 없이 몰입감 있는 영상을 완성합니다.',
    f7Desc: '감각적인 스티커를 원하는 위치와 타이밍에 배치해 영상의 재미와 전달력을 높이세요.',
    step1Title: '클립 가져오기 & 빠른 컷 편집', step1Desc: '사진, 동영상, 오디오를 타임라인에 불러와 원하는 구간만 정밀하게 자르고 이어 붙이세요.',
    step2Title: 'AI 기능과 효과로 디테일 완성', step2Desc: '자동 자막, 배경 제거, 모션 트래킹, 타임 리매핑, 필터를 터치 몇 번으로 자연스럽게 적용합니다.',
    step3Title: '플랫폼 규격에 맞춰 바로 공유', step3Desc: 'YouTube, Shorts, Reels, TikTok 비율에 맞춰 깔끔하게 내보내고 바로 업로드하세요.',
    t1Title: '정밀한 자르기 & 분할', t1Desc: '원하는 프레임을 정확히 선택해 분할하고 병합하여 빠른 컷 편집을 완성합니다.',
    t2Title: '최대 10배속 속도 조절', t2Desc: '부드러운 슬로우 모션부터 최대 10배속 타임랩스까지 자유롭게 속도를 제어합니다.',
    t3Title: '직관적인 오디오 녹음', t3Desc: '타임라인을 보며 나레이션과 보이스오버를 즉시 녹음하고 볼륨을 조절할 수 있습니다.',
    t4Title: '자유로운 화면 비율', t4Desc: '9:16 숏폼부터 16:9 가로 영상, 1:1 피드까지 플랫폼 규격에 맞게 즉시 전환합니다.',
    t5Title: '강력한 PIP 레이어', t5Desc: '메인 영상 위에 여러 영상과 이미지를 겹쳐 리액션·튜토리얼 등 다채로운 화면을 연출합니다.',
    t6Title: '감각적인 텍스트 스타일', t6Desc: '다양한 폰트와 텍스트 애니메이션으로 영상의 핵심 메시지를 선명하게 전달합니다.',
    ctaDesc: 'Google Play에서 무료로 설치하고 모바일에서 가장 간편한 영상 편집을 경험해 보세요.',
    footerTagline: '누구나 쉽고 빠르게 완성하는 모바일 AI 영상 에디터',
    footerPolicy: '정책',
    footerTerms: '서비스 약관',
    footerPrivacy: '개인정보처리방침',
    footerLicenses: '오픈소스 라이선스',
    footerContact: '문의하기',
    companyInfo: '상호명: 모그레빅스 (Mogrevix) · 대표자: 이상준 · 사업자등록번호: 427-33-01973<br>주소: 대구광역시 서구 국채보상로81길 59-9 · 이메일: vidiback.app@gmail.com'
  },
  en: {
    pageTitle: 'Vidiback - AI Mobile Video Editor',
    pageDesc: 'Edit videos effortlessly with Vidiback. AI auto captions, background removal, motion tracking, time remapping, filters, and smooth transitions on Android.',
    langLabel: 'English',
    navFeatures: 'Features',
    navWorkflow: 'How It Works',
    navTools: 'Free Tools',
    headerDownload: 'Free Download',
    heroTitle: 'AI video editing<br><span>made easy</span>',
    heroDesc: 'Trim clips, add captions, and remove backgrounds. <br>Make your next video right on your phone.',
    heroExplore: 'Watch demo',
    group0: 'Add captions.<br>Change the background.',
    group1: 'Control the pace<br>and follow the action',
    group2: 'Give each scene<br>your own look',
    menu: 'Menu', close: 'Close',
    play: 'Play',
    pause: 'Pause',
    expand: 'Full screen',
    seek: 'Playback position',
    wfHeading: 'Your first edit in three steps',
    wfSub: 'Start with a few clips and finish with a video ready to share.',
    toolsHeading: 'Free tools for everyday edits',
    toolsSub: 'Trim your video, adjust the frame, and add a voiceover or text.',
    ctaTitle: 'Make your first video<br>with Vidiback',
    tab0: 'Auto Captions', tab1: 'Cutout', tab2: 'Motion Tracking', tab3: 'Time Remapping', tab4: 'Filters', tab5: 'Transitions', tab6: 'Stickers',
    f1Desc: 'Recognize speech and generate subtitles automatically so you spend less time typing and more time creating.',
    f2Desc: 'Separate subjects cleanly without tedious masking and layer them onto any background.',
    f3Desc: 'Track moving subjects smoothly and lock text or stickers right where they belong.',
    f4Desc: 'Adjust speed curves from smooth slow-mo to fast ramps for rhythmic storytelling.',
    f5Desc: 'Refine the entire look and tone of your video with a single intuitive touch.',
    f6Desc: 'Link clips smoothly to create a cohesive, professional viewing flow.',
    f7Desc: 'Add character and emphasis to your clips with well-timed stickers.',
    step1Title: 'Import & Cut with Precision', step1Desc: 'Bring photos, videos, and audio onto the timeline and trim, split, or merge clips effortlessly.',
    step2Title: 'Polish with AI & Visual Effects', step2Desc: 'Apply auto captions, background removal, motion tracking, time remapping, and filters in seconds.',
    step3Title: 'Export for Any Platform', step3Desc: 'Switch aspect ratios for YouTube, Shorts, Reels, or TikTok and export crisp videos ready to share.',
    t1Title: 'Precise Cutting & Splitting', t1Desc: 'Select exact frames to trim, split, and merge clips for tight rough cuts.',
    t2Title: 'Up to 10x Speed Control', t2Desc: 'Shift seamlessly from dramatic slow motion to ultra-fast 10x timelapses.',
    t3Title: 'Intuitive Audio Recording', t3Desc: 'Record crisp voiceovers and narration directly over your video timeline.',
    t4Title: 'Flexible Aspect Ratios', t4Desc: 'Switch instantly between 9:16 vertical, 16:9 widescreen, and 1:1 square formats.',
    t5Title: 'Multi-Layer PIP Support', t5Desc: 'Overlay secondary videos and images onto your main track for rich layered edits.',
    t6Title: 'Expressive Text Styles', t6Desc: 'Deliver your message clearly with clean fonts and subtle text animations.',
    ctaDesc: 'Download free on Google Play and enjoy clean, fast video editing on Android.',
    footerTagline: 'Simple, fast AI mobile video editing for every creator',
    footerPolicy: 'Legal',
    footerTerms: 'Terms of Service',
    footerPrivacy: 'Privacy Policy',
    footerLicenses: 'Open Source Licenses',
    footerContact: 'Contact',
    companyInfo: 'Company: Mogrevix · Representative: Sangjun Lee · Business Registration No.: 427-33-01973<br>Address: 59-9, Gukchaebosang-ro 81-gil, Seo-gu, Daegu, Republic of Korea · Email: vidiback.app@gmail.com'
  },
  ja: {
    pageTitle: 'Vidiback - AIモバイル動画エディター',
    pageDesc: '誰でも簡単に使えるAIモバイル動画エディター、Vidiback。自動字幕、背景削除、モーショントラッキング、タイムリマップ、フィルター、トランジションまでこれ一つで。',
    langLabel: '日本語',
    navFeatures: '主な機能',
    navWorkflow: '編集の流れ',
    navTools: '無料ツール',
    headerDownload: '無料ダウンロード',
    heroTitle: 'スマホで簡単、<br><span>AI動画編集</span>',
    heroDesc: 'カット編集からAI自動字幕、背景の切り抜きまで。<br>スマホひとつで自分らしい動画を作ろう。',
    heroExplore: '動画を見る',
    group0: '音声を字幕に。<br>背景は自由に。',
    group1: '動きに合わせて<br>スピードを調整',
    group2: 'シーンごとに<br>自分らしさをプラス',
    menu: 'メニュー', close: '閉じる',
    play: '再生',
    pause: '一時停止',
    expand: '全画面',
    seek: '再生位置',
    wfHeading: '動画づくりの3ステップ',
    wfSub: 'クリップの選択から動画の書き出しまで、スマホひとつで完成。',
    toolsHeading: '基本の編集ツールを無料で',
    toolsSub: '長さや画面比率を調整し、声や文字を加えましょう。',
    ctaTitle: 'Vidibackで最初の動画を<br>作ってみよう',
    tab0: '自動字幕', tab1: '背景削除', tab2: 'トラッキング', tab3: 'タイムリマップ', tab4: 'フィルター', tab5: '画面転換', tab6: 'ステッカー',
    f1Desc: '動画の音声を認識して字幕を自動生成。入力の手間を省き、編集スピードを高めます。',
    f2Desc: '複雑な操作なしで被写体だけを精密に分離。好みの背景や演出に自然に重ねられます。',
    f3Desc: '動く対象を正確に追いかけ、テキストやステッカーを自然な位置に固定します。',
    f4Desc: 'スローから高速再生まで速度を自在に操り、映像に心地よいリズムを生み出します。',
    f5Desc: 'ワンタッチで動画全体の色味とムードを洗練された印象に仕上げます。',
    f6Desc: 'カットとカットの間を滑らかにつなぎ、最後まで見やすい動画にまとめます。',
    f7Desc: 'ユーモアや強調を加えるステッカーを好きな位置とタイミングで配置できます。',
    step1Title: 'クリップ読み込み＆高速カット', step1Desc: '写真・動画・音声をタイムラインに並べ、必要な区間だけを精密にトリミング・結合します。',
    step2Title: 'AI機能とエフェクトで仕上げ', step2Desc: '自動字幕、背景削除、モーショントラッキング、タイムリマップ、フィルターを直感的に適用。',
    step3Title: '各SNS規格に合わせて書き出し', step3Desc: 'YouTube、Shorts、Reels、TikTokに最適な比率で書き出し、そのまま共有できます。',
    t1Title: '精密なカット＆分割', t1Desc: '狙ったフレームで正確に分割・結合し、テンポの良いカット編集を素早く行えます。',
    t2Title: '最大10倍速の速度調整', t2Desc: '滑らかなスローモーションから最大10倍速タイムラプスまで自在にコントロール。',
    t3Title: '直感的な音声録音', t3Desc: 'タイムラインを見ながらナレーションやアフレコをその場で録音・調整できます。',
    t4Title: '自由な画面比率', t4Desc: '9:16縦型、16:9横型、1:1正方形など、各プラットフォーム規格に即座に対応。',
    t5Title: '強力なPIPレイヤー', t5Desc: 'メイン動画の上に複数の動画や画像を重ね、多彩な画面構成を演出できます。',
    t6Title: '魅力的なテキストスタイル', t6Desc: '豊富なフォントとアニメーションで、伝えたいメッセージを鮮明に届けます。',
    ctaDesc: 'Google Playから無料でインストールして、軽快なモバイル動画編集を体験してください。',
    footerTagline: '誰でも手軽に高品質な動画を作れるAIモバイルエディター',
    footerPolicy: 'ポリシー',
    footerTerms: '利用規約',
    footerPrivacy: 'プライバシーポリシー',
    footerLicenses: 'オープンソースライセンス',
    footerContact: 'お問い合わせ',
    companyInfo: '屋号: Mogrevix（モグレビックス） · 代表者: 李相俊 (Lee Sangjun) · 事業者登録番号: 427-33-01973<br>住所: 大邱広域市 西区 国彩報償路81ギル 59-9 · Eメール: vidiback.app@gmail.com'
  }
};

let currentLang = 'ko';
const langSwitcher = document.getElementById('languageSwitcher');
const langOptions = Array.from(document.querySelectorAll('.lang-option'));
const legalLinks = Array.from(document.querySelectorAll('[data-legal-link]'));

function normalizeLang(value) {
  const v = String(value || '').toLowerCase();
  if (v.startsWith('ja') || v === 'jp') return 'ja';
  if (v.startsWith('en')) return 'en';
  if (v.startsWith('ko') || v === 'kr') return 'ko';
  return '';
}

function applyLang(lang, persist = false) {
  const next = translations[lang] ? lang : 'en';
  currentLang = next;
  const copy = translations[next];

  document.documentElement.lang = next;
  document.title = copy.pageTitle;
  const descMeta = document.querySelector('meta[name="description"]');
  if (descMeta) descMeta.setAttribute('content', copy.pageDesc);

  langOptions.forEach((opt) => {
    opt.setAttribute('aria-current', String(opt.dataset.lang === next));
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (copy[key]) el.textContent = copy[key];
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (copy[key]) el.innerHTML = copy[key];
  });

  legalLinks.forEach((link) => {
    const type = link.dataset.legalLink;
    if (type === 'terms') link.href = `./terms.html?lang=${next}`;
    if (type === 'privacy') link.href = `./privacy.html?lang=${next}`;
  });

  document.querySelectorAll('[data-label]').forEach(el => {
    el.setAttribute('aria-label', copy[el.dataset.label]);
  });

  if (persist) {
    try { localStorage.setItem('vidiback-lang', next); } catch (_) {}
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', next);
      window.history.replaceState({}, '', url.href);
    } catch (_) {}
  }
}

langOptions.forEach((opt) => {
  opt.addEventListener('click', (e) => {
    e.preventDefault();
    const lang = opt.dataset.lang;
    applyLang(lang, true);
    trackEvent('language_change', { language: lang });
    langSwitcher?.removeAttribute('open');
  });
});

document.addEventListener('click', (e) => {
  if (langSwitcher && !langSwitcher.contains(e.target)) {
    langSwitcher.removeAttribute('open');
  }
});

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

applyLang(detectInitialLang(), false);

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

const reel = document.querySelector('#reel');
const editor = document.querySelector('.editor');
const viewer = document.querySelector('#viewer');
const seek = document.querySelector('#seek');
const clock = document.querySelector('#clock');
const timeline = document.querySelector('.timeline');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const samples = [...document.querySelectorAll('.sample video')];
const autoPlay = new Set();

function label(element, key) {
  element.dataset.label = key;
  element.setAttribute('aria-label', translations[currentLang][key]);
}
function play(video) {
  video.play().catch(error => {
    if (error.name === 'NotSupportedError') video.controls = true;
  });
}

function connectPlayer(video, container) {
  const button = container.querySelector('.toggle');
  video.controls = false;
  button.hidden = false;
  function toggle() {
    if (video.controls) return;
    if (video.paused) {
      if (video !== reel) autoPlay.add(video);
      play(video);
    } else {
      autoPlay.delete(video);
      video.pause();
    }
  }
  function sync() {
    button.classList.toggle('playing', !video.paused);
    label(button, video.paused ? 'play' : 'pause');
  }
  button.addEventListener('click', toggle);
  video.addEventListener('click', toggle);
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
}

connectPlayer(reel, editor);
timeline.hidden = false;

// The poster and initial playhead correspond to the reel at 00:02.
const clips = [...document.querySelectorAll('.frames i')];
let activeClip = -1;
function updateTime(seconds) {
  const index = seconds < 5 ? 0 : seconds < 8 ? 1 : seconds < 11.5 ? 2 : 3;
  if (index !== activeClip) {
    clips[activeClip]?.classList.remove('selected');
    clips[index].classList.add('selected');
    activeClip = index;
  }
  seek.value = seconds;
  clock.textContent = '00:' + String(Math.floor(seconds)).padStart(2, '0');
  timeline.style.setProperty('--position', (seconds / Number(seek.max)) * 100 + '%');
}
function drawPlayhead() {
  updateTime(reel.currentTime);
  if (!reel.paused) frame = requestAnimationFrame(drawPlayhead);
}
let frame;
reel.addEventListener('playing', () => {
  cancelAnimationFrame(frame);
  drawPlayhead();
});
reel.addEventListener('timeupdate', () => updateTime(reel.currentTime));
seek.addEventListener('input', () => {
  const time = seek.valueAsNumber;
  if (reel.readyState === 0) reel.preload = 'auto';
  reel.currentTime = time;
  updateTime(time);
});
reel.currentTime = seek.valueAsNumber;

// Decorative waveform for the timeline illustration.
const canvas = document.querySelector('.wave canvas');
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#c4fa60';
for (let x = 0; x < canvas.width; x += 5) {
  const envelope = Math.abs(Math.sin(x / 47) * Math.cos(x / 79));
  const height = 3 + (12 + envelope * 28) * Math.abs(Math.sin(x * 1.77));
  ctx.fillRect(x, (canvas.height - height) / 2, 2.8, height);
}

function openPreview(fromStart) {
  if (fromStart) reel.currentTime = 0;
  viewer.append(reel);
  viewer.showModal();
  reel.controls = true;
  play(reel);
}
document.querySelector('.preview').addEventListener('click', () => openPreview(true));
document.querySelector('.expand-button').addEventListener('click', () => openPreview(false));
viewer.querySelector('button').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('close', () => {
  reel.pause();
  reel.controls = false;
  editor.prepend(reel);
});

function selectFeature(button) {
  const section = button.closest('.demo');
  const video = section.querySelector('video');
  const index = button.dataset.feature;
  section.querySelectorAll('[data-feature]').forEach(other => {
    other.setAttribute('aria-expanded', String(other === button));
    document.getElementById(other.getAttribute('aria-controls')).hidden = other !== button;
  });
  if (video.getAttribute('src') !== stageVideos[index]) {
    video.src = stageVideos[index];
    label(video, 'tab' + index);
  }
  autoPlay.add(video);
  video.currentTime = 0;
  play(video);
}
document.querySelectorAll('[data-feature]').forEach(button => {
  button.addEventListener('click', () => selectFeature(button));
});
document.querySelectorAll('[data-select]').forEach(link => {
  link.addEventListener('click', () => {
    const button = document.querySelector('[data-feature="' + link.dataset.select + '"]');
    selectFeature(button);
  });
});
samples.forEach(video => {
  connectPlayer(video, video.parentElement);
  if (!reduceMotion.matches) autoPlay.add(video);
  else video.preload = 'metadata';
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ target, intersectionRatio }) => {
      if (target === reel && viewer.open) return;
      if (intersectionRatio < 0.2) target.pause();
      else if (autoPlay.has(target)) play(target);
    });
  }, {threshold: [0, 0.2]});
  [reel, ...samples].forEach(video => observer.observe(video));
} else {
  autoPlay.forEach(play);
}
