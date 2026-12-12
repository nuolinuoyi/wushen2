this.inherits(NPC);
this.set({
    name: "影",
    desc: "无声墓园的墓道一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "无声墓园·守关",
    gender: 0,
    age: 22,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 985,
    max_hp: 47282,
    prop: { gj: 433, fy: 87, mz: 238, ds: 238 }
});
this.skill_map(["unarmed", 110], ["dodge", 110], ["parry", 110]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
