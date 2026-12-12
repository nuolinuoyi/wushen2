this.inherits(AREA);
this.set({
    id: "xu_22",
    name: "无声钟楼",
    desc: "无声钟楼。钟是哑的，敲下去没有声音，钟身却在震。这里的东西不好惹，来的人也不多。",
    score: 250,
    first: "xu/xu_22/r0",
    is_show: true,
    is_copy: true,
    expend: 35,
    index: 22,
    exp: 5600,
    pot: 5600,
    room_path: "xu/xu_22/",
    ss_title: "无声钟楼的过客"
});
this.lv = 2650;
// 不给 record_0，清完副本也不会记一笔，任务与次数统计全靠它
this.record_0 = true;
this.record_1 = true;
this.map = [
    { n: "巷口", id: "xu/xu_22/r0", p: [0, 0], exits: ["n"] },
    { n: "镜子边", id: "xu/xu_22/r1", p: [0, -1], exits: ["s","n"] },
    { n: "钟室", id: "xu/xu_22/r2", p: [0, -2], exits: ["s","n"] },
    { n: "碑林", id: "xu/xu_22/r3", p: [0, -3], exits: ["s","n"] },
    { n: "空座", id: "xu/xu_22/r4", p: [0, -4], exits: ["s","n"] },
    { n: "无光道", id: "xu/xu_22/r5", p: [0, -5], exits: ["s","n"] },
    { n: "无字处", id: "xu/xu_22/r6", p: [0, -6], exits: ["s"] }
];
this.drops = ["book/book#wa_jin", "eq/t5/anqi", "eq/t5/cloth", "eq/t5/shoes", "res/bone", "money/gold"];
