this.inherits(NPC);
this.set({
    name: "关下影",
    desc: "长御旧垒的马厩一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "长御旧垒·精英",
    gender: 0,
    age: 16,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 98,
    max_hp: 3133,
    prop: { gj: 41, fy: 8, mz: 23, ds: 23 }
});
this.skill_map(["unarmed", 55], ["dodge", 55], ["parry", 55]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
