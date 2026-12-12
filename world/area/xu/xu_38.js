this.inherits(AREA);
this.set({
    id: "xu_38",
    name: "无声王座",
    desc: "无声王座。王座上没有人，座前的台阶却有一级是温的。这里的东西不好惹，来的人也不多。",
    score: 410,
    first: "xu/xu_38/r0",
    is_show: true,
    is_copy: true,
    expend: 55,
    index: 38,
    exp: 9600,
    pot: 9600,
    room_path: "xu/xu_38/",
    ss_title: "无声王座的过客"
});
this.lv = 4650;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "巷口", id: "xu/xu_38/r0", p: [0, 0], exits: ["n"] },
    { n: "无灯处", id: "xu/xu_38/r1", p: [0, -1], exits: ["s","n"] },
    { n: "镜子边", id: "xu/xu_38/r2", p: [0, -2], exits: ["s","n"] },
    { n: "钟室", id: "xu/xu_38/r3", p: [0, -3], exits: ["s","n"] },
    { n: "墓道", id: "xu/xu_38/r4", p: [0, -4], exits: ["s","n"] },
    { n: "碑林", id: "xu/xu_38/r5", p: [0, -5], exits: ["s","n"] },
    { n: "空座", id: "xu/xu_38/r6", p: [0, -6], exits: ["s","n"] },
    { n: "无光道", id: "xu/xu_38/r7", p: [0, -7], exits: ["s","n"] },
    { n: "心口", id: "xu/xu_38/r8", p: [0, -8], exits: ["s","n"] },
    { n: "无字处", id: "xu/xu_38/r9", p: [0, -9], exits: ["s"] }
];
this.drops = ["book/book#mi_zui_hou", "eq/t9/anqi", "eq/t9/cloth", "eq/t9/shoes", "res/bone", "money/gold"];
