this.inherits(AREA);
this.set({
    id: "xu_03",
    name: "断桥",
    desc: "断桥。桥断了一半，剩下那半段还架在河上，走过去的人都说桥在喘。这里的东西不好惹，来的人也不多。",
    score: 50,
    first: "xu/xu_03/r0",
    is_show: true,
    is_copy: true,
    expend: 10,
    index: 3,
    exp: 540,
    pot: 540,
    room_path: "xu/xu_03/",
    ss_title: "断桥的过客"
});
this.lv = 120;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "巷口", id: "xu/xu_03/r0", p: [0, 0], exits: ["n"] },
    { n: "瓦堆", id: "xu/xu_03/r1", p: [0, -1], exits: ["s","n"] },
    { n: "仓底", id: "xu/xu_03/r2", p: [0, -2], exits: ["s"] }
];
this.drops = ["book/book#zhan_qi", "eq/t0/dao", "eq/t0/cloth", "eq/t0/shoes", "res/bone", "money/gold"];
