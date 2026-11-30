this.inherits(AREA);
this.set({
    id: "xu_11",
    name: "砂下城",
    desc: "砂下城。墙只剩半人高，剩下的部分埋在砂里。这里的东西不好惹，来的人也不多。",
    score: 130,
    first: "xu/xu_11/r0",
    is_show: true,
    is_copy: true,
    expend: 20,
    index: 11,
    exp: 2800,
    pot: 2800,
    room_path: "xu/xu_11/",
    ss_title: "砂下城的过客"
});
this.lv = 1250;
this.map = [
    { n: "入口", id: "xu/xu_11/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_11/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_11/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_11/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_11/r4", p: [0, -4], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_11/r5", p: [0, -5], exits: ["s"] }
];
this.drops = ["book/book#rang_shou", "eq/t2/jian", "eq/t2/cloth", "res/bone", "money/gold"];
