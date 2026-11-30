this.inherits(AREA);
this.set({
    id: "xu_07",
    name: "长御营",
    desc: "长御营。脚下的砂是湿的，踩下去有一个不响的坑。这里的东西不好惹，来的人也不多。",
    score: 90,
    first: "xu/xu_07/r0",
    is_show: true,
    is_copy: true,
    expend: 15,
    index: 7,
    exp: 1700,
    pot: 1700,
    room_path: "xu/xu_07/",
    ss_title: "长御营的过客"
});
this.lv = 700;
this.map = [
    { n: "入口", id: "xu/xu_07/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_07/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_07/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_07/r3", p: [0, -3], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_07/r4", p: [0, -4], exits: ["s"] }
];
this.drops = ["book/book#jiu_zhuang", "eq/t1/jian", "eq/t1/cloth", "res/bone", "money/gold"];
