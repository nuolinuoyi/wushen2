this.inherits(AREA);
this.set({
    id: "xu_09",
    name: "空渡桥下",
    desc: "空渡桥下。桥底下是一片干河床，砂里埋着一层叠一层的旧兵器。这里的东西不好惹，来的人也不多。",
    score: 130,
    first: "xu/xu_09/r0",
    is_show: true,
    is_copy: true,
    expend: 20,
    index: 9,
    exp: 2300,
    pot: 2300,
    room_path: "xu/xu_09/",
    ss_title: "空渡桥下的过客"
});
this.lv = 1000;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "渡口", id: "xu/xu_09/r0", p: [0, 0], exits: ["n"] },
    { n: "旧船坞", id: "xu/xu_09/r1", p: [0, -1], exits: ["s","n"] },
    { n: "浅滩", id: "xu/xu_09/r2", p: [0, -2], exits: ["s","n"] },
    { n: "风口", id: "xu/xu_09/r3", p: [0, -3], exits: ["s","n"] },
    { n: "石梯", id: "xu/xu_09/r4", p: [0, -4], exits: ["s","n"] },
    { n: "崖底", id: "xu/xu_09/r5", p: [0, -5], exits: ["s"] }
];
this.drops = ["book/book#mi_shan_bu_dong", "eq/t2/jian", "eq/t2/cloth", "eq/t2/shoes", "res/bone", "money/gold"];
