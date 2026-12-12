this.inherits(AREA);
this.set({
    id: "xu_14",
    name: "灰塔三层",
    desc: "灰塔三层。这一层没有窗，墙上的灰有指头厚，脚印一直排到里面去。这里的东西不好惹，来的人也不多。",
    score: 170,
    first: "xu/xu_14/r0",
    is_show: true,
    is_copy: true,
    expend: 25,
    index: 14,
    exp: 3600,
    pot: 3600,
    room_path: "xu/xu_14/",
    ss_title: "灰塔三层的过客"
});
this.lv = 1650;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "塔门", id: "xu/xu_14/r0", p: [0, 0], exits: ["n"] },
    { n: "一层回廊", id: "xu/xu_14/r1", p: [0, -1], exits: ["s","n"] },
    { n: "三层台", id: "xu/xu_14/r2", p: [0, -2], exits: ["s","n"] },
    { n: "暗梯", id: "xu/xu_14/r3", p: [0, -3], exits: ["s","n"] },
    { n: "塔腰", id: "xu/xu_14/r4", p: [0, -4], exits: ["s","n"] },
    { n: "塔心", id: "xu/xu_14/r5", p: [0, -5], exits: ["s"] }
];
this.drops = ["book/book#qun_sha", "eq/t3/jian", "eq/t3/cloth", "eq/t3/shoes", "res/bone", "money/gold"];
