this.inherits(NPC);
this.set({
    name: "砂啮",
    desc: "砂海的砂坡一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "砂海·守关",
    gender: 0,
    age: 22,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 192,
    max_hp: 9213,
    prop: { gj: 84, fy: 17, mz: 46, ds: 46 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
