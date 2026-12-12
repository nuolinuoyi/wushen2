this.inherits(AREA);
this.set({
    id: "xu_21",
    name: "长御烽台",
    desc: "长御烽台。烽台的火早灭了，台上的人还在按旧例送烟。这里的东西不好惹，来的人也不多。",
    score: 250,
    first: "xu/xu_21/r0",
    is_show: true,
    is_copy: true,
    expend: 35,
    index: 21,
    exp: 5300,
    pot: 5300,
    room_path: "xu/xu_21/",
    ss_title: "长御烽台的过客"
});
this.lv = 2500;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "营门", id: "xu/xu_21/r0", p: [0, 0], exits: ["n"] },
    { n: "哨棚", id: "xu/xu_21/r1", p: [0, -1], exits: ["s","n"] },
    { n: "兵器堆", id: "xu/xu_21/r2", p: [0, -2], exits: ["s","n"] },
    { n: "垒墙", id: "xu/xu_21/r3", p: [0, -3], exits: ["s","n"] },
    { n: "烽台脚", id: "xu/xu_21/r4", p: [0, -4], exits: ["s","n"] },
    { n: "旗杆下", id: "xu/xu_21/r5", p: [0, -5], exits: ["s","n"] },
    { n: "旧帐", id: "xu/xu_21/r6", p: [0, -6], exits: ["s","n"] },
    { n: "关门", id: "xu/xu_21/r7", p: [0, -7], exits: ["s"] }
];
this.drops = ["book/book#shui_mian_ping", "eq/t5/qiang", "eq/t5/cloth", "eq/t5/shoes", "res/bone", "money/gold"];
