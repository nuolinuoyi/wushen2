this.inherits(AREA);
this.set({
    id: "xu_39",
    name: "落雁绝壁",
    desc: "落雁绝壁。绝壁上凿着一排脚窝，往上通到看不见的地方。这里的东西不好惹，来的人也不多。",
    score: 410,
    first: "xu/xu_39/r0",
    is_show: true,
    is_copy: true,
    expend: 55,
    index: 39,
    exp: 9900,
    pot: 9900,
    room_path: "xu/xu_39/",
    ss_title: "落雁绝壁的过客"
});
this.lv = 4800;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "渡口", id: "xu/xu_39/r0", p: [0, 0], exits: ["n"] },
    { n: "木栈", id: "xu/xu_39/r1", p: [0, -1], exits: ["s","n"] },
    { n: "旧船坞", id: "xu/xu_39/r2", p: [0, -2], exits: ["s","n"] },
    { n: "浅滩", id: "xu/xu_39/r3", p: [0, -3], exits: ["s","n"] },
    { n: "马厩", id: "xu/xu_39/r4", p: [0, -4], exits: ["s","n"] },
    { n: "断崖边", id: "xu/xu_39/r5", p: [0, -5], exits: ["s","n"] },
    { n: "风口", id: "xu/xu_39/r6", p: [0, -6], exits: ["s","n"] },
    { n: "石梯", id: "xu/xu_39/r7", p: [0, -7], exits: ["s","n"] },
    { n: "梯顶", id: "xu/xu_39/r8", p: [0, -8], exits: ["s","n"] },
    { n: "崖底", id: "xu/xu_39/r9", p: [0, -9], exits: ["s"] }
];
this.drops = ["book/book#mi_an_shang", "eq/t9/dao", "eq/t9/cloth", "eq/t9/shoes", "res/bone", "money/gold"];
