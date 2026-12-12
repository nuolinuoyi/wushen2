this.inherits(AREA);
this.set({
    id: "xu_25",
    name: "砂底墓",
    desc: "砂底墓。墓是整块砂石凿出来的，墓门上没有字，只有一道划痕。这里的东西不好惹，来的人也不多。",
    score: 290,
    first: "xu/xu_25/r0",
    is_show: true,
    is_copy: true,
    expend: 40,
    index: 25,
    exp: 6300,
    pot: 6300,
    room_path: "xu/xu_25/",
    ss_title: "砂底墓的过客"
});
this.lv = 3000;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "砂坎", id: "xu/xu_25/r0", p: [0, 0], exits: ["n"] },
    { n: "砂脊", id: "xu/xu_25/r1", p: [0, -1], exits: ["s","n"] },
    { n: "砂沟", id: "xu/xu_25/r2", p: [0, -2], exits: ["s","n"] },
    { n: "浅坑", id: "xu/xu_25/r3", p: [0, -3], exits: ["s","n"] },
    { n: "砂坡", id: "xu/xu_25/r4", p: [0, -4], exits: ["s","n"] },
    { n: "砂眼", id: "xu/xu_25/r5", p: [0, -5], exits: ["s","n"] },
    { n: "砂肚", id: "xu/xu_25/r6", p: [0, -6], exits: ["s","n"] },
    { n: "砂心", id: "xu/xu_25/r7", p: [0, -7], exits: ["s","n"] },
    { n: "砂底", id: "xu/xu_25/r8", p: [0, -8], exits: ["s"] }
];
this.drops = ["book/book#ta_li_jing", "eq/t6/jian", "eq/t6/cloth", "eq/t6/shoes", "res/bone", "money/gold"];
