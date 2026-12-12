this.inherits(NPC);
this.set({
    name: "崖上影",
    desc: "空渡桥下的浅滩一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "空渡桥下·精英",
    gender: 0,
    age: 16,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 60,
    max_hp: 1927,
    prop: { gj: 25, fy: 5, mz: 14, ds: 14 }
});
this.skill_map(["unarmed", 45], ["dodge", 45], ["parry", 45]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
