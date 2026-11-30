this.inherits(AREA);
this.set({
    id: "xu_39",
    name: "落雁绝壁",
    desc: "落雁绝壁。有铁的味道，很淡，像很久以前的兵器化在这里。这里的东西不好惹，来的人也不多。",
    score: 410,
    first: "xu/xu_39/r0",
    is_show: true,
    is_copy: true,
    expend: 55,
    index: 39,
    exp: 9900,
    pot: 9900,
    room_path: "xu/xu_39/",
    ss_title: "落雁绝壁的过客"
});
this.lv = 4800;
this.map = [
    { n: "入口", id: "xu/xu_39/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_39/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_39/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_39/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_39/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_39/r5", p: [0, -5], exits: ["s","n"] },
    { n: "第7层", id: "xu/xu_39/r6", p: [0, -6], exits: ["s","n"] },
    { n: "第8层", id: "xu/xu_39/r7", p: [0, -7], exits: ["s","n"] },
    { n: "第9层", id: "xu/xu_39/r8", p: [0, -8], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_39/r9", p: [0, -9], exits: ["s"] }
];
this.drops = ["book/book#wuzi_hen", "eq/t9/jian", "eq/t9/cloth", "res/bone", "money/gold"];
