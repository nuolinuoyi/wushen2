this.inherits(AREA);
this.set({
    id: "xu_43",
    name: "长御最后城",
    desc: "长御最后城。最后一座城没有城墙，城门就立在空地上，谁都能进。这里的东西不好惹，来的人也不多。",
    score: 490,
    first: "xu/xu_43/r0",
    is_show: true,
    is_copy: true,
    expend: 65,
    index: 43,
    exp: 11800,
    pot: 11800,
    room_path: "xu/xu_43/",
    ss_title: "长御最后城的过客"
});
this.lv = 5750;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "营门", id: "xu/xu_43/r0", p: [0, 0], exits: ["n"] },
    { n: "校场", id: "xu/xu_43/r1", p: [0, -1], exits: ["s","n"] },
    { n: "哨棚", id: "xu/xu_43/r2", p: [0, -2], exits: ["s","n"] },
    { n: "兵器堆", id: "xu/xu_43/r3", p: [0, -3], exits: ["s","n"] },
    { n: "马厩", id: "xu/xu_43/r4", p: [0, -4], exits: ["s","n"] },
    { n: "垒墙", id: "xu/xu_43/r5", p: [0, -5], exits: ["s","n"] },
    { n: "烽台脚", id: "xu/xu_43/r6", p: [0, -6], exits: ["s","n"] },
    { n: "台顶", id: "xu/xu_43/r7", p: [0, -7], exits: ["s","n"] },
    { n: "旗杆下", id: "xu/xu_43/r8", p: [0, -8], exits: ["s","n"] },
    { n: "旧帐", id: "xu/xu_43/r9", p: [0, -9], exits: ["s","n"] },
    { n: "关道", id: "xu/xu_43/r10", p: [0, -10], exits: ["s","n"] },
    { n: "关门", id: "xu/xu_43/r11", p: [0, -11], exits: ["s"] }
];
this.drops = ["book/book#sheng_xian_si", "eq/t11/qiang", "eq/t11/cloth", "eq/t11/shoes", "res/bone", "money/gold"];
