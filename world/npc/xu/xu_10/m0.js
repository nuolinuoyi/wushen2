this.inherits(NPC);
this.set({
    name: "敲钟人",
    desc: "无声巷的钟楼下一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "无声巷·普通",
    gender: 0,
    age: 10,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1100,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 66,
    max_hp: 1191,
    prop: { gj: 26, fy: 5, mz: 15, ds: 15 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
