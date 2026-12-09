# ZenSho PAST「NEXT STEP」埋め込みコンポーネント v1.0

全商検定の解説を読んだ後、「次の学習」「学べる資格」「ネットスクールの関連講座」を案内する部品です。**ヘッダー・サイドバー・動画・目次・既存の問題解説は変更しません。**

## 1. 配置するファイル

| 同梱ファイル | サイトでの配置先 | 備考 |
|---|---|---|
| `css/next-step.css` | `/css/next-step.css` | `site.css` の書換不要 |
| `js/next-step.js` | `/js/next-step.js` | `main.js` の書換不要 |
| `preview.html` | ローカルで確認用 | 公開不要 |

## 2. 各HTMLへの追加（3か所だけ）

**A: `<head>` 内**（既存CSSの後）

```html
<link rel="stylesheet" href="../../css/next-step.css">
```

**B: 設問別解説が終わる位置**（`.exam-main` の `</main>` の直前）

```html
<aside class="zns-next" data-zns-exam="bookkeeping"></aside>
```

**C: `</body>` の手前**（既存JSの後）

```html
<script src="../../js/next-step.js" defer></script>
```

*相対パスは `/explanation_pastexams/<検定カテゴリ>/ページ名.html` の階層を前提としています。*

## 3. 検定ごとの `data-zns-exam` 一覧

| 検定・部門 | 指定値 |
|---|---|
| 簿記 | `bookkeeping` |
| 情報処理・ビジネス情報 | `information-business` |
| 情報処理・プログラミング | `information-programming` |
| ビジネス計算 | `calculating` |
| 商業経済 | `business-economics` |
| 英語 | `english` |
| ビジネス文書 | `business-documents` |
| それ以外 | `generic` |

新しい検定のプロフィールは `js/next-step.js` 内の `PROFILES` に追加できます。文言を調整すれば、全ページに共通で反映されます。

## 4. 個別の大問に小さく設置する場合

`data-zns-size="compact"` を付け、`data-zns-topic` を追加します。

```html
<aside class="zns-next"
       data-zns-exam="information-business"
       data-zns-topic="sql"
       data-zns-size="compact"></aside>
```

`data-zns-topic` に設定できる値：
`consolidation` / `financial-statements` / `journal` / `cvp` / `sql` / `spreadsheet` / `sorting` / `flowchart` / `interest` / `profit`。

## 5. 「全商のその先へ」サイトが公開されたら

以下のようにリンク先を追加すると、「60秒診断」「ロードマップ」へつなぐボタンが表示されます。

```html
<aside class="zns-next"
       data-zns-exam="bookkeeping"
       data-zns-guide-url="../../next-step/index.html"></aside>
```

**注意：`next-step/index.html` を本当に公開するまでは、この属性を追加しないでください。リンクが404になります。**

## 6. 注意事項

- 公式の実施回・級・受験資格・範囲の同一性を断定しない表現にしています。
- ネットスクールの講座リンクは、個別の期別コースではなく公式コース一覧へリンクしています。改定時のリンク切れを抑えるためです。
- `english` と `generic` は直接の関連講座を無理に表示しません。中央の案内ページ公開後は `data-zns-guide-url` を追加できます。
- `NEXT STEP` は学習支援の補助ブロックです。既存解説本文より先に見せることは想定していません。
- この実装は静的HTML/CSS/JSだけで動きます。外部ライブラリ・Cookie・ログインは不要です。
- `next-step.css` のセレクタは `.zns-next` で閉じているため既存の `site.css` / `header.css` と衝突しにくくしています。

## 7. デモ

`preview.html` をブラウザで開くと、主要パターンのデザインを比較できます。プレビューには商品を実際に購入する機能はありませんが、リンクは公式コース一覧へつながります。
