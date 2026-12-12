this.inherits(AREA);
this.set({
    id: "xu_42",
    name: "灰塔之巅",
    desc: "灰塔之巅。塔尖上什么都没有，只有一块被磨平的石头，坐上去是热的。这里的东西不好惹，来的人也不多。",
    score: 490,
    first: "xu/xu_42/r0",
    is_show: true,
    is_copy: true,
    expend: 65,
    index: 42,
    exp: 11300,
    pot: 11300,
    room_path: "xu/xu_42/",
    ss_title: "灰塔之巅的过客"
});
this.lv = 5500;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "塔门", id: "xu/xu_42/r0", p: [0, 0], exits: ["n"] },
    { n: "石阶", id: "xu/xu_42/r1", p: [0, -1], exits: ["s","n"] },
    { n: "一层回廊", id: "xu/xu_42/r2", p: [0, -2], exits: ["s","n"] },
    { n: "二层梯口", id: "xu/xu_42/r3", p: [0, -3], exits: ["s","n"] },
    { n: "三层台", id: "xu/xu_42/r4", p: [0, -4], exits: ["s","n"] },
    { n: "断栏", id: "xu/xu_42/r5", p: [0, -5], exits: ["s","n"] },
    { n: "井道", id: "xu/xu_42/r6", p: [0, -6], exits: ["s","n"] },
    { n: "暗梯", id: "xu/xu_42/r7", p: [0, -7], exits: ["s","n"] },
    { n: "高台", id: "xu/xu_42/r8", p: [0, -8], exits: ["s","n"] },
    { n: "塔腰", id: "xu/xu_42/r9", p: [0, -9], exits: ["s","n"] },
    { n: "顶檐", id: "xu/xu_42/r10", p: [0, -10], exits: ["s","n"] },
    { n: "塔心", id: "xu/xu_42/r11", p: [0, -11], exits: ["s"] }
];
this.drops = ["book/book#ta_xia", "eq/t11/jian", "eq/t11/cloth", "eq/t11/shoes", "res/bone", "money/gold"];
