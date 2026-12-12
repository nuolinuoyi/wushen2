this.inherits(NPC);
this.set({
    name: "守烽人",
    desc: "长御最后城的哨棚一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "长御最后城·精英",
    gender: 0,
    age: 16,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5750,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 10238,
    max_hp: 327609,
    prop: { gj: 4300, fy: 860, mz: 2365, ds: 2365 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
