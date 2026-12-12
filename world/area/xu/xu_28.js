this.inherits(AREA);
this.set({
    id: "xu_28",
    name: "灰塔塔顶",
    desc: "灰塔塔顶。塔顶没有栏杆，风很大，站上去能看见整个九垠在自己脚下转。这里的东西不好惹，来的人也不多。",
    score: 290,
    first: "xu/xu_28/r0",
    is_show: true,
    is_copy: true,
    expend: 40,
    index: 28,
    exp: 7200,
    pot: 7200,
    room_path: "xu/xu_28/",
    ss_title: "灰塔塔顶的过客"
});
this.lv = 3450;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "塔门", id: "xu/xu_28/r0", p: [0, 0], exits: ["n"] },
    { n: "石阶", id: "xu/xu_28/r1", p: [0, -1], exits: ["s","n"] },
    { n: "二层梯口", id: "xu/xu_28/r2", p: [0, -2], exits: ["s","n"] },
    { n: "三层台", id: "xu/xu_28/r3", p: [0, -3], exits: ["s","n"] },
    { n: "井道", id: "xu/xu_28/r4", p: [0, -4], exits: ["s","n"] },
    { n: "暗梯", id: "xu/xu_28/r5", p: [0, -5], exits: ["s","n"] },
    { n: "高台", id: "xu/xu_28/r6", p: [0, -6], exits: ["s","n"] },
    { n: "顶檐", id: "xu/xu_28/r7", p: [0, -7], exits: ["s","n"] },
    { n: "塔心", id: "xu/xu_28/r8", p: [0, -8], exits: ["s"] }
];
this.drops = ["book/book#mi_xue_re", "eq/t6/jian", "eq/t6/cloth", "eq/t6/shoes", "res/bone", "money/gold"];
