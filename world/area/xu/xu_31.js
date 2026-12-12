this.inherits(AREA);
this.set({
    id: "xu_31",
    name: "长御皇陵",
    desc: "长御皇陵。陵前的石道一直往上，石兽少了头，队列还是整的。这里的东西不好惹，来的人也不多。",
    score: 330,
    first: "xu/xu_31/r0",
    is_show: true,
    is_copy: true,
    expend: 45,
    index: 31,
    exp: 7900,
    pot: 7900,
    room_path: "xu/xu_31/",
    ss_title: "长御皇陵的过客"
});
this.lv = 3800;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "营门", id: "xu/xu_31/r0", p: [0, 0], exits: ["n"] },
    { n: "校场", id: "xu/xu_31/r1", p: [0, -1], exits: ["s","n"] },
    { n: "哨棚", id: "xu/xu_31/r2", p: [0, -2], exits: ["s","n"] },
    { n: "马厩", id: "xu/xu_31/r3", p: [0, -3], exits: ["s","n"] },
    { n: "垒墙", id: "xu/xu_31/r4", p: [0, -4], exits: ["s","n"] },
    { n: "烽台脚", id: "xu/xu_31/r5", p: [0, -5], exits: ["s","n"] },
    { n: "台顶", id: "xu/xu_31/r6", p: [0, -6], exits: ["s","n"] },
    { n: "旧帐", id: "xu/xu_31/r7", p: [0, -7], exits: ["s","n"] },
    { n: "关道", id: "xu/xu_31/r8", p: [0, -8], exits: ["s","n"] },
    { n: "关门", id: "xu/xu_31/r9", p: [0, -9], exits: ["s"] }
];
this.drops = ["book/book#shui_mian_ping", "eq/t7/qiang", "eq/t7/cloth", "eq/t7/shoes", "res/bone", "money/gold"];
