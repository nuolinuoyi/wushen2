this.inherits(AREA);
this.set({
    id: "xu_34",
    name: "砂眼",
    desc: "砂眼。砂眼里有东西在看，你看回去，它也不躲。这里的东西不好惹，来的人也不多。",
    score: 370,
    first: "xu/xu_34/r0",
    is_show: true,
    is_copy: true,
    expend: 50,
    index: 34,
    exp: 8600,
    pot: 8600,
    room_path: "xu/xu_34/",
    ss_title: "砂眼的过客"
});
this.lv = 4150;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "砂坎", id: "xu/xu_34/r0", p: [0, 0], exits: ["n"] },
    { n: "砂脊", id: "xu/xu_34/r1", p: [0, -1], exits: ["s","n"] },
    { n: "砂沟", id: "xu/xu_34/r2", p: [0, -2], exits: ["s","n"] },
    { n: "浅坑", id: "xu/xu_34/r3", p: [0, -3], exits: ["s","n"] },
    { n: "砂坡", id: "xu/xu_34/r4", p: [0, -4], exits: ["s","n"] },
    { n: "砂眼", id: "xu/xu_34/r5", p: [0, -5], exits: ["s","n"] },
    { n: "砂肚", id: "xu/xu_34/r6", p: [0, -6], exits: ["s","n"] },
    { n: "砂心", id: "xu/xu_34/r7", p: [0, -7], exits: ["s","n"] },
    { n: "砂底", id: "xu/xu_34/r8", p: [0, -8], exits: ["s"] }
];
this.drops = ["book/book#quan_kong", "eq/t8/jian", "eq/t8/cloth", "eq/t8/shoes", "res/bone", "money/gold"];
