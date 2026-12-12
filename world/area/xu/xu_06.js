this.inherits(AREA);
this.set({
    id: "xu_06",
    name: "灰塔一层",
    desc: "灰塔一层。塔门没有锁，门轴却在响，像有人每天都开门开了一百年。这里的东西不好惹，来的人也不多。",
    score: 90,
    first: "xu/xu_06/r0",
    is_show: true,
    is_copy: true,
    expend: 15,
    index: 6,
    exp: 1500,
    pot: 1500,
    room_path: "xu/xu_06/",
    ss_title: "灰塔一层的过客"
});
this.lv = 600;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "塔门", id: "xu/xu_06/r0", p: [0, 0], exits: ["n"] },
    { n: "二层梯口", id: "xu/xu_06/r1", p: [0, -1], exits: ["s","n"] },
    { n: "井道", id: "xu/xu_06/r2", p: [0, -2], exits: ["s","n"] },
    { n: "高台", id: "xu/xu_06/r3", p: [0, -3], exits: ["s","n"] },
    { n: "塔心", id: "xu/xu_06/r4", p: [0, -4], exits: ["s"] }
];
this.drops = ["book/book#chang_hao", "eq/t1/jian", "eq/t1/cloth", "eq/t1/shoes", "res/bone", "money/gold"];
