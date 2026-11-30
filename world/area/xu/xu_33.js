this.inherits(AREA);
this.set({
    id: "xu_33",
    name: "矾楼浮船",
    desc: "矾楼浮船。墙只剩半人高，剩下的部分埋在砂里。这里的东西不好惹，来的人也不多。",
    score: 370,
    first: "xu/xu_33/r0",
    is_show: true,
    is_copy: true,
    expend: 50,
    index: 33,
    exp: 8300,
    pot: 8300,
    room_path: "xu/xu_33/",
    ss_title: "矾楼浮船的过客"
});
this.lv = 4000;
this.map = [
    { n: "入口", id: "xu/xu_33/r0", p: [0, 0], exits: ["n"] },
    { n: "第2层", id: "xu/xu_33/r1", p: [0, -1], exits: ["s","n"] },
    { n: "第3层", id: "xu/xu_33/r2", p: [0, -2], exits: ["s","n"] },
    { n: "第4层", id: "xu/xu_33/r3", p: [0, -3], exits: ["s","n"] },
    { n: "第5层", id: "xu/xu_33/r4", p: [0, -4], exits: ["s","n"] },
    { n: "第6层", id: "xu/xu_33/r5", p: [0, -5], exits: ["s","n"] },
    { n: "第7层", id: "xu/xu_33/r6", p: [0, -6], exits: ["s","n"] },
    { n: "第8层", id: "xu/xu_33/r7", p: [0, -7], exits: ["s","n"] },
    { n: "第9层", id: "xu/xu_33/r8", p: [0, -8], exits: ["s","n"] },
    { n: "深处", id: "xu/xu_33/r9", p: [0, -9], exits: ["s"] }
];
this.drops = ["book/book#wuzi_bai", "eq/t8/jian", "eq/t8/cloth", "res/bone", "money/gold"];
