this.inherits(NPC);
this.set({
    name: "逃卒",
    desc: "长御皇陵的哨棚一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "长御皇陵·精英",
    gender: 0,
    age: 16,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1163,
    max_hp: 37225,
    prop: { gj: 489, fy: 98, mz: 269, ds: 269 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
