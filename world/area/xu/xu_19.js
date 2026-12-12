this.inherits(AREA);
this.set({
    id: "xu_19",
    name: "空渡废寺",
    desc: "空渡废寺。寺里的佛像都没有脸，香灰还能捏成形状。这里的东西不好惹，来的人也不多。",
    score: 210,
    first: "xu/xu_19/r0",
    is_show: true,
    is_copy: true,
    expend: 30,
    index: 19,
    exp: 4900,
    pot: 4900,
    room_path: "xu/xu_19/",
    ss_title: "空渡废寺的过客"
});
this.lv = 2300;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "渡口", id: "xu/xu_19/r0", p: [0, 0], exits: ["n"] },
    { n: "旧船坞", id: "xu/xu_19/r1", p: [0, -1], exits: ["s","n"] },
    { n: "浅滩", id: "xu/xu_19/r2", p: [0, -2], exits: ["s","n"] },
    { n: "断崖边", id: "xu/xu_19/r3", p: [0, -3], exits: ["s","n"] },
    { n: "风口", id: "xu/xu_19/r4", p: [0, -4], exits: ["s","n"] },
    { n: "石梯", id: "xu/xu_19/r5", p: [0, -5], exits: ["s","n"] },
    { n: "崖底", id: "xu/xu_19/r6", p: [0, -6], exits: ["s"] }
];
this.drops = ["book/book#mi_duan_er_bu_san", "eq/t4/jian", "eq/t4/cloth", "eq/t4/shoes", "res/bone", "money/gold"];
