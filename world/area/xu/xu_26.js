this.inherits(AREA);
this.set({
    id: "xu_26",
    name: "九垠裂隙",
    desc: "九垠裂隙。裂隙往下没有底，砂一直在往里掉，掉下去就不响了。这里的东西不好惹，来的人也不多。",
    score: 290,
    first: "xu/xu_26/r0",
    is_show: true,
    is_copy: true,
    expend: 40,
    index: 26,
    exp: 6600,
    pot: 6600,
    room_path: "xu/xu_26/",
    ss_title: "九垠裂隙的过客"
});
this.lv = 3150;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "砂坎", id: "xu/xu_26/r0", p: [0, 0], exits: ["n"] },
    { n: "砂窝", id: "xu/xu_26/r1", p: [0, -1], exits: ["s","n"] },
    { n: "砂沟", id: "xu/xu_26/r2", p: [0, -2], exits: ["s","n"] },
    { n: "砂壁", id: "xu/xu_26/r3", p: [0, -3], exits: ["s","n"] },
    { n: "砂坡", id: "xu/xu_26/r4", p: [0, -4], exits: ["s","n"] },
    { n: "砂肚", id: "xu/xu_26/r5", p: [0, -5], exits: ["s","n"] },
    { n: "砂喉", id: "xu/xu_26/r6", p: [0, -6], exits: ["s","n"] },
    { n: "砂底", id: "xu/xu_26/r7", p: [0, -7], exits: ["s"] }
];
this.drops = ["book/book#lou_kong", "eq/t6/jian", "eq/t6/cloth", "eq/t6/shoes", "res/bone", "money/gold"];
