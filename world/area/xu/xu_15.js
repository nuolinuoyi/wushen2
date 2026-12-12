this.inherits(AREA);
this.set({
    id: "xu_15",
    name: "落雁马场",
    desc: "落雁马场。马场空了，栏杆还在，砂地上留着马蹄印，很新。这里的东西不好惹，来的人也不多。",
    score: 170,
    first: "xu/xu_15/r0",
    is_show: true,
    is_copy: true,
    expend: 25,
    index: 15,
    exp: 3900,
    pot: 3900,
    room_path: "xu/xu_15/",
    ss_title: "落雁马场的过客"
});
this.lv = 1800;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "渡口", id: "xu/xu_15/r0", p: [0, 0], exits: ["n"] },
    { n: "旧船坞", id: "xu/xu_15/r1", p: [0, -1], exits: ["s","n"] },
    { n: "浅滩", id: "xu/xu_15/r2", p: [0, -2], exits: ["s","n"] },
    { n: "风口", id: "xu/xu_15/r3", p: [0, -3], exits: ["s","n"] },
    { n: "石梯", id: "xu/xu_15/r4", p: [0, -4], exits: ["s","n"] },
    { n: "崖底", id: "xu/xu_15/r5", p: [0, -5], exits: ["s"] }
];
this.drops = ["book/book#chan_suo", "eq/t3/dao", "eq/t3/cloth", "eq/t3/shoes", "res/bone", "money/gold"];
