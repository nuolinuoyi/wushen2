this.inherits(AREA);
this.set({
    id: "xu_24",
    name: "矾楼天台",
    desc: "矾楼天台。天台上摆着一张空桌，桌上有两副碗筷，都没动过。这里的东西不好惹，来的人也不多。",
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
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "门下", id: "xu/xu_24/r0", p: [0, 0], exits: ["n"] },
    { n: "廊道", id: "xu/xu_24/r1", p: [0, -1], exits: ["s","n"] },
    { n: "梯口", id: "xu/xu_24/r2", p: [0, -2], exits: ["s","n"] },
    { n: "暗格", id: "xu/xu_24/r3", p: [0, -3], exits: ["s","n"] },
    { n: "货架后", id: "xu/xu_24/r4", p: [0, -4], exits: ["s","n"] },
    { n: "账房", id: "xu/xu_24/r5", p: [0, -5], exits: ["s","n"] },
    { n: "库底", id: "xu/xu_24/r6", p: [0, -6], exits: ["s","n"] },
    { n: "顶棚", id: "xu/xu_24/r7", p: [0, -7], exits: ["s"] }
];
this.drops = ["book/book#ta_ding_wu_feng", "eq/t5/jian", "eq/t5/cloth", "eq/t5/shoes", "res/bone", "money/gold"];
