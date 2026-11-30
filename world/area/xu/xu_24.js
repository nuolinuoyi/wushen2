this.inherits(AREA);
this.set({
    id: "xu_24",
    name: "矾楼天台",
    desc: "矾楼天台。很静。静得能听见砂在往下走。这里的东西不好惹，来的人也不多。",
    score: 250,
    first: "xu/xu_24/r0",
    is_show: true,
    is_copy: true,
    expend: 35,
    index: 24,
    exp: 6200,
    pot: 6200,
    room_path: "xu/xu_24/",
    ss_title: "矾楼天台的过客"
});
this.lv = 2950;
this.map = [
    { n: "入口", id: "xu/xu_24/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_24/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_24/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_24/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_24/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_24/r5", p: [0, -5], exits: ["s","n"] },
    { n: "第7层", id: "xu/xu_24/r6", p: [0, -6], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_24/r7", p: [0, -7], exits: ["s"] }
];
this.drops = ["book/book#yi_xian_tian", "eq/t5/jian", "eq/t5/cloth", "res/bone", "money/gold"];
