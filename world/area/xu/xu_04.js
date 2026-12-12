this.inherits(AREA);
this.set({
    id: "xu_04",
    name: "旧仓",
    desc: "旧仓。仓里的粮早就搬空了，只剩下一层层落下来的灰和谷壳。这里的东西不好惹，来的人也不多。",
    score: 50,
    first: "xu/xu_04/r0",
    is_show: true,
    is_copy: true,
    expend: 10,
    index: 4,
    exp: 700,
    pot: 700,
    room_path: "xu/xu_04/",
    ss_title: "旧仓的过客"
});
this.lv = 200;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "巷口", id: "xu/xu_04/r0", p: [0, 0], exits: ["n"] },
    { n: "后院", id: "xu/xu_04/r1", p: [0, -1], exits: ["s","n"] },
    { n: "井沿", id: "xu/xu_04/r2", p: [0, -2], exits: ["s","n"] },
    { n: "仓底", id: "xu/xu_04/r3", p: [0, -3], exits: ["s"] }
];
this.drops = ["book/book#da_zhuang", "eq/t0/gun", "eq/t0/cloth", "eq/t0/shoes", "res/bone", "money/gold"];
