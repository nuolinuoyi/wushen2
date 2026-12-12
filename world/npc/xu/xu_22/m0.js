this.inherits(NPC);
this.set({
    name: "座下影",
    desc: "无声钟楼的镜子边一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "无声钟楼·普通",
    gender: 0,
    age: 10,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 328,
    max_hp: 5911,
    prop: { gj: 131, fy: 26, mz: 72, ds: 72 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
