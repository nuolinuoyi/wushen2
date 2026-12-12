this.inherits(AREA);
this.set({
    id: "xu_02",
    name: "枯井巷",
    desc: "枯井巷。井早就干了，绳子还在井沿上挂着，一直没人收。这里的东西不好惹，来的人也不多。",
    score: 50,
    first: "xu/xu_02/r0",
    is_show: true,
    is_copy: true,
    expend: 10,
    index: 2,
    exp: 400,
    pot: 400,
    room_path: "xu/xu_02/",
    ss_title: "枯井巷的过客"
});
this.lv = 50;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "巷口", id: "xu/xu_02/r0", p: [0, 0], exits: ["n"] },
    { n: "后院", id: "xu/xu_02/r1", p: [0, -1], exits: ["s","n"] },
    { n: "井沿", id: "xu/xu_02/r2", p: [0, -2], exits: ["s","n"] },
    { n: "仓底", id: "xu/xu_02/r3", p: [0, -3], exits: ["s"] }
];
this.drops = ["book/book#kou_feng", "eq/t0/jian", "eq/t0/cloth", "eq/t0/shoes", "res/bone", "money/gold"];
