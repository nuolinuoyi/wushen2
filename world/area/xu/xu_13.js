this.inherits(AREA);
this.set({
    id: "xu_13",
    name: "长御旧垒",
    desc: "长御旧垒。垒墙塌了一半，塌口边上还插着一根没倒的旗杆。这里的东西不好惹，来的人也不多。",
    score: 170,
    first: "xu/xu_13/r0",
    is_show: true,
    is_copy: true,
    expend: 25,
    index: 13,
    exp: 3300,
    pot: 3300,
    room_path: "xu/xu_13/",
    ss_title: "长御旧垒的过客"
});
this.lv = 1500;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "营门", id: "xu/xu_13/r0", p: [0, 0], exits: ["n"] },
    { n: "哨棚", id: "xu/xu_13/r1", p: [0, -1], exits: ["s","n"] },
    { n: "马厩", id: "xu/xu_13/r2", p: [0, -2], exits: ["s","n"] },
    { n: "烽台脚", id: "xu/xu_13/r3", p: [0, -3], exits: ["s","n"] },
    { n: "台顶", id: "xu/xu_13/r4", p: [0, -4], exits: ["s","n"] },
    { n: "旧帐", id: "xu/xu_13/r5", p: [0, -5], exits: ["s","n"] },
    { n: "关门", id: "xu/xu_13/r6", p: [0, -6], exits: ["s"] }
];
this.drops = ["book/book#wu_guang_ci", "eq/t3/qiang", "eq/t3/cloth", "eq/t3/shoes", "res/bone", "money/gold"];
