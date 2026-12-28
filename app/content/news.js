/*
 * 運命リズム — お知らせ（毎朝ホームに出る枠）
 *
 * 書き換え方:
 *   - 上から順に、期間内のものを最大2件まで表示する
 *   - start / end は 'YYYY-MM-DD'（その日を含む）。end を過ぎると自動で消える
 *   - id は1件ごとに変える（×で閉じた記録・クリック計測に使う）
 *   - title/sub は「。」で行を分け、「、」の位置で折れる（言葉の途中では折れない）
 *   - img（任意）: 上に大きく出す画像。cta: ボタンの文言
 *   - 変更したら index.html の news.js の ?v= を上げて公開する
 */
'use strict';
var UR_NEWS = [
  {
    id: 'fortunecompass',
    start: '2026-12-15',
    end: '2027-12-31',
    label: 'NEW · FORTUNE COMPASS',
    img: 'assets/compass/fortune_compass_news.jpg?v=20261228c',
    title: '結婚も、収入も、理想の暮らしも。すべて叶える。',
    sub: '生年月日から、あなたの強みと幸せの最短切符を読み解く、世界にひとつの一冊。いま迷っていることの選び方と、これからの12か月のロードマップまで。',
    cta: '私のFortune Compassを見る',
    url: 'https://unmei.seikomeguro.com/compass/?ref=app'
  }
];
