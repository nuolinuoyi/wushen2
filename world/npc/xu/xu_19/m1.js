this.inherits(NPC);
this.set({
    name: "落水客",
    desc: "空渡废寺的浅滩一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "空渡废寺·精英",
    gender: 0,
    age: 16,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 225,
    max_hp: 7206,
    prop: { gj: 95, fy: 19, mz: 52, ds: 52 }
});
this.skill_map(["unarmed", 65], ["dodge", 65], ["parry", 65]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
