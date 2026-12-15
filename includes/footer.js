/* ZenSho-PAST - common footer. Static HTML / file:// compatible. */
(() => {
  'use strict';
  const script = document.currentScript;
  if (!script || !script.src) return;
  const root = new URL('../', script.src);
  const url = (path) => new URL(path, root).href;
  const year = Math.max(2026, new Date().getFullYear());

  function ensureStyles() {
    if (document.getElementById('zns-header-footer-style')) return;
    const link = document.createElement('link');
    link.id = 'zns-header-footer-style';
    link.rel = 'stylesheet';
    link.href = url('css/header-footer.css');
    document.head.appendChild(link);
  }

  const links = [
    [url('about.html'), '本サイトについて'],
    ['https://net-school.co.jp/corporate/info/', '会社概要'],
    ['https://www.net-school.co.jp/edu/', '学校の先生方へ'],
    ['https://www.net-school.co.jp/contact/', 'お問い合わせ'],
    [url('about.html#terms'), '利用条件・著作権'],
    ['https://www.net-school.co.jp/privacy/', 'プライバシーポリシー'],
    [url('about.html#analytics'), 'アクセス解析・Cookie']
  ];

  function insertFooters() {
    document.querySelectorAll('[data-include="footer"]').forEach((target) => {
      ensureStyles();
      const exam = (target.dataset.znsExam || '').trim();
      const isExam = target.dataset.footerVariant === 'exam' || Boolean(exam);
      const template = document.createElement('template');
      template.innerHTML = `
        <footer class="exam-footer site-footer zns-common-footer">
          <div class="footer-content">
            ${isExam ? '<p class="footer-text zns-footer-disclaimer">本解説は、公式問題・公式解答を参照して独自に作成した学習用コンテンツです。全国商業高等学校協会による公式解説・認定教材ではありません。</p>' : ''}
            <div class="zns-footer-info">
              <p class="zns-footer-brand"><a href="${url('index.html')}">ZenSho-PAST</a></p>
              <p class="zns-footer-operator">運営：<a href="https://www.net-school.co.jp/">ネットスクール株式会社</a></p>
              <nav class="zns-footer-nav" aria-label="サイト情報・各種規約">
                <ul>${links.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul>
              </nav>
              <p class="footer-text zns-footer-copyright">Copyright &copy; ${year} Net-School Corp. All Rights Reserved.</p>
            </div>
          </div>
        </footer>`;
      // Preserve the existing NEXT STEP insertion and its data attributes.
      if (exam) {
        const panel = document.createElement('aside');
        panel.className = 'zns-next zns-next--footer';
        panel.dataset.znsExam = exam;
        template.content.querySelector('.footer-content').prepend(panel);
      }
      const rendered = template.content.querySelector('footer');
      if (target.id) rendered.id = target.id;
      const notes = target.querySelector('template[data-footer-notes]');
      if (notes) {
        rendered.querySelector('.zns-footer-disclaimer')?.remove();
        rendered.querySelector('.zns-footer-info').before(notes.content);
      }
      target.replaceWith(template.content);
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertFooters, { once: true });
  } else {
    insertFooters();
  }
})();
