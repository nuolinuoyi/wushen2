this.inherits(NPC);
this.set({
    name: "巷中鬼",
    desc: "枯井巷的仓底一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "枯井巷·守关",
    gender: 0,
    age: 22,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 50,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 27,
    max_hp: 1313,
    prop: { gj: 12, fy: 2, mz: 7, ds: 7 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
