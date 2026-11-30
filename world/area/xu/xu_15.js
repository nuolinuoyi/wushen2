this.inherits(AREA);
this.set({
    id: "xu_15",
    name: "落雁马场",
    desc: "落雁马场。有铁的味道，很淡，像很久以前的兵器化在这里。这里的东西不好惹，来的人也不多。",
    score: 170,
    first: "xu/xu_15/r0",
    is_show: true,
    is_copy: true,
    expend: 25,
    index: 15,
    exp: 3900,
    pot: 3900,
    room_path: "xu/xu_15/",
    ss_title: "落雁马场的过客"
});
this.lv = 1800;
this.map = [
    { n: "入口", id: "xu/xu_15/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_15/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_15/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_15/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_15/r4", p: [0, -4], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_15/r5", p: [0, -5], exits: ["s"] }
];
this.drops = ["book/book#yi_dao_hen", "eq/t3/jian", "eq/t3/cloth", "res/bone", "money/gold"];
