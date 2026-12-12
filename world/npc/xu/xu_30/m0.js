this.inherits(NPC);
this.set({
    name: "座下影",
    desc: "无声墓园的镜子边一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "无声墓园·普通",
    gender: 0,
    age: 10,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 985,
    max_hp: 17731,
    prop: { gj: 394, fy: 79, mz: 217, ds: 217 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
