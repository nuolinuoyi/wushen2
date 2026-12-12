this.inherits(NPC);
this.set({
    name: "落水客",
    desc: "空渡旧港的桥墩一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "空渡旧港·精英",
    gender: 0,
    age: 16,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 669,
    max_hp: 21408,
    prop: { gj: 281, fy: 56, mz: 155, ds: 155 }
});
this.skill_map(["unarmed", 85], ["dodge", 85], ["parry", 85]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
