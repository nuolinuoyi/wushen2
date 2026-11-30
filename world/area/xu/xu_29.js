this.inherits(AREA);
this.set({
    id: "xu_29",
    name: "沉城",
    desc: "沉城。脚下的砂是湿的，踩下去有一个不响的坑。这里的东西不好惹，来的人也不多。",
    score: 330,
    first: "xu/xu_29/r0",
    is_show: true,
    is_copy: true,
    expend: 45,
    index: 29,
    exp: 7300,
    pot: 7300,
    room_path: "xu/xu_29/",
    ss_title: "沉城的过客"
});
this.lv = 3500;
this.map = [
    { n: "入口", id: "xu/xu_29/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_29/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_29/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_29/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_29/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_29/r5", p: [0, -5], exits: ["s","n"] },
    { n: "第7层", id: "xu/xu_29/r6", p: [0, -6], exits: ["s","n"] },
    { n: "第8层", id: "xu/xu_29/r7", p: [0, -7], exits: ["s","n"] },
    { n: "第9层", id: "xu/xu_29/r8", p: [0, -8], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_29/r9", p: [0, -9], exits: ["s"] }
];
this.drops = ["book/book#wuzi_hen", "eq/t7/jian", "eq/t7/cloth", "res/bone", "money/gold"];
