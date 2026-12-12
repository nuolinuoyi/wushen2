this.inherits(NPC);
this.set({
    name: "柜后手",
    desc: "矾楼天台的暗格一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "矾楼天台·守关",
    gender: 0,
    age: 22,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 455,
    max_hp: 21860,
    prop: { gj: 200, fy: 40, mz: 110, ds: 110 }
});
this.skill_map(["unarmed", 90], ["dodge", 90], ["parry", 90]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
