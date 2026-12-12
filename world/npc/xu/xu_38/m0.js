this.inherits(NPC);
this.set({
    name: "座下影",
    desc: "无声王座的无灯处一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "无声王座·普通",
    gender: 0,
    age: 10,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2996,
    max_hp: 53929,
    prop: { gj: 1198, fy: 240, mz: 659, ds: 659 }
});
this.skill_map(["unarmed", 100], ["dodge", 100], ["parry", 100]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
