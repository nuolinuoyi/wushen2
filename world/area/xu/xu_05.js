this.inherits(AREA);
this.set({
    id: "xu_05",
    name: "矾楼地窖",
    desc: "矾楼地窖。地窖里还留着矾的酸味，账本一摞摞堆在墙角，没人来核对。这里的东西不好惹，来的人也不多。",
    score: 90,
    first: "xu/xu_05/r0",
    is_show: true,
    is_copy: true,
    expend: 15,
    index: 5,
    exp: 1300,
    pot: 1300,
    room_path: "xu/xu_05/",
    ss_title: "矾楼地窖的过客"
});
this.lv = 500;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "门下", id: "xu/xu_05/r0", p: [0, 0], exits: ["n"] },
    { n: "梯口", id: "xu/xu_05/r1", p: [0, -1], exits: ["s","n"] },
    { n: "货架后", id: "xu/xu_05/r2", p: [0, -2], exits: ["s","n"] },
    { n: "账房", id: "xu/xu_05/r3", p: [0, -3], exits: ["s","n"] },
    { n: "顶棚", id: "xu/xu_05/r4", p: [0, -4], exits: ["s"] }
];
this.drops = ["book/book#tie_ya", "eq/t1/jian", "eq/t1/cloth", "eq/t1/shoes", "res/bone", "money/gold"];
