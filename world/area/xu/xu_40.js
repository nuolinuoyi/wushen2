this.inherits(AREA);
this.set({
    id: "xu_40",
    name: "砂海尽头",
    desc: "砂海尽头。砂到这儿就断了，前面是一片空的白色，没有砂也没有风。这里的东西不好惹，来的人也不多。",
    score: 410,
    first: "xu/xu_40/r0",
    is_show: true,
    is_copy: true,
    expend: 55,
    index: 40,
    exp: 10200,
    pot: 10200,
    room_path: "xu/xu_40/",
    ss_title: "砂海尽头的过客"
});
this.lv = 4950;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "砂坎", id: "xu/xu_40/r0", p: [0, 0], exits: ["n"] },
    { n: "砂脊", id: "xu/xu_40/r1", p: [0, -1], exits: ["s","n"] },
    { n: "砂窝", id: "xu/xu_40/r2", p: [0, -2], exits: ["s","n"] },
    { n: "浅坑", id: "xu/xu_40/r3", p: [0, -3], exits: ["s","n"] },
    { n: "砂壁", id: "xu/xu_40/r4", p: [0, -4], exits: ["s","n"] },
    { n: "砂坡", id: "xu/xu_40/r5", p: [0, -5], exits: ["s","n"] },
    { n: "砂眼", id: "xu/xu_40/r6", p: [0, -6], exits: ["s","n"] },
    { n: "砂喉", id: "xu/xu_40/r7", p: [0, -7], exits: ["s","n"] },
    { n: "砂心", id: "xu/xu_40/r8", p: [0, -8], exits: ["s","n"] },
    { n: "砂底", id: "xu/xu_40/r9", p: [0, -9], exits: ["s"] }
];
this.drops = ["book/book#mi_sha_ming", "eq/t9/jian", "eq/t9/cloth", "eq/t9/shoes", "res/bone", "money/gold"];
