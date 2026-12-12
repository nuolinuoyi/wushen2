this.inherits(AREA);
this.set({
    id: "xu_29",
    name: "沉城",
    desc: "沉城。城沉了，屋脊从砂里露出半截，像一群低头的人。这里的东西不好惹，来的人也不多。",
    score: 330,
    first: "xu/xu_29/r0",
    is_show: true,
    is_copy: true,
    expend: 45,
    index: 29,
    exp: 7300,
    pot: 7300,
    room_path: "xu/xu_29/",
    ss_title: "沉城的过客"
});
this.lv = 3500;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "巷口", id: "xu/xu_29/r0", p: [0, 0], exits: ["n"] },
    { n: "旧檐", id: "xu/xu_29/r1", p: [0, -1], exits: ["s","n"] },
    { n: "断墙", id: "xu/xu_29/r2", p: [0, -2], exits: ["s","n"] },
    { n: "后院", id: "xu/xu_29/r3", p: [0, -3], exits: ["s","n"] },
    { n: "地窖门", id: "xu/xu_29/r4", p: [0, -4], exits: ["s","n"] },
    { n: "瓦堆", id: "xu/xu_29/r5", p: [0, -5], exits: ["s","n"] },
    { n: "井沿", id: "xu/xu_29/r6", p: [0, -6], exits: ["s","n"] },
    { n: "内堂", id: "xu/xu_29/r7", p: [0, -7], exits: ["s","n"] },
    { n: "账房", id: "xu/xu_29/r8", p: [0, -8], exits: ["s","n"] },
    { n: "仓底", id: "xu/xu_29/r9", p: [0, -9], exits: ["s"] }
];
this.drops = ["book/book#mi_an_shang", "eq/t7/dao", "eq/t7/cloth", "eq/t7/shoes", "res/bone", "money/gold"];
