this.inherits(AREA);
this.set({
    id: "xu_07",
    name: "长御营",
    desc: "长御营。营门还立着，旗早没了，营里的人照样按点换岗。这里的东西不好惹，来的人也不多。",
    score: 90,
    first: "xu/xu_07/r0",
    is_show: true,
    is_copy: true,
    expend: 15,
    index: 7,
    exp: 1700,
    pot: 1700,
    room_path: "xu/xu_07/",
    ss_title: "长御营的过客"
});
this.lv = 700;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "营门", id: "xu/xu_07/r0", p: [0, 0], exits: ["n"] },
    { n: "兵器堆", id: "xu/xu_07/r1", p: [0, -1], exits: ["s","n"] },
    { n: "烽台脚", id: "xu/xu_07/r2", p: [0, -2], exits: ["s","n"] },
    { n: "旗杆下", id: "xu/xu_07/r3", p: [0, -3], exits: ["s","n"] },
    { n: "关门", id: "xu/xu_07/r4", p: [0, -4], exits: ["s"] }
];
this.drops = ["book/book#mi_chuan_zhang", "eq/t1/qiang", "eq/t1/cloth", "eq/t1/shoes", "res/bone", "money/gold"];
