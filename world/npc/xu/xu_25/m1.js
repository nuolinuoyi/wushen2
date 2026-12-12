this.inherits(NPC);
this.set({
    name: "砂魇",
    desc: "砂底墓的砂沟一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "砂底墓·精英",
    gender: 0,
    age: 16,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 481,
    max_hp: 15394,
    prop: { gj: 202, fy: 40, mz: 111, ds: 111 }
});
this.skill_map(["unarmed", 85], ["dodge", 85], ["parry", 85]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
