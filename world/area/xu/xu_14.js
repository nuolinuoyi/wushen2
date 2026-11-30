this.inherits(AREA);
this.set({
    id: "xu_14",
    name: "灰塔三层",
    desc: "灰塔三层。有铁的味道，很淡，像很久以前的兵器化在这里。这里的东西不好惹，来的人也不多。",
    score: 170,
    first: "xu/xu_14/r0",
    is_show: true,
    is_copy: true,
    expend: 25,
    index: 14,
    exp: 3600,
    pot: 3600,
    room_path: "xu/xu_14/",
    ss_title: "灰塔三层的过客"
});
this.lv = 1650;
this.map = [
    { n: "入口", id: "xu/xu_14/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_14/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_14/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_14/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_14/r4", p: [0, -4], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_14/r5", p: [0, -5], exits: ["s"] }
];
this.drops = ["book/book#tun_guang", "eq/t3/jian", "eq/t3/cloth", "res/bone", "money/gold"];
