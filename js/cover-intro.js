/*
 * Cover page controller: ink-wash background is drawn by cover-ink.js;
 * this file handles the famous-quote typewriter and the enter button.
 * Only runs on the blog homepage.
 */
(function () {
  'use strict';

  var p = location.pathname;
  var box = document.getElementById('stellar-cover');
  if (!box) return;
  if (p !== '/' && p !== '/index.html') { box.remove(); return; }
  if (sessionStorage.getItem('scEntered') === '1' && location.search.indexOf('cover=1') < 0) { box.remove(); return; }

  box.classList.add('sc-show');
  document.documentElement.classList.add('sc-lock');
  document.body.classList.add('sc-lock');


  // 名人名言（逐条打字，显示完停顿后换下一条）
  var quotes = [
    { text: '路漫漫其修远兮，吾将上下而求索。', by: '—— 屈原《离骚》' },
    { text: '千里之行，始于足下。', by: '—— 老子《道德经》' },
    { text: '知之为知之，不知为不知，是知也。', by: '—— 《论语》' },
    { text: '生活不止眼前的苟且，还有诗和远方。', by: '—— 高晓松' },
    { text: '我们都在阴沟里，但仍有人仰望星空。', by: '—— 奥斯卡·王尔德' },
    { text: '凡是过往，皆为序章。', by: '—— 莎士比亚《暴风雨》' },
    { text: '一个人的价值，应当看他贡献什么，而不应当看他取得什么。', by: '—— 爱因斯坦' }
  ];
  var el = document.getElementById('sc-type');
  var byEl = document.getElementById('sc-quote-by');
  var qi = 0, ci = 0, pause = 0;

  function typeQuote() {
    if (!document.getElementById('stellar-cover')) return;
    var q = quotes[qi];
    var full = q.text;
    if (pause > 0) {
      pause--;
      setTimeout(typeQuote, 90);
      return;
    }
    if (ci <= full.length) {
      el.textContent = full.slice(0, ci) + '▋';
      ci++;
      setTimeout(typeQuote, 62);
    } else {
      el.textContent = full;
      byEl.textContent = q.by;
      byEl.classList.add('show');
      qi = (qi + 1) % quotes.length;
      ci = 0;
      pause = 34;
      setTimeout(function () {
        byEl.classList.remove('show');
        setTimeout(function () { byEl.textContent = ''; typeQuote(); }, 600);
      }, 1800);
    }
  }
  setTimeout(typeQuote, 650);

  document.getElementById('sc-enter').addEventListener('click', function () {
    sessionStorage.setItem('scEntered', '1');
    box.classList.add('sc-out');
    document.documentElement.classList.remove('sc-lock');
    document.body.classList.remove('sc-lock');
    setTimeout(function () {
      box.remove();
    }, 700);
  });
})();
