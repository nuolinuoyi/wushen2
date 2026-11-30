this.inherits(AREA);
this.set({
    id: "xu_02",
    name: "枯井巷",
    desc: "枯井巷。风在这里拐了个弯，砂面上留着一道回旋的印。这里的东西不好惹，来的人也不多。",
    score: 50,
    first: "xu/xu_02/r0",
    is_show: true,
    is_copy: true,
    expend: 10,
    index: 2,
    exp: 400,
    pot: 400,
    room_path: "xu/xu_02/",
    ss_title: "枯井巷的过客"
});
this.lv = 50;
this.map = [
    { n: "入口", id: "xu/xu_02/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_02/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_02/r2", p: [0, -2], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_02/r3", p: [0, -3], exits: ["s"] }
];
this.drops = ["book/book#tui_sha", "eq/t0/jian", "eq/t0/cloth", "res/bone", "money/gold"];
