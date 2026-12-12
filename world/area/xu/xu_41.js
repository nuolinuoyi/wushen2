this.inherits(AREA);
this.set({
    id: "xu_41",
    name: "九垠之心",
    desc: "九垠之心。九垠是有心的，心在这里跳，跳得比人慢。这里的东西不好惹，来的人也不多。",
    score: 450,
    first: "xu/xu_41/r0",
    is_show: true,
    is_copy: true,
    expend: 60,
    index: 41,
    exp: 10300,
    pot: 10300,
    room_path: "xu/xu_41/",
    ss_title: "九垠之心的过客"
});
this.lv = 5000;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "砂坎", id: "xu/xu_41/r0", p: [0, 0], exits: ["n"] },
    { n: "砂脊", id: "xu/xu_41/r1", p: [0, -1], exits: ["s","n"] },
    { n: "砂窝", id: "xu/xu_41/r2", p: [0, -2], exits: ["s","n"] },
    { n: "砂沟", id: "xu/xu_41/r3", p: [0, -3], exits: ["s","n"] },
    { n: "浅坑", id: "xu/xu_41/r4", p: [0, -4], exits: ["s","n"] },
    { n: "砂壁", id: "xu/xu_41/r5", p: [0, -5], exits: ["s","n"] },
    { n: "砂坡", id: "xu/xu_41/r6", p: [0, -6], exits: ["s","n"] },
    { n: "砂眼", id: "xu/xu_41/r7", p: [0, -7], exits: ["s","n"] },
    { n: "砂肚", id: "xu/xu_41/r8", p: [0, -8], exits: ["s","n"] },
    { n: "砂喉", id: "xu/xu_41/r9", p: [0, -9], exits: ["s","n"] },
    { n: "砂心", id: "xu/xu_41/r10", p: [0, -10], exits: ["s","n"] },
    { n: "砂底", id: "xu/xu_41/r11", p: [0, -11], exits: ["s"] }
];
this.drops = ["book/book#mi_duan_er_bu_san", "eq/t10/jian", "eq/t10/cloth", "eq/t10/shoes", "res/bone", "money/gold"];
