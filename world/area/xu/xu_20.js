this.inherits(AREA);
this.set({
    id: "xu_20",
    name: "灰塔深井",
    desc: "灰塔深井。光从上面漏下来，落在地上是一条一条的。这里的东西不好惹，来的人也不多。",
    score: 210,
    first: "xu/xu_20/r0",
    is_show: true,
    is_copy: true,
    expend: 30,
    index: 20,
    exp: 5200,
    pot: 5200,
    room_path: "xu/xu_20/",
    ss_title: "灰塔深井的过客"
});
this.lv = 2450;
this.map = [
    { n: "入口", id: "xu/xu_20/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_20/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_20/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_20/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_20/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_20/r5", p: [0, -5], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_20/r6", p: [0, -6], exits: ["s"] }
];
this.drops = ["book/book#lie_gu", "eq/t4/jian", "eq/t4/cloth", "res/bone", "money/gold"];
