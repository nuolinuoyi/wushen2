this.inherits(AREA);
this.set({
    id: "xu_03",
    name: "断桥",
    desc: "断桥。风在这里拐了个弯，砂面上留着一道回旋的印。这里的东西不好惹，来的人也不多。",
    score: 50,
    first: "xu/xu_03/r0",
    is_show: true,
    is_copy: true,
    expend: 10,
    index: 3,
    exp: 540,
    pot: 540,
    room_path: "xu/xu_03/",
    ss_title: "断桥的过客"
});
this.lv = 120;
this.map = [
    { n: "入口", id: "xu/xu_03/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_03/r1", p: [0, -1], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_03/r2", p: [0, -2], exits: ["s"] }
];
this.drops = ["book/book#xue_sha", "eq/t0/jian", "eq/t0/cloth", "res/bone", "money/gold"];
