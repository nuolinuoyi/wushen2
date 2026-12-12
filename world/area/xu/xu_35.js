this.inherits(AREA);
this.set({
    id: "xu_35",
    name: "空渡天梯",
    desc: "空渡天梯。梯子架在空处，一级一级往上，谁也没数过到底有多少级。这里的东西不好惹，来的人也不多。",
    score: 370,
    first: "xu/xu_35/r0",
    is_show: true,
    is_copy: true,
    expend: 50,
    index: 35,
    exp: 8900,
    pot: 8900,
    room_path: "xu/xu_35/",
    ss_title: "空渡天梯的过客"
});
this.lv = 4300;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "渡口", id: "xu/xu_35/r0", p: [0, 0], exits: ["n"] },
    { n: "木栈", id: "xu/xu_35/r1", p: [0, -1], exits: ["s","n"] },
    { n: "旧船坞", id: "xu/xu_35/r2", p: [0, -2], exits: ["s","n"] },
    { n: "浅滩", id: "xu/xu_35/r3", p: [0, -3], exits: ["s","n"] },
    { n: "马厩", id: "xu/xu_35/r4", p: [0, -4], exits: ["s","n"] },
    { n: "断崖边", id: "xu/xu_35/r5", p: [0, -5], exits: ["s","n"] },
    { n: "风口", id: "xu/xu_35/r6", p: [0, -6], exits: ["s","n"] },
    { n: "石梯", id: "xu/xu_35/r7", p: [0, -7], exits: ["s","n"] },
    { n: "梯顶", id: "xu/xu_35/r8", p: [0, -8], exits: ["s","n"] },
    { n: "崖底", id: "xu/xu_35/r9", p: [0, -9], exits: ["s"] }
];
this.drops = ["book/book#shi_luo", "eq/t8/jian", "eq/t8/cloth", "eq/t8/shoes", "res/bone", "money/gold"];
