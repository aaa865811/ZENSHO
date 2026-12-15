/* ZenSho-PAST - common header. Static HTML / file:// compatible. */
(() => {
  'use strict';
  const script = document.currentScript;
  if (!script || !script.src) return;
  const root = new URL('../', script.src);
  const url = (path) => new URL(path, root).href;

  function ensureStyles() {
    if (document.getElementById('zns-header-footer-style')) return;
    const link = document.createElement('link');
    link.id = 'zns-header-footer-style';
    link.rel = 'stylesheet';
    link.href = url('css/header-footer.css');
    document.head.appendChild(link);
  }

  // Future navigation items (courses, career, columns, competitions) can be added here.
  const navItems = [
    ['explanation_pastexams/index.html', '全商検定', '過去問解説'],
    ['schedule.html', 'SCHEDULE', 'スケジュール'],
    ['about.html', 'ABOUT', '本サイトについて']
  ];
  const nav = navItems.map(([path, en, jp]) => `
    <li><a href="${url(path)}"><span class="nav__en">${en}</span><span class="nav__jp">${jp}</span></a></li>`).join('');
  const logo = `<a class="logo" href="${url('index.html')}"><img alt="ZenSho-PAST トップページ" class="header__logo--img" src="${url('img/ZenSho-PAST.png')}" /></a>`;

  function insertHeader() {
    const target = document.querySelector('[data-include="header"]');
    if (!target) return;
    ensureStyles();
    target.insertAdjacentHTML('beforebegin', `
      <header class="header">
        ${logo}
        <nav class="header__nav" id="header__nav" aria-label="メインナビゲーション"><ul>${nav}</ul></nav>
      </header>
      <header class="header__res">
        ${logo}
        <nav class="header__nav" aria-label="モバイルナビゲーション"><ul class="heder__nav--list" id="zns-mobile-nav">${nav}</ul></nav>
        <button type="button" class="burger" aria-label="メニューを開く" aria-controls="zns-mobile-nav" aria-expanded="false">
          <span class="line1" aria-hidden="true"></span><span class="line2" aria-hidden="true"></span><span class="line3" aria-hidden="true"></span>
        </button>
      </header>`);
    target.remove();
    // Preserve main.js's existing burger() and animation behavior.
    const button = document.querySelector('.header__res .burger');
    const list = document.getElementById('zns-mobile-nav');
    if (typeof window.burger === 'function') window.burger();
    // Fallback for legacy pages where main.js is not loaded yet.
    if (button && list && !button.dataset.bound) {
      button.dataset.bound = 'true';
      button.dataset.burgerReady = 'true';
      button.addEventListener('click', () => {
        const open = list.classList.toggle('nav-active');
        button.classList.toggle('toggle', open);
        list.querySelectorAll('li').forEach((li, i) => {
          li.style.animation = open ? `navListFade 0.5s ease forwards ${i / 7 + 0.4}s` : '';
        });
      });
    }
    if (button && list) {
      const sync = () => {
        const open = list.classList.contains('nav-active');
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
      };
      button.addEventListener('click', sync);
      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && list.classList.contains('nav-active')) {
          button.click(); button.focus();
        }
      });
      sync();
    }
  }
  // During defer execution, the document has already been parsed.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertHeader, { once: true });
  } else {
    insertHeader();
  }
})();
