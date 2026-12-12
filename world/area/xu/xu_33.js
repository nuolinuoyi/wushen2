this.inherits(AREA);
this.set({
    id: "xu_33",
    name: "矾楼浮船",
    desc: "矾楼浮船。船浮在干地上，船底没有水，帆还是张着的。这里的东西不好惹，来的人也不多。",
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
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "门下", id: "xu/xu_33/r0", p: [0, 0], exits: ["n"] },
    { n: "前厅", id: "xu/xu_33/r1", p: [0, -1], exits: ["s","n"] },
    { n: "廊道", id: "xu/xu_33/r2", p: [0, -2], exits: ["s","n"] },
    { n: "夹层", id: "xu/xu_33/r3", p: [0, -3], exits: ["s","n"] },
    { n: "暗格", id: "xu/xu_33/r4", p: [0, -4], exits: ["s","n"] },
    { n: "货架后", id: "xu/xu_33/r5", p: [0, -5], exits: ["s","n"] },
    { n: "内库", id: "xu/xu_33/r6", p: [0, -6], exits: ["s","n"] },
    { n: "库底", id: "xu/xu_33/r7", p: [0, -7], exits: ["s","n"] },
    { n: "顶层", id: "xu/xu_33/r8", p: [0, -8], exits: ["s","n"] },
    { n: "顶棚", id: "xu/xu_33/r9", p: [0, -9], exits: ["s"] }
];
this.drops = ["book/book#wuzi_bai", "eq/t8/jian", "eq/t8/cloth", "eq/t8/shoes", "res/bone", "money/gold"];
