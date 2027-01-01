/*
 * 運の流れ予報 — 空もよう（宮ごとに1つ・2027-01-01 せいこさん指示で追加）
 *
 * 今日・今月・今年の流れを、空の景色でひと目で伝える。
 * 決まり: 9つの空に良い・悪いの順位をつけない。嵐・雷・警報など、不安をあおる天気は使わない。
 * name=空の名前 ／ short=小さい欄用 ／ line=今日のひとこと ／ icon=js/weather.js の絵の名前
 * キーはゾーン番号（1=坎 … 9=離）。
 */
'use strict';
(function (root, factory) {
  if (typeof module === 'object' && module.exports) { module.exports = factory(); }
  else { root.UR_WEATHER = factory(); }
})(typeof self !== 'undefined' ? self : this, function () {
  return {
    1: { icon: 'rain',    name: '恵みの雨',         short: '恵みの雨', line: '雨音を聞きながら、\nこれからのことをゆっくり考えたい空。' },
    2: { icon: 'cloud',   name: 'やわらかな薄曇り', short: '薄曇り',   line: 'まぶしすぎないから、\n手元のことがよくはかどる空。' },
    3: { icon: 'sunrise', name: '朝焼け',           short: '朝焼け',   line: '空が明るくなってきた。\n思い立ったら、先にひとつ。' },
    4: { icon: 'breeze',  name: '晴れて、そよ風',   short: 'そよ風',   line: '窓を開けたら、いい風。\n誰かの顔が浮かんだら、連絡を。' },
    5: { icon: 'mist',    name: '朝もや、のち晴れ', short: '朝もや',   line: '急いで遠くを見なくていい。\nもやが晴れるまで、自分の気持ちを先に。' },
    6: { icon: 'clear',   name: '高く澄んだ青空',   short: '青空',     line: '見上げたら、空が高い。\nいつもより、ひとつ上を選びたくなる。' },
    7: { icon: 'sunset',  name: '夕映え',           short: '夕映え',   line: '足を止めて眺めたい空。\nうれしいことは、遠慮なく受け取って。' },
    8: { icon: 'rainbow', name: '雨あがりの虹',     short: '雨あがり', line: 'ひと雨あがって、空気が変わった。\nいらなくなったものは、ここで区切り。' },
    9: { icon: 'sun',     name: 'まぶしい快晴',     short: '快晴',     line: '日ざしがよく届く空。\n見せたいものは、しまっておかないで。' }
  };
});
