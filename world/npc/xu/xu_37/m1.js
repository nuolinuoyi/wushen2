this.inherits(NPC);
this.set({
    name: "关下影",
    desc: "长御天关的哨棚一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "长御天关·精英",
    gender: 0,
    age: 16,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2535,
    max_hp: 81106,
    prop: { gj: 1065, fy: 213, mz: 585, ds: 585 }
});
this.skill_map(["unarmed", 115], ["dodge", 115], ["parry", 115]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
