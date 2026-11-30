this.inherits(AREA);
this.set({
    id: "xu_30",
    name: "无声墓园",
    desc: "无声墓园。脚下的砂是湿的，踩下去有一个不响的坑。这里的东西不好惹，来的人也不多。",
    score: 330,
    first: "xu/xu_30/r0",
    is_show: true,
    is_copy: true,
    expend: 45,
    index: 30,
    exp: 7600,
    pot: 7600,
    room_path: "xu/xu_30/",
    ss_title: "无声墓园的过客"
});
this.lv = 3650;
this.map = [
    { n: "入口", id: "xu/xu_30/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_30/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_30/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_30/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_30/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_30/r5", p: [0, -5], exits: ["s","n"] },
    { n: "第7层", id: "xu/xu_30/r6", p: [0, -6], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_30/r7", p: [0, -7], exits: ["s"] }
];
this.drops = ["book/book#man_tian", "eq/t7/jian", "eq/t7/cloth", "res/bone", "money/gold"];
