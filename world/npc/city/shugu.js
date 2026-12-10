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
