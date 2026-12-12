this.inherits(AREA);
this.set({
    id: "xu_37",
    name: "长御天关",
    desc: "长御天关。关口卡在两山之间，关门的门轴是铁铸的，锈成了红色。这里的东西不好惹，来的人也不多。",
    score: 410,
    first: "xu/xu_37/r0",
    is_show: true,
    is_copy: true,
    expend: 55,
    index: 37,
    exp: 9300,
    pot: 9300,
    room_path: "xu/xu_37/",
    ss_title: "长御天关的过客"
});
this.lv = 4500;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "营门", id: "xu/xu_37/r0", p: [0, 0], exits: ["n"] },
    { n: "校场", id: "xu/xu_37/r1", p: [0, -1], exits: ["s","n"] },
    { n: "哨棚", id: "xu/xu_37/r2", p: [0, -2], exits: ["s","n"] },
    { n: "兵器堆", id: "xu/xu_37/r3", p: [0, -3], exits: ["s","n"] },
    { n: "马厩", id: "xu/xu_37/r4", p: [0, -4], exits: ["s","n"] },
    { n: "烽台脚", id: "xu/xu_37/r5", p: [0, -5], exits: ["s","n"] },
    { n: "台顶", id: "xu/xu_37/r6", p: [0, -6], exits: ["s","n"] },
    { n: "旗杆下", id: "xu/xu_37/r7", p: [0, -7], exits: ["s","n"] },
    { n: "旧帐", id: "xu/xu_37/r8", p: [0, -8], exits: ["s","n"] },
    { n: "关道", id: "xu/xu_37/r9", p: [0, -9], exits: ["s","n"] },
    { n: "关门", id: "xu/xu_37/r10", p: [0, -10], exits: ["s"] }
];
this.drops = ["book/book#mi_chuan_zhang", "eq/t9/qiang", "eq/t9/cloth", "eq/t9/shoes", "res/bone", "money/gold"];
