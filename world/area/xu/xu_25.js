this.inherits(AREA);
this.set({
    id: "xu_25",
    name: "砂底墓",
    desc: "砂底墓。风在这里拐了个弯，砂面上留着一道回旋的印。这里的东西不好惹，来的人也不多。",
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
this.map = [
    { n: "入口", id: "xu/xu_25/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_25/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_25/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_25/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_25/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_25/r5", p: [0, -5], exits: ["s","n"] },
    { n: "第7层", id: "xu/xu_25/r6", p: [0, -6], exits: ["s","n"] },
    { n: "第8层", id: "xu/xu_25/r7", p: [0, -7], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_25/r8", p: [0, -8], exits: ["s"] }
];
this.drops = ["book/book#wuzi_xi", "eq/t6/jian", "eq/t6/cloth", "res/bone", "money/gold"];
