this.inherits(NPC);
this.set({
    name: "伙计",
    desc: "矾楼金库的暗格一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "矾楼金库·守关",
    gender: 0,
    age: 22,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 164,
    max_hp: 7863,
    prop: { gj: 72, fy: 14, mz: 40, ds: 40 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
