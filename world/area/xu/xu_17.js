this.inherits(AREA);
this.set({
    id: "xu_17",
    name: "矾楼金库",
    desc: "矾楼金库。光从上面漏下来，落在地上是一条一条的。这里的东西不好惹，来的人也不多。",
    score: 210,
    first: "xu/xu_17/r0",
    is_show: true,
    is_copy: true,
    expend: 30,
    index: 17,
    exp: 4300,
    pot: 4300,
    room_path: "xu/xu_17/",
    ss_title: "矾楼金库的过客"
});
this.lv = 2000;
this.map = [
    { n: "入口", id: "xu/xu_17/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_17/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_17/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_17/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_17/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_17/r5", p: [0, -5], exits: ["s","n"] },
    { n: "第7层", id: "xu/xu_17/r6", p: [0, -6], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_17/r7", p: [0, -7], exits: ["s"] }
];
this.drops = ["book/book#duan_ying", "eq/t4/jian", "eq/t4/cloth", "res/bone", "money/gold"];
