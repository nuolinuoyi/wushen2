this.inherits(AREA);
this.set({
    id: "xu_19",
    name: "空渡废寺",
    desc: "空渡废寺。光从上面漏下来，落在地上是一条一条的。这里的东西不好惹，来的人也不多。",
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
this.map = [
    { n: "入口", id: "xu/xu_19/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_19/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_19/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_19/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_19/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_19/r5", p: [0, -5], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_19/r6", p: [0, -6], exits: ["s"] }
];
this.drops = ["book/book#duan_xi", "eq/t4/jian", "eq/t4/cloth", "res/bone", "money/gold"];
