this.inherits(AREA);
this.set({
    id: "xu_27",
    name: "空渡旧港",
    desc: "空渡旧港。港里泊着船，船都是空的，缆绳还系在桩上，拧得很紧。这里的东西不好惹，来的人也不多。",
    score: 290,
    first: "xu/xu_27/r0",
    is_show: true,
    is_copy: true,
    expend: 40,
    index: 27,
    exp: 6900,
    pot: 6900,
    room_path: "xu/xu_27/",
    ss_title: "空渡旧港的过客"
});
this.lv = 3300;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "渡口", id: "xu/xu_27/r0", p: [0, 0], exits: ["n"] },
    { n: "旧船坞", id: "xu/xu_27/r1", p: [0, -1], exits: ["s","n"] },
    { n: "桥墩", id: "xu/xu_27/r2", p: [0, -2], exits: ["s","n"] },
    { n: "马厩", id: "xu/xu_27/r3", p: [0, -3], exits: ["s","n"] },
    { n: "断崖边", id: "xu/xu_27/r4", p: [0, -4], exits: ["s","n"] },
    { n: "废寺门", id: "xu/xu_27/r5", p: [0, -5], exits: ["s","n"] },
    { n: "石梯", id: "xu/xu_27/r6", p: [0, -6], exits: ["s","n"] },
    { n: "崖底", id: "xu/xu_27/r7", p: [0, -7], exits: ["s"] }
];
this.drops = ["book/book#mi_shou_bu_jin", "eq/t6/bian", "eq/t6/cloth", "eq/t6/shoes", "res/bone", "money/gold"];
