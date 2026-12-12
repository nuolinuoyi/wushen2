this.inherits(AREA);
this.set({
    id: "xu_44",
    name: "无字墟",
    desc: "无字墟。这里没有字，走进去，连自己的名字都想不起来。这里的东西不好惹，来的人也不多。",
    score: 530,
    first: "xu/xu_44/r0",
    is_show: true,
    is_copy: true,
    expend: 70,
    index: 44,
    exp: 12300,
    pot: 12300,
    room_path: "xu/xu_44/",
    ss_title: "无字墟的过客"
});
this.lv = 6000;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "巷口", id: "xu/xu_44/r0", p: [0, 0], exits: ["n"] },
    { n: "无灯处", id: "xu/xu_44/r1", p: [0, -1], exits: ["s","n"] },
    { n: "镜子边", id: "xu/xu_44/r2", p: [0, -2], exits: ["s","n"] },
    { n: "钟楼下", id: "xu/xu_44/r3", p: [0, -3], exits: ["s","n"] },
    { n: "钟室", id: "xu/xu_44/r4", p: [0, -4], exits: ["s","n"] },
    { n: "墓道", id: "xu/xu_44/r5", p: [0, -5], exits: ["s","n"] },
    { n: "碑林", id: "xu/xu_44/r6", p: [0, -6], exits: ["s","n"] },
    { n: "空座", id: "xu/xu_44/r7", p: [0, -7], exits: ["s","n"] },
    { n: "王座前", id: "xu/xu_44/r8", p: [0, -8], exits: ["s","n"] },
    { n: "无光道", id: "xu/xu_44/r9", p: [0, -9], exits: ["s","n"] },
    { n: "心口", id: "xu/xu_44/r10", p: [0, -10], exits: ["s","n"] },
    { n: "无字处", id: "xu/xu_44/r11", p: [0, -11], exits: ["s"] }
];
this.drops = ["book/book#wuzi_bai", "eq/t12/jian", "eq/t12/cloth", "eq/t12/shoes", "res/bone", "money/gold"];
