this.inherits(AREA);
this.set({
    id: "xu_41",
    name: "九垠之心",
    desc: "九垠之心。光从上面漏下来，落在地上是一条一条的。这里的东西不好惹，来的人也不多。",
    score: 450,
    first: "xu/xu_41/r0",
    is_show: true,
    is_copy: true,
    expend: 60,
    index: 41,
    exp: 10300,
    pot: 10300,
    room_path: "xu/xu_41/",
    ss_title: "九垠之心的过客"
});
this.lv = 5000;
this.map = [
    { n: "入口", id: "xu/xu_41/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_41/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_41/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_41/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_41/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_41/r5", p: [0, -5], exits: ["s","n"] },
    { n: "第7层", id: "xu/xu_41/r6", p: [0, -6], exits: ["s","n"] },
    { n: "第8层", id: "xu/xu_41/r7", p: [0, -7], exits: ["s","n"] },
    { n: "第9层", id: "xu/xu_41/r8", p: [0, -8], exits: ["s","n"] },
    { n: "第10层", id: "xu/xu_41/r9", p: [0, -9], exits: ["s","n"] },
    { n: "第11层", id: "xu/xu_41/r10", p: [0, -10], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_41/r11", p: [0, -11], exits: ["s"] }
];
this.drops = ["book/book#wuzi_xi", "eq/t10/jian", "eq/t10/cloth", "res/bone", "money/gold"];
