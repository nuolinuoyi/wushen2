this.inherits(AREA);
this.set({
    id: "xu_11",
    name: "砂下城",
    desc: "砂下城。城整个沉在砂里，只露出一圈屋脊，像谁把城按进了地里。这里的东西不好惹，来的人也不多。",
    score: 130,
    first: "xu/xu_11/r0",
    is_show: true,
    is_copy: true,
    expend: 20,
    index: 11,
    exp: 2800,
    pot: 2800,
    room_path: "xu/xu_11/",
    ss_title: "砂下城的过客"
});
this.lv = 1250;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "砂坎", id: "xu/xu_11/r0", p: [0, 0], exits: ["n"] },
    { n: "砂窝", id: "xu/xu_11/r1", p: [0, -1], exits: ["s","n"] },
    { n: "浅坑", id: "xu/xu_11/r2", p: [0, -2], exits: ["s","n"] },
    { n: "砂眼", id: "xu/xu_11/r3", p: [0, -3], exits: ["s","n"] },
    { n: "砂喉", id: "xu/xu_11/r4", p: [0, -4], exits: ["s","n"] },
    { n: "砂底", id: "xu/xu_11/r5", p: [0, -5], exits: ["s"] }
];
this.drops = ["book/book#xie_li", "eq/t2/jian", "eq/t2/cloth", "eq/t2/shoes", "res/bone", "money/gold"];
