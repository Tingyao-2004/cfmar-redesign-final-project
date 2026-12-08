// =========================================================
// 海洋事務研究中心｜首頁互動
// =========================================================

// 1. 捲動時：導覽列變實色＋縮小、顯示「回到頂端」按鈕
const header = document.querySelector('.site-header');
const backToTop = document.querySelector('.back-to-top');

function onScroll() {
  const y = window.scrollY;
  header.classList.toggle('scrolled', y > 60);
  backToTop.classList.toggle('show', y > 500);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 2. 捲動到畫面裡才播放 Animate.css 動畫
//    用法：在 HTML 元素加上 data-animate="fadeInUp"（動畫名稱），
//    data-delay="1" 代表延遲 0.15 秒、"2" 代表 0.3 秒……做出一個接一個的效果
const revealItems = document.querySelectorAll('[data-animate]');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const name = el.dataset.animate;
    const delay = Number(el.dataset.delay || 0);
    el.style.animationDelay = `${delay * 0.15}s`;
    el.classList.add('animate__animated', `animate__${name}`);
    observer.unobserve(el); // 只播一次
  });
}, { threshold: 0.15 });

revealItems.forEach((el) => observer.observe(el));

// 3. 滑鼠移到按鈕上：播放 Animate.css 的 pulse（跳動）動畫
document.querySelectorAll('.js-hover-anim').forEach((btn) => {
  btn.addEventListener('mouseenter', () => {
    btn.classList.add('animate__animated', 'animate__pulse');
  });
  btn.addEventListener('animationend', () => {
    btn.classList.remove('animate__animated', 'animate__pulse');
  });
});

// 4. 「回到頂端」按鈕：滑鼠移上去時彈跳一下
backToTop.addEventListener('mouseenter', () => {
  backToTop.classList.add('animate__animated', 'animate__bounce');
});
backToTop.addEventListener('animationend', () => {
  backToTop.classList.remove('animate__animated', 'animate__bounce');
});

// 5. 手風琴展開時，內容用 Animate.css 淡入
document.querySelectorAll('.about-accordion details').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    const body = item.querySelector('.accordion-body');
    body.classList.remove('animate__animated', 'animate__fadeIn');
    void body.offsetWidth; // 重新觸發動畫
    body.classList.add('animate__animated', 'animate__fadeIn');
  });
});

// 6. 中英切換
//    中文內容直接寫在 HTML 裡，英文內容寫在下面的 en 字典。
//    按下右上角按鈕時，把有 data-i18n 的元素換成對應的英文（或換回中文）。
const en = {
  pageTitle: 'Center for Marine Affairs Studies | Homepage Redesign',
  brandName: 'Marine Affairs Center',
  brandSub: 'National Kaohsiung University of Science and Technology',
  drawerTitle: 'Menu',

  navNews: 'News',
  navAbout: 'About',
  navEvents: 'Events',
  navDownload: 'Downloads',
  navContact: 'Contact',
  menuNotice: 'Announcements',
  menuEvents: 'Event News',
  menuMedia: 'Media Coverage',
  menuIntro: 'Introduction',
  menuMembers: 'Members',
  menuFocus: 'Our Focus',
  menuConf: 'Conferences',
  menuWorkshop: 'Workshops',
  menuOutreach: 'Outreach',
  menuVideos: 'Videos',

  heroTitle: 'Guarding Our Blue Territory<br><span>Cultivating Ocean Literacy</span>',
  heroLead: 'From coral reef conservation and marine safety to ocean education, we connect schools, communities and international partners to build a sustainable ocean together.',
  heroBtn1: 'About Us',
  heroBtn2: 'View Gallery',

  newsTitle: 'Latest News',
  tagEvent: 'Event',
  tagTeach: 'Teaching',
  tagIntl: 'International',
  tagTrain: 'Training',
  news1: '2026 Ocean Accessibility Program: “Friendship & Togetherness”',
  news2: 'Blue Ocean Co-Learning 2026: Ocean Science Sequence (OSS) Lessons in Indigenous Schools',
  news3: 'Asia CoralWatch Coral Reef Ambassador Training Workshop',
  news4: 'Partnering with Vietnam Maritime University on Ocean Sustainability and Talent Development',
  news5: 'OSS Outreach with Education Centers and Indigenous Schools: Seed Instructor Training Camp',
  newsMore: 'All News →',
  noticeTitle: 'We’ve Moved!',
  noticeText: 'The Center for Marine Affairs Studies has moved to a new location. We look forward to your visit.',
  address: '3F, Building A, Industrial Innovation Park,<br>No. 2-1, Zhuoyue Rd., Nanzi Dist., Kaohsiung',
  noticeBtn: 'Read More',

  focusTitle: 'Our Focus',
  reefTitle: 'Coral Reef Conservation',
  reefText: 'Promoting CoralWatch coral health monitoring and training conservation ambassadors to protect the rainforests of the sea.',
  safetyTitle: 'Marine Safety Education',
  safetyText: 'From reading sea conditions to self-rescue skills, helping everyone enjoy the ocean safely.',
  literacyTitle: 'Ocean Literacy Education',
  literacyText: 'Developing the Ocean Science Sequence (OSS) curriculum for schools and communities to nurture future ocean citizens.',
  learnMore: 'Learn More →',

  galleryTitle: 'Gallery',
  capOutreach: 'Outreach',
  capWorkshop: 'Workshop',
  capExchange: 'Exchange',
  capTraining: 'Training',
  slide1: 'Blue Ocean Co-Learning 2026: OSS Lessons in Indigenous Schools',
  slide2: '2026 Asia CoralWatch Ambassador Workshop – Community Coral Conservation Showcase',
  slide3: 'Partnering with Vietnam Maritime University on Sustainability, Academic Exchange and Talent Development',
  slide4: 'Asia CoralWatch Ambassador Base Curriculum Development International Workshop',
  slide5: '2026 Asia CoralWatch Ambassador Workshop – Design Thinking',
  slide6: 'OSS Outreach: Seed Instructor Training Camp',
  slide7: 'Seed Coach Teaching Practice',
  prev: 'Previous',
  next: 'Next',

  videosTitle: 'Videos',
  video1Tag: 'Fishing Villages · Rediscovering Value',
  video1Title: 'The Spirit of Craftsmanship',
  video1Text: 'Follow the camera across the harbors to discover the real pulse of fishing villages and the spirit of their artisans.',
  video2Tag: 'Industry · Innovation',
  video2Title: 'Technology Leads the Way',
  video2Text: 'Guided by technology, we are opening a new future for the blue economy.',

  aboutTitle: 'Connecting the Ocean,<br>Connecting People',
  aboutLead: 'The Center for Marine Affairs Studies at National Kaohsiung University of Science and Technology focuses on marine conservation, marine safety and ocean education, combining academic research with local action to help more people understand and care for the ocean.',
  acc1Title: 'About the Center',
  acc1Text: 'The Center conducts research and outreach on marine affairs. Drawing on the university’s research strengths, it works with government, schools and communities to advance marine conservation and ocean education.',
  acc2Title: 'Outreach: Ocean Science Sequence (OSS)',
  acc2Text: 'Through the Blue Ocean Co-Learning program, we bring the OSS curriculum to indigenous schools and education centers, and train seed instructors to take ocean education further.',
  acc3Title: 'International Exchange',
  acc3Text: 'We host the Asia CoralWatch Coral Reef Ambassador workshops and work with overseas partners such as Vietnam Maritime University to promote ocean sustainability and talent development.',
  acc4Title: 'Getting Here',
  acc4Text: 'Address: 3F, Building A, Industrial Innovation Park, No. 2-1, Zhuoyue Rd., Nanzi Dist., Kaohsiung (NKUST Nanzi Campus).',

  footerName: 'Center for Marine Affairs Studies',
  footerSlogan: 'Guarding our blue territory, cultivating ocean literacy.',
  footerLinks: 'Quick Links',
  phone: 'Tel: +886-7-6011000 ext. 31674',
  footerAddress: 'Address: 3F, Building A, Industrial Innovation Park,<br>No. 2-1, Zhuoyue Rd., Nanzi Dist., Kaohsiung',
  copyright: 'This page is a homepage redesign made as a course final project, not the official website | Content and photos © Center for Marine Affairs Studies, National Kaohsiung University of Science and Technology',
};

const i18nItems = document.querySelectorAll('[data-i18n]');
const langBtn = document.getElementById('langToggle');
const zhTitle = document.title;

// 先把 HTML 裡原本的中文存起來，切回中文時使用
i18nItems.forEach((el) => { el.dataset.zh = el.innerHTML; });

function setLanguage(lang) {
  const isEn = lang === 'en';
  i18nItems.forEach((el) => {
    const key = el.dataset.i18n;
    el.innerHTML = isEn && en[key] ? en[key] : el.dataset.zh;
  });
  document.documentElement.lang = isEn ? 'en' : 'zh-Hant';
  document.title = isEn ? en.pageTitle : zhTitle;
  langBtn.textContent = isEn ? '中文' : 'English';
  langBtn.setAttribute('aria-label', isEn ? '切換成中文' : 'Switch to English');
  localStorage.setItem('lang', lang); // 記住選擇，重新整理後維持同一種語言
}

langBtn.addEventListener('click', () => {
  const next = document.documentElement.lang === 'en' ? 'zh' : 'en';
  setLanguage(next);

  // 切換時用 Animate.css 讓整頁內容淡入
  const main = document.querySelector('main');
  main.classList.remove('animate__animated', 'animate__fadeIn');
  void main.offsetWidth;
  main.classList.add('animate__animated', 'animate__fadeIn');
});

if (localStorage.getItem('lang') === 'en') setLanguage('en');

// 7. 手機版：點了選單裡的連結後，自動關閉側邊抽屜
document.querySelectorAll('#navbarDrawer a[href^="#"]').forEach((link) => {
  link.addEventListener('click', () => {
    const closeBtn = document.querySelector('#navbarDrawer .btn-close');
    const drawer = document.getElementById('navbarDrawer');
    if (drawer.open && window.innerWidth < 1024) closeBtn.click();
  });
});
