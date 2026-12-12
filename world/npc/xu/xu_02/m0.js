this.inherits(NPC);
this.set({
    name: "檐上影",
    desc: "枯井巷的后院一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "枯井巷·普通",
    gender: 0,
    age: 10,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 50,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 27,
    max_hp: 492,
    prop: { gj: 11, fy: 2, mz: 6, ds: 6 }
});
this.skill_map(["unarmed", 10], ["dodge", 10], ["parry", 10]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
