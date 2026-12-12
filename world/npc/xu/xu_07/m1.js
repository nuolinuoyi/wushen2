this.inherits(NPC);
this.set({
    name: "逃卒",
    desc: "长御营的烽台脚一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "长御营·精英",
    gender: 0,
    age: 16,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 700,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 46,
    max_hp: 1469,
    prop: { gj: 19, fy: 4, mz: 11, ds: 11 }
});
this.skill_map(["unarmed", 35], ["dodge", 35], ["parry", 35]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
