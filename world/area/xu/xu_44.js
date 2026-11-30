this.inherits(AREA);
this.set({
    id: "xu_44",
    name: "无字墟",
    desc: "无字墟。风在这里拐了个弯，砂面上留着一道回旋的印。这里的东西不好惹，来的人也不多。",
    score: 530,
    first: "xu/xu_44/r0",
    is_show: true,
    is_copy: true,
    expend: 70,
    index: 44,
    exp: 12300,
    pot: 12300,
    room_path: "xu/xu_44/",
    ss_title: "无字墟的过客"
});
this.lv = 6000;
this.map = [
    { n: "入口", id: "xu/xu_44/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_44/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_44/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_44/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_44/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_44/r5", p: [0, -5], exits: ["s","n"] },
    { n: "第7层", id: "xu/xu_44/r6", p: [0, -6], exits: ["s","n"] },
    { n: "第8层", id: "xu/xu_44/r7", p: [0, -7], exits: ["s","n"] },
    { n: "第9层", id: "xu/xu_44/r8", p: [0, -8], exits: ["s","n"] },
    { n: "第10层", id: "xu/xu_44/r9", p: [0, -9], exits: ["s","n"] },
    { n: "第11层", id: "xu/xu_44/r10", p: [0, -10], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_44/r11", p: [0, -11], exits: ["s"] }
];
this.drops = ["book/book#wuzi_bai", "eq/t12/jian", "eq/t12/cloth", "res/bone", "money/gold"];
