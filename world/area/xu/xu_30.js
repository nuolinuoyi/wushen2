this.inherits(AREA);
this.set({
    id: "xu_30",
    name: "无声墓园",
    desc: "无声墓园。墓碑上刻着名字，名字都被磨平了，只剩下刻痕的深浅。这里的东西不好惹，来的人也不多。",
    score: 330,
    first: "xu/xu_30/r0",
    is_show: true,
    is_copy: true,
    expend: 45,
    index: 30,
    exp: 7600,
    pot: 7600,
    room_path: "xu/xu_30/",
    ss_title: "无声墓园的过客"
});
this.lv = 3650;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "巷口", id: "xu/xu_30/r0", p: [0, 0], exits: ["n"] },
    { n: "镜子边", id: "xu/xu_30/r1", p: [0, -1], exits: ["s","n"] },
    { n: "钟楼下", id: "xu/xu_30/r2", p: [0, -2], exits: ["s","n"] },
    { n: "墓道", id: "xu/xu_30/r3", p: [0, -3], exits: ["s","n"] },
    { n: "碑林", id: "xu/xu_30/r4", p: [0, -4], exits: ["s","n"] },
    { n: "王座前", id: "xu/xu_30/r5", p: [0, -5], exits: ["s","n"] },
    { n: "无光道", id: "xu/xu_30/r6", p: [0, -6], exits: ["s","n"] },
    { n: "无字处", id: "xu/xu_30/r7", p: [0, -7], exits: ["s"] }
];
this.drops = ["book/book#man_tian", "eq/t7/anqi", "eq/t7/cloth", "eq/t7/shoes", "res/bone", "money/gold"];
