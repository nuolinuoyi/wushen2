this.inherits(AREA);
this.set({
    id: "xu_08",
    name: "落雁渡",
    desc: "落雁渡。脚下的砂是湿的，踩下去有一个不响的坑。这里的东西不好惹，来的人也不多。",
    score: 90,
    first: "xu/xu_08/r0",
    is_show: true,
    is_copy: true,
    expend: 15,
    index: 8,
    exp: 2000,
    pot: 2000,
    room_path: "xu/xu_08/",
    ss_title: "落雁渡的过客"
});
this.lv = 850;
this.map = [
    { n: "入口", id: "xu/xu_08/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_08/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_08/r2", p: [0, -2], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_08/r3", p: [0, -3], exits: ["s"] }
];
this.drops = ["book/book#cai_sha", "eq/t1/jian", "eq/t1/cloth", "res/bone", "money/gold"];
