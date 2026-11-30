this.inherits(AREA);
this.set({
    id: "xu_10",
    name: "无声巷",
    desc: "无声巷。墙只剩半人高，剩下的部分埋在砂里。这里的东西不好惹，来的人也不多。",
    score: 130,
    first: "xu/xu_10/r0",
    is_show: true,
    is_copy: true,
    expend: 20,
    index: 10,
    exp: 2500,
    pot: 2500,
    room_path: "xu/xu_10/",
    ss_title: "无声巷的过客"
});
this.lv = 1100;
this.map = [
    { n: "入口", id: "xu/xu_10/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_10/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_10/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_10/r3", p: [0, -3], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_10/r4", p: [0, -4], exits: ["s"] }
];
this.drops = ["book/book#san_dian_yu", "eq/t2/jian", "eq/t2/cloth", "res/bone", "money/gold"];
