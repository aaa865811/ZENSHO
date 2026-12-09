/* ZenSho PAST - common footer (classic JavaScript, file:// compatible). */
(() => {
  'use strict';

  function insertFooters() {
    document.querySelectorAll('[data-include="footer"]').forEach((target) => {
      const exam = (target.dataset.znsExam || '').trim();
      const isExam = target.dataset.footerVariant === 'exam' || Boolean(exam);

      const template = document.createElement('template');
      template.innerHTML = `
        <footer class="exam-footer site-footer">
          <div class="footer-content">
            ${isExam ? `<p class="footer-text">本解説は、公式問題・公式解答を参照して独自に作成した学習用コンテンツです。全国商業高等学校協会による公式解説・認定教材ではありません。</p>` : ''}
            <p class="footer-text">&copy; 2026 全商関係hp. All Rights Reserved.</p>
          </div>
        </footer>
      `;

      if (exam) {
        const panel = document.createElement('aside');
        panel.className = 'zns-next zns-next--footer';
        panel.dataset.znsExam = exam;
        template.content.querySelector('.footer-content').prepend(panel);
      }

      target.replaceWith(template.content);
    });
  }

  // With defer, the HTML has already been parsed. Insert before next-step.js runs.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', insertFooters, { once: true });
  } else {
    insertFooters();
  }
})();
