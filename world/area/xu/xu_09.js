this.inherits(AREA);
this.set({
    id: "xu_09",
    name: "空渡桥下",
    desc: "空渡桥下。墙只剩半人高，剩下的部分埋在砂里。这里的东西不好惹，来的人也不多。",
    score: 130,
    first: "xu/xu_09/r0",
    is_show: true,
    is_copy: true,
    expend: 20,
    index: 9,
    exp: 2300,
    pot: 2300,
    room_path: "xu/xu_09/",
    ss_title: "空渡桥下的过客"
});
this.lv = 1000;
this.map = [
    { n: "入口", id: "xu/xu_09/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_09/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_09/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_09/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_09/r4", p: [0, -4], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_09/r5", p: [0, -5], exits: ["s"] }
];
this.drops = ["book/book#sui_sha", "eq/t2/jian", "eq/t2/cloth", "res/bone", "money/gold"];
