this.inherits(AREA);
this.set({
    id: "xu_17",
    name: "矾楼金库",
    desc: "矾楼金库。金库的门开着，一格一格的空框排下去，像一排没牙的嘴。这里的东西不好惹，来的人也不多。",
    score: 210,
    first: "xu/xu_17/r0",
    is_show: true,
    is_copy: true,
    expend: 30,
    index: 17,
    exp: 4300,
    pot: 4300,
    room_path: "xu/xu_17/",
    ss_title: "矾楼金库的过客"
});
this.lv = 2000;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "门下", id: "xu/xu_17/r0", p: [0, 0], exits: ["n"] },
    { n: "廊道", id: "xu/xu_17/r1", p: [0, -1], exits: ["s","n"] },
    { n: "梯口", id: "xu/xu_17/r2", p: [0, -2], exits: ["s","n"] },
    { n: "暗格", id: "xu/xu_17/r3", p: [0, -3], exits: ["s","n"] },
    { n: "货架后", id: "xu/xu_17/r4", p: [0, -4], exits: ["s","n"] },
    { n: "账房", id: "xu/xu_17/r5", p: [0, -5], exits: ["s","n"] },
    { n: "库底", id: "xu/xu_17/r6", p: [0, -6], exits: ["s","n"] },
    { n: "顶棚", id: "xu/xu_17/r7", p: [0, -7], exits: ["s"] }
];
this.drops = ["book/book#wu_zi_jian", "eq/t4/jian", "eq/t4/cloth", "eq/t4/shoes", "res/bone", "money/gold"];
