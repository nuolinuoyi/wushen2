this.inherits(AREA);
this.set({
    id: "xu_10",
    name: "无声巷",
    desc: "无声巷。这条巷子里的声音会被吃掉，你喊一声，只听见自己的心跳。这里的东西不好惹，来的人也不多。",
    score: 130,
    first: "xu/xu_10/r0",
    is_show: true,
    is_copy: true,
    expend: 20,
    index: 10,
    exp: 2500,
    pot: 2500,
    room_path: "xu/xu_10/",
    ss_title: "无声巷的过客"
});
this.lv = 1100;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "巷口", id: "xu/xu_10/r0", p: [0, 0], exits: ["n"] },
    { n: "钟楼下", id: "xu/xu_10/r1", p: [0, -1], exits: ["s","n"] },
    { n: "碑林", id: "xu/xu_10/r2", p: [0, -2], exits: ["s","n"] },
    { n: "王座前", id: "xu/xu_10/r3", p: [0, -3], exits: ["s","n"] },
    { n: "无字处", id: "xu/xu_10/r4", p: [0, -4], exits: ["s"] }
];
this.drops = ["book/book#san_dian_yu", "eq/t2/anqi", "eq/t2/cloth", "eq/t2/shoes", "res/bone", "money/gold"];
