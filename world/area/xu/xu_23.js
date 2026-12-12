this.inherits(AREA);
this.set({
    id: "xu_23",
    name: "落雁断崖",
    desc: "落雁断崖。崖下是空的，风从下面吹上来，带着一股水汽。这里的东西不好惹，来的人也不多。",
    score: 250,
    first: "xu/xu_23/r0",
    is_show: true,
    is_copy: true,
    expend: 35,
    index: 23,
    exp: 5900,
    pot: 5900,
    room_path: "xu/xu_23/",
    ss_title: "落雁断崖的过客"
});
this.lv = 2800;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "渡口", id: "xu/xu_23/r0", p: [0, 0], exits: ["n"] },
    { n: "旧船坞", id: "xu/xu_23/r1", p: [0, -1], exits: ["s","n"] },
    { n: "浅滩", id: "xu/xu_23/r2", p: [0, -2], exits: ["s","n"] },
    { n: "断崖边", id: "xu/xu_23/r3", p: [0, -3], exits: ["s","n"] },
    { n: "风口", id: "xu/xu_23/r4", p: [0, -4], exits: ["s","n"] },
    { n: "石梯", id: "xu/xu_23/r5", p: [0, -5], exits: ["s","n"] },
    { n: "崖底", id: "xu/xu_23/r6", p: [0, -6], exits: ["s"] }
];
this.drops = ["book/book#zhen_bu_luan", "eq/t5/jian", "eq/t5/cloth", "eq/t5/shoes", "res/bone", "money/gold"];
