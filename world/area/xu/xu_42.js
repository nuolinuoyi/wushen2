this.inherits(AREA);
this.set({
    id: "xu_42",
    name: "灰塔之巅",
    desc: "灰塔之巅。很静。静得能听见砂在往下走。这里的东西不好惹，来的人也不多。",
    score: 490,
    first: "xu/xu_42/r0",
    is_show: true,
    is_copy: true,
    expend: 65,
    index: 42,
    exp: 11300,
    pot: 11300,
    room_path: "xu/xu_42/",
    ss_title: "灰塔之巅的过客"
});
this.lv = 5500;
this.map = [
    { n: "入口", id: "xu/xu_42/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_42/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_42/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_42/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_42/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_42/r5", p: [0, -5], exits: ["s","n"] },
    { n: "第7层", id: "xu/xu_42/r6", p: [0, -6], exits: ["s","n"] },
    { n: "第8层", id: "xu/xu_42/r7", p: [0, -7], exits: ["s","n"] },
    { n: "第9层", id: "xu/xu_42/r8", p: [0, -8], exits: ["s","n"] },
    { n: "第10层", id: "xu/xu_42/r9", p: [0, -9], exits: ["s","n"] },
    { n: "第11层", id: "xu/xu_42/r10", p: [0, -10], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_42/r11", p: [0, -11], exits: ["s"] }
];
this.drops = ["book/book#wuzi_kong", "eq/t11/jian", "eq/t11/cloth", "res/bone", "money/gold"];
