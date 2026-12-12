this.inherits(AREA);
this.set({
    id: "xu_08",
    name: "落雁渡",
    desc: "落雁渡。渡口只剩两根木桩，船没了，水面上还在起波纹。这里的东西不好惹，来的人也不多。",
    score: 90,
    first: "xu/xu_08/r0",
    is_show: true,
    is_copy: true,
    expend: 15,
    index: 8,
    exp: 2000,
    pot: 2000,
    room_path: "xu/xu_08/",
    ss_title: "落雁渡的过客"
});
this.lv = 850;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "渡口", id: "xu/xu_08/r0", p: [0, 0], exits: ["n"] },
    { n: "浅滩", id: "xu/xu_08/r1", p: [0, -1], exits: ["s","n"] },
    { n: "风口", id: "xu/xu_08/r2", p: [0, -2], exits: ["s","n"] },
    { n: "崖底", id: "xu/xu_08/r3", p: [0, -3], exits: ["s"] }
];
this.drops = ["book/book#mi_ban_bu", "eq/t1/jian", "eq/t1/cloth", "eq/t1/shoes", "res/bone", "money/gold"];
