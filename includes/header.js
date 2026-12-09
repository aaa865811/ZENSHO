(() => {

    const root = document.currentScript
        .getAttribute("src")
        .replace(/includes\/header\.js$/, "");

    const headerHTML = ` 
    <header class="header">
    <a class="logo" href="${root}index.html">
      <img alt="ロゴ" class="header__logo--img" src="${root}img/ZenSho-PAST.png" />
    </a>
    <nav class="header__nav" id="header__nav">
      <ul>
        <li>
          <a href="${root}explanation_pastexams/index.html">
            <span class="nav__en">全商検定</span>
            <span class="nav__jp">過去問解説</span>
          </a>
        </li>
        <li>
          <a href="${root}schedule.html">
            <span class="nav__en">SCHEDULE</span>
            <span class="nav__jp">スケジュール</span>
          </a>
        </li>
        
        <!--
        <li>
          <a href="">
            <span class="nav__en">GUIDELINES</span>
            <span class="nav__jp">各検定の指針</span>
          </a>
        </li>

        <li>
          <a href="">
            <span class="nav__en">INFORMATION</span>
            <span class="nav__jp">進路情報</span>
          </a>
        </li>
        <li>
          <a href="${root}column/index.html">
            <span class="nav__en">COLUMN</span>
            <span class="nav__jp">コラム・その他</span>
          </a>
        </li>
        <li>
          <a href="">
            <span class="nav__en">全商主催</span>
            <span class="nav__jp">各競技大会について</span>
          </a>
        </li>
        -->

      </ul>
    </nav>
  </header>
  <header class="header__res">
    <a class="logo" href="${root}index.html">
      <img alt="ロゴ" class="header__logo--img" height="auto" src="${root}img/ZenSho-PAST.png" width="auto" />
    </a>
    <nav class="header__nav">
      <ul class="heder__nav--list">
        <li>
          <a href=".${root}explanation_pastexams/index.html">
            <span class="nav__en">全商検定</span>
            <span class="nav__jp">過去問解説</span>
          </a>
        </li>
        <li>
          <a href="${root}schedule.html">
            <span class="nav__en">SCHEDULE</span>
            <span class="nav__jp">スケジュール</span>
          </a>
        </li>
        
        <!--
        <li>
          <a href="${root}works.html">
            <span class="nav__en">GUIDELINES</span>
            <span class="nav__jp">各検定の指針</span>
          </a>
        </li>
        <li>
          <a href="${root}about.html">
            <span class="nav__en">INFORMATION</span>
            <span class="nav__jp">進路情報</span>
          </a>
        </li>
        <li>
          <a href="${root}column/index.html">
            <span class="nav__en">COLUMN</span>
            <span class="nav__jp">コラム・その他</span>
          </a>
        </li>
        <li>
          <a href="${root}contact.html">
            <span class="nav__en">全商主催</span>
            <span class="nav__jp">各競技大会について</span>
          </a>
        </li>
        -->

      </ul>
    </nav>
    <div class="burger">
      <div class="line1"></div>
      <div class="line2"></div>
      <div class="line3"></div>
    </div>
  </header>
    `;

    const target = document.querySelector(
        '[data-include="header"]'
    );

    if (!target) {
        console.error("ヘッダーの挿入先が見つかりません。");
        return;
    }

    target.insertAdjacentHTML("beforebegin", headerHTML);
    target.remove();

    document.addEventListener("DOMContentLoaded", () => {
        if (typeof window.burger === "function") {
            window.burger();
        }
    });

})();