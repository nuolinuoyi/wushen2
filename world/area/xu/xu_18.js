this.inherits(AREA);
this.set({
    id: "xu_18",
    name: "砂海",
    desc: "砂海。砂海没有边，风一停，你就能听见砂在下面慢慢挪。这里的东西不好惹，来的人也不多。",
    score: 210,
    first: "xu/xu_18/r0",
    is_show: true,
    is_copy: true,
    expend: 30,
    index: 18,
    exp: 4600,
    pot: 4600,
    room_path: "xu/xu_18/",
    ss_title: "砂海的过客"
});
this.lv = 2150;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "砂坎", id: "xu/xu_18/r0", p: [0, 0], exits: ["n"] },
    { n: "砂窝", id: "xu/xu_18/r1", p: [0, -1], exits: ["s","n"] },
    { n: "浅坑", id: "xu/xu_18/r2", p: [0, -2], exits: ["s","n"] },
    { n: "砂坡", id: "xu/xu_18/r3", p: [0, -3], exits: ["s","n"] },
    { n: "砂眼", id: "xu/xu_18/r4", p: [0, -4], exits: ["s","n"] },
    { n: "砂喉", id: "xu/xu_18/r5", p: [0, -5], exits: ["s","n"] },
    { n: "砂底", id: "xu/xu_18/r6", p: [0, -6], exits: ["s"] }
];
this.drops = ["book/book#mi_men_hou", "eq/t4/dao", "eq/t4/cloth", "eq/t4/shoes", "res/bone", "money/gold"];
