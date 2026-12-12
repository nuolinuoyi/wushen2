this.inherits(NPC);
this.set({
    name: "崖上影",
    desc: "落雁渡的崖底一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "落雁渡·守关",
    gender: 0,
    age: 22,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 850,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 52,
    max_hp: 2518,
    prop: { gj: 23, fy: 5, mz: 13, ds: 13 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
