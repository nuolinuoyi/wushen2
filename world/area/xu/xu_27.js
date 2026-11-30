this.inherits(AREA);
this.set({
    id: "xu_27",
    name: "空渡旧港",
    desc: "空渡旧港。风在这里拐了个弯，砂面上留着一道回旋的印。这里的东西不好惹，来的人也不多。",
    score: 290,
    first: "xu/xu_27/r0",
    is_show: true,
    is_copy: true,
    expend: 40,
    index: 27,
    exp: 6900,
    pot: 6900,
    room_path: "xu/xu_27/",
    ss_title: "空渡旧港的过客"
});
this.lv = 3300;
this.map = [
    { n: "入口", id: "xu/xu_27/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_27/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_27/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_27/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_27/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_27/r5", p: [0, -5], exits: ["s","n"] },
    { n: "第7层", id: "xu/xu_27/r6", p: [0, -6], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_27/r7", p: [0, -7], exits: ["s"] }
];
this.drops = ["book/book#fu_tian", "eq/t6/jian", "eq/t6/cloth", "res/bone", "money/gold"];
