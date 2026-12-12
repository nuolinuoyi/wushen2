this.inherits(AREA);
this.set({
    id: "xu_12",
    name: "铁鸦巢",
    desc: "铁鸦巢。巢是铁做的，鸦不叫，只在夜里成群地落在墙头。这里的东西不好惹，来的人也不多。",
    score: 130,
    first: "xu/xu_12/r0",
    is_show: true,
    is_copy: true,
    expend: 20,
    index: 12,
    exp: 3100,
    pot: 3100,
    room_path: "xu/xu_12/",
    ss_title: "铁鸦巢的过客"
});
this.lv = 1400;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "巷口", id: "xu/xu_12/r0", p: [0, 0], exits: ["n"] },
    { n: "钟楼下", id: "xu/xu_12/r1", p: [0, -1], exits: ["s","n"] },
    { n: "碑林", id: "xu/xu_12/r2", p: [0, -2], exits: ["s","n"] },
    { n: "王座前", id: "xu/xu_12/r3", p: [0, -3], exits: ["s","n"] },
    { n: "无字处", id: "xu/xu_12/r4", p: [0, -4], exits: ["s"] }
];
this.drops = ["book/book#rao_jing", "eq/t2/bian", "eq/t2/cloth", "eq/t2/shoes", "res/bone", "money/gold"];
