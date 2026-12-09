/**
 * ZenSho PAST: reusable NEXT STEP component (v1.0)
 * Static site / vanilla JavaScript. No external JS framework required.
 * Edit PROFILES / TOPIC_NOTES to update all exam pages at once.
 *
 * HTML:
 * <aside class="zns-next" data-zns-exam="bookkeeping" data-zns-topic="consolidation"></aside>
 * Optional: data-zns-guide-url="../../next-step/index.html"
 * Optional: data-zns-size="compact" (after a question)
 */
(() => {
  'use strict';

  const URLS = Object.freeze({
    nissho: 'https://www.net-school.co.jp/web_school_course/nissyou/',
    zenkei: 'https://www.net-school.co.jp/web_school_course/zenkei/',
    kensetsu: 'https://www.net-school.co.jp/web_school_course/kensetsu/',
    zeirishi: 'https://www.net-school.co.jp/web_school_course/zeirishi/'
  });

  const PROFILES = Object.freeze({
    bookkeeping: {
      category: '全商簿記を学んだあなたへ',
      title: '簿記の知識を、次の資格につなげよう。',
      intro: '仕訳や決算の考え方は、日商簿記や全経簿記の学習にも活かせます。まずは学習済みの範囲と、追加で学ぶ内容を整理してみましょう。',
      steps: ['全商簿記', '日商簿記', '日商1級・全経上級など'],
      tip: '次の試験の出題範囲や形式は異なるため、学習内容の差を確認することが大切です。',
      course: { label: '日商簿記の講座・無料体験を見る', url: URLS.nissho },
      extra: { label: '全経簿記の学習を見る', url: URLS.zenkei }
    },
    'information-business': {
      category: '情報処理・ビジネス情報を学んだあなたへ',
      title: 'データを扱う力に、会計を読む力を。',
      intro: '表計算やデータベースで身につけた情報処理の知識は、企業の数字を分析する学習にも応用できます。会計の基礎を加えることも一つの選択肢です。',
      steps: ['情報処理', '会計の基礎', '経営・財務データの分析'],
      tip: '情報処理と簿記は別の分野ですが、数字を整理して経営に役立てる場面では両方の知識が役立ちます。',
      course: { label: '会計の基礎を学べる講座を見る', url: URLS.nissho }
    },
    'information-programming': {
      category: '情報処理・プログラミングを学んだあなたへ',
      title: 'プログラミングを、仕事の改善に活かす。',
      intro: 'アルゴリズムや処理手順を考える力は、日々の事務作業を効率化する場面にもつながります。会計の知識を加えると、経理業務への応用も考えられます。',
      steps: ['プログラミング', '会計の基礎', '業務改善・経理DX'],
      tip: 'プログラミングの次に必ず簿記が必要ということではありません。興味のある仕事から逆算して考えましょう。',
      course: { label: '簿記を基礎から学ぶ選択肢を見る', url: URLS.nissho }
    },
    calculating: {
      category: 'ビジネス計算を学んだあなたへ',
      title: '計算の技術から、企業の数字を読む力へ。',
      intro: '利息や利益率などの計算に慣れたら、取引の記録や損益を読み取る簿記へと視野を広げることもできます。',
      steps: ['ビジネス計算', '簿記の基本', '経理・財務の学習'],
      tip: '計算式を覚える力だけでなく、「その金額が何を表すか」を理解することが次の一歩です。',
      course: { label: '日商簿記の講座を見る', url: URLS.nissho }
    },
    'business-economics': {
      category: '商業経済を学んだあなたへ',
      title: 'ビジネスの仕組みを、数字でも理解しよう。',
      intro: 'マーケティングや企業活動の知識に、原価・利益・決算の理解を組み合わせると、事業の成果をより立体的に考えられます。',
      steps: ['商業経済', '原価と利益の理解', '会計・経営分析'],
      tip: '販売活動の知識と、利益を数値で理解する力の両方を身につけることが狙いです。',
      course: { label: '簿記の学習内容を確認する', url: URLS.nissho }
    },
    english: {
      category: '英語を学んだあなたへ',
      title: '英語を、進路やビジネスの強みに。',
      intro: '英語で情報を理解する力は、進学やさまざまな仕事で役立ちます。興味のある専門分野と組み合わせて次の学びを考えましょう。',
      steps: ['英語', '関心のある専門分野', '進学・仕事で活用'],
      tip: '英語と会計など、別の専門知識を組み合わせる学び方もあります。',
      course: null
    },
    'business-documents': {
      category: 'ビジネス文書を学んだあなたへ',
      title: '伝える力を、仕事で使える力へ。',
      intro: '正確で分かりやすい文書を作る力は、多くの仕事で役立ちます。経理・事務に興味があれば会計の基礎を加えるのも選択肢です。',
      steps: ['ビジネス文書', '仕事の基礎知識', '経理・事務へ応用'],
      tip: '進路に合わせて、文書作成以外のスキルも少しずつ広げましょう。',
      course: { label: '簿記の基礎学習を見る', url: URLS.nissho }
    },
    generic: {
      category: '全商検定を学んだあなたへ',
      title: '検定で身につけた力を、次の学びへ。',
      intro: '今までに学んだ知識を振り返り、将来の進路や興味と結びつく新しい学習テーマを考えてみませんか。',
      steps: ['全商検定', '興味を広げる', '進路に活かす'],
      tip: '「次の資格を必ず取る」よりも、自分の目的をはっきりさせることが大切です。',
      course: null
    }
  });

  const TOPIC_NOTES = Object.freeze({
    consolidation: '連結会計の考え方は、より上位の簿記学習にもつながります。取引の意味を理解してから、試験ごとの出題形式を確認しましょう。',
    'financial-statements': '財務諸表の読み方をさらに深めると、企業間比較や経営分析にも活かせます。',
    journal: '仕訳の知識は、簿記を学び続けるための基本になります。判断理由も説明できるようにしましょう。',
    'cvp': '利益計画や損益分岐点の考え方は、管理会計・原価計算の学習とつながります。',
    sql: 'SQLでデータを抽出・集計する力に、売上や利益の意味を理解する力を組み合わせると、業務での活用の幅が広がります。',
    spreadsheet: '表計算関数で集計した結果を読み解くには、経営や会計の基礎知識も役立ちます。',
    sorting: '整列アルゴリズムを理解したら、扱うデータの意味や業務上の目的を考えてみましょう。',
    flowchart: '流れ図の読み取りは、実際の事務処理を手順化・自動化する際にも役立ちます。',
    interest: '利息計算の知識は、資金の時間的価値や財務の学習につながります。',
    profit: '利益率の計算に慣れたら、売上・原価・利益の関係を簿記の視点でも学んでみましょう。'
  });

  const ALIASES = Object.freeze({
    'information-programming-1': 'information-programming',
    programming: 'information-programming',
    'information-business-1': 'information-business',
    business: 'information-business',
    'business-calculation': 'calculating',
    'bookkeeping-accounting': 'bookkeeping',
    economics: 'business-economics',
    'business-document': 'business-documents'
  });

  const create = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined && text !== null) element.textContent = text;
    return element;
  };

  function makeLink(label, href, className, external) {
    const a = create('a', className, label);
    a.href = href;
    if (external) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', label + '（外部サイト・新しいタブ）');
    }
    return a;
  }

  // Avoid surprising javascript: links if URL values are edited in an HTML file.
  function safeGuideUrl(raw) {
    const value = (raw || '').trim();
    if (!value || value.startsWith('#') || value.startsWith('//')) return '';
    if (/^(\.\.\/|\.\/|\/)(?!\/)/.test(value)) return value;
    if (/^https:\/\//i.test(value)) return value;
    return '';
  }

  function appendHash(url, hash) {
    return url.split('#')[0] + '#' + hash;
  }

  function render(panel) {
    const raw = (panel.dataset.znsExam || 'generic').toLowerCase().trim();
    const profile = PROFILES[ALIASES[raw] || raw] || PROFILES.generic;
    const topic = TOPIC_NOTES[panel.dataset.znsTopic] || '';
    const guideUrl = safeGuideUrl(panel.dataset.znsGuideUrl);
    const compact = panel.dataset.znsSize === 'compact';
    panel.classList.toggle('zns-next--compact', compact);
    panel.setAttribute('aria-label', 'この検定の次の学習について');

    const shell = create('div', 'zns-next__inner');
    const top = create('div', 'zns-next__top');
    const kicker = create('p', 'zns-next__kicker', 'NEXT STEP  |  全商のその先へ');
    const category = create('p', 'zns-next__category', profile.category);
    const title = create('h3', 'zns-next__title', profile.title);
    const intro = create('p', 'zns-next__intro', topic || profile.intro);
    top.append(kicker, category, title, intro);
    shell.appendChild(top);

    if (!compact) {
      const routeBox = create('div', 'zns-next__route-box');
      routeBox.appendChild(create('p', 'zns-next__route-label', 'こんな学び方もあります'));
      const route = create('ol', 'zns-next__route');
      profile.steps.forEach((step) => route.appendChild(create('li', 'zns-next__step', step)));
      routeBox.appendChild(route);
      routeBox.appendChild(create('p', 'zns-next__tip', profile.tip));
      shell.appendChild(routeBox);
    }

    const actions = create('div', 'zns-next__actions');
    const hasCourse = Boolean(profile.course);
    if (guideUrl) {
      actions.appendChild(makeLink('60秒で次の学習を探す  →', appendHash(guideUrl, 'quiz'), 'zns-next__button', /^https:\/\//.test(guideUrl)));
      if (!compact) {
        actions.appendChild(makeLink('ロードマップを見る', appendHash(guideUrl, 'roadmap'), 'zns-next__secondary-link', /^https:\/\//.test(guideUrl)));
      }
    }
    if (hasCourse) {
      actions.appendChild(makeLink(profile.course.label + '  ↗', profile.course.url, guideUrl ? 'zns-next__secondary-link' : 'zns-next__button', true));
      if (!guideUrl && profile.extra && !compact) {
        actions.appendChild(makeLink(profile.extra.label + '  ↗', profile.extra.url, 'zns-next__secondary-link', true));
      }
    }
    if (actions.childElementCount) shell.appendChild(actions);
    if (hasCourse) {
      shell.appendChild(create('p', 'zns-next__disclosure', 'ネットスクールの学習サービスを紹介しています。自分の学習段階や目的に合う内容かをご確認ください。'));
    }
    panel.replaceChildren(shell);
  }

  const initialize = () => {
    document.querySelectorAll('.zns-next[data-zns-exam]').forEach((panel) => {
      if (panel.dataset.znsReady === 'true') return;
      render(panel);
      panel.dataset.znsReady = 'true';
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
  } else {
    initialize();
  }
})();
