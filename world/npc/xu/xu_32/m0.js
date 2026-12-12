this.inherits(NPC);
this.set({
    name: "渡口鬼",
    desc: "落雁风场的木栈一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "落雁风场·普通",
    gender: 0,
    age: 10,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1374,
    max_hp: 24734,
    prop: { gj: 550, fy: 110, mz: 302, ds: 302 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
