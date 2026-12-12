this.inherits(AREA);
this.set({
    id: "xu_16",
    name: "无声镜厅",
    desc: "无声镜厅。厅里立着一面面碎镜，镜子里的人比你早动半拍。这里的东西不好惹，来的人也不多。",
    score: 170,
    first: "xu/xu_16/r0",
    is_show: true,
    is_copy: true,
    expend: 25,
    index: 16,
    exp: 4200,
    pot: 4200,
    room_path: "xu/xu_16/",
    ss_title: "无声镜厅的过客"
});
this.lv = 1950;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "巷口", id: "xu/xu_16/r0", p: [0, 0], exits: ["n"] },
    { n: "镜子边", id: "xu/xu_16/r1", p: [0, -1], exits: ["s","n"] },
    { n: "钟室", id: "xu/xu_16/r2", p: [0, -2], exits: ["s","n"] },
    { n: "空座", id: "xu/xu_16/r3", p: [0, -3], exits: ["s","n"] },
    { n: "无光道", id: "xu/xu_16/r4", p: [0, -4], exits: ["s","n"] },
    { n: "无字处", id: "xu/xu_16/r5", p: [0, -5], exits: ["s"] }
];
this.drops = ["book/book#dan_jin", "eq/t3/anqi", "eq/t3/cloth", "eq/t3/shoes", "res/bone", "money/gold"];
