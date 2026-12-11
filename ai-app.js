// 比赛成长记录的 AI 助手：写阶段总结（共用组件见 ai.js）。不发对手姓名。
(function () {
  function ctx() {
    try {
      var cats = CATS.map(function (c) { return c.key + '=' + c.short; }).join(', ');
      return '棋手：' + (DB.player || '孩子') + '\n过程评分维度：' + cats + '（met=做到 partial=部分 not=没做到 star=特别好）\n' +
        DB.tournaments.slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }).slice(-8).map(function (t) {
          return '【' + t.date + ' ' + t.name + (t.myRating ? '，赛前等级分 ' + t.myRating : '') + '】\n' + t.rounds.map(function (r) {
            var e = r.engine || {}, p = r.proc || {};
            return '  第' + r.n + '轮 ' + (r.color || '') + ' 对手' + (r.oppRating || '?') + ' 结果' + (r.result || '?') +
              (e.acc ? ' 准确率' + e.acc : '') + (e.blunders ? ' 大错' + e.blunders : '') +
              ' 过程:' + Object.keys(p).map(function (k) { return k + p[k]; }).join(',') + (r.notes ? ' 备注:' + String(r.notes).slice(0, 120) : '');
          }).join('\n');
        }).join('\n');
    } catch (e) { return ''; }
  }
  window.AI_APP = {
    app: 'growth', title: '成长小结', placeholder: '比如：最近三次比赛有什么变化？',
    chips: [
      { label: '写一份阶段总结', q: '根据最近的比赛记录写一份给家长看的阶段总结：进步、起伏、下一步关注什么。' },
      { label: '最近一次比赛', q: '最近一次比赛表现怎么样？过程上做得好的和要改进的各说两点。' },
      { label: '给孩子的鼓励', q: '用孩子能听懂的话写 3 句具体的鼓励，基于他真实做到的事。' }
    ],
    context: ctx,
    handle: function () { try { if (!DB.tournaments.length) return Promise.resolve('还没有比赛记录。先在首页新建一个比赛、填几轮，我再来写总结。'); } catch (e) {} return null; }
  };
})();
