this.inherits(NPC);
this.set({
    name: "渡口鬼",
    desc: "落雁马场的浅滩一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "落雁马场·精英",
    gender: 0,
    age: 16,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 133,
    max_hp: 4255,
    prop: { gj: 56, fy: 11, mz: 31, ds: 31 }
});
this.skill_map(["unarmed", 55], ["dodge", 55], ["parry", 55]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
