this.inherits(NPC);
this.set({
    name: "书估",
    desc: "破局角落里坐着一个瘦子，面前摊着七八本翻烂的册子。他不看人，只看你腰上挂什么兵器。",
    title: "砂城书估",
    gender: 1,
    age: 44,
    per: 20,
    score: 5,
    family: FAMILIES.NONE,
    level: 0,
    max_mp: 200,
    max_hp: 900,
    prop: { fy: 40 }
});
this.on_master = function (me) {
    return me.notify_fail("书估把册子合上一半：我只卖字，不教人。");
}

this.set_ask("书", function (me) {
    return me.notify("「书按档论价，越往上越贵。你说书名我就拿，说枢名我就报单子。」");
});
this.set_ask("潜能", function (me) {
    return me.notify("「潜能是熬出来的。下墟、淘砂、做事，都算。」");
});
this.set_ask("武录", function (me) {
    return me.notify("「同一本录，不同的人读出来不一样。所以书值钱。」");
});
