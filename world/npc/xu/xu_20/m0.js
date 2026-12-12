this.inherits(NPC);
this.set({
    name: "灰袍",
    desc: "灰塔深井的一层回廊一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "灰塔深井·普通",
    gender: 0,
    age: 10,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 265,
    max_hp: 4761,
    prop: { gj: 106, fy: 21, mz: 58, ds: 58 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
