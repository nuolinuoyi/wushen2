this.inherits(AREA);
this.set({
    id: "xu_36",
    name: "灰塔无光层",
    desc: "灰塔无光层。这一层没有光，睁着眼和闭着眼一样，走路要靠摸。这里的东西不好惹，来的人也不多。",
    score: 370,
    first: "xu/xu_36/r0",
    is_show: true,
    is_copy: true,
    expend: 50,
    index: 36,
    exp: 9200,
    pot: 9200,
    room_path: "xu/xu_36/",
    ss_title: "灰塔无光层的过客"
});
this.lv = 4450;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "塔门", id: "xu/xu_36/r0", p: [0, 0], exits: ["n"] },
    { n: "石阶", id: "xu/xu_36/r1", p: [0, -1], exits: ["s","n"] },
    { n: "二层梯口", id: "xu/xu_36/r2", p: [0, -2], exits: ["s","n"] },
    { n: "三层台", id: "xu/xu_36/r3", p: [0, -3], exits: ["s","n"] },
    { n: "井道", id: "xu/xu_36/r4", p: [0, -4], exits: ["s","n"] },
    { n: "暗梯", id: "xu/xu_36/r5", p: [0, -5], exits: ["s","n"] },
    { n: "高台", id: "xu/xu_36/r6", p: [0, -6], exits: ["s","n"] },
    { n: "顶檐", id: "xu/xu_36/r7", p: [0, -7], exits: ["s","n"] },
    { n: "塔心", id: "xu/xu_36/r8", p: [0, -8], exits: ["s"] }
];
this.drops = ["book/book#ta_li_jing", "eq/t8/jian", "eq/t8/cloth", "eq/t8/shoes", "res/bone", "money/gold"];
