this.inherits(NPC);
this.set({
    name: "座下影",
    desc: "无字墟的钟楼下一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "无字墟·守关",
    gender: 0,
    age: 22,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 6000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 13540,
    max_hp: 649924,
    prop: { gj: 5958, fy: 1192, mz: 3277, ds: 3277 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
