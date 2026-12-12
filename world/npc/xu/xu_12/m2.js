this.inherits(NPC);
this.set({
    name: "座下影",
    desc: "铁鸦巢的王座前一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "铁鸦巢·守关",
    gender: 0,
    age: 22,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1400,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 89,
    max_hp: 4252,
    prop: { gj: 39, fy: 8, mz: 21, ds: 21 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
