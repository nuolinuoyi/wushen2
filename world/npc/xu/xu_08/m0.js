this.inherits(NPC);
this.set({
    name: "渡口鬼",
    desc: "落雁渡的浅滩一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "落雁渡·普通",
    gender: 0,
    age: 10,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 850,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 52,
    max_hp: 944,
    prop: { gj: 21, fy: 4, mz: 12, ds: 12 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
