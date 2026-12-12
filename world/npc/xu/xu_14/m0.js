this.inherits(NPC);
this.set({
    name: "石阶兽",
    desc: "灰塔三层的一层回廊一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "灰塔三层·普通",
    gender: 0,
    age: 10,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 114,
    max_hp: 2051,
    prop: { gj: 46, fy: 9, mz: 25, ds: 25 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
