this.inherits(NPC);
this.set({
    name: "巷中鬼",
    desc: "旧仓的后院一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "旧仓·普通",
    gender: 0,
    age: 10,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 200,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 31,
    max_hp: 549,
    prop: { gj: 12, fy: 2, mz: 7, ds: 7 }
});
this.skill_map(["unarmed", 10], ["dodge", 10], ["parry", 10]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
