this.inherits(NPC);
this.set({
    name: "灰袍",
    desc: "灰塔之巅的二层梯口一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "灰塔之巅·守关",
    gender: 0,
    age: 22,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 7741,
    max_hp: 371591,
    prop: { gj: 3406, fy: 681, mz: 1873, ds: 1873 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
