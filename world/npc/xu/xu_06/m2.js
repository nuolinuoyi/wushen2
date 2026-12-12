this.inherits(NPC);
this.set({
    name: "苦修者",
    desc: "灰塔一层的高台一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "灰塔一层·守关",
    gender: 0,
    age: 22,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 600,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 42,
    max_hp: 2021,
    prop: { gj: 19, fy: 4, mz: 10, ds: 10 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
