this.inherits(NPC);
this.set({
    name: "马贼",
    desc: "落雁断崖的断崖边一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "落雁断崖·守关",
    gender: 0,
    age: 22,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 387,
    max_hp: 18556,
    prop: { gj: 170, fy: 34, mz: 94, ds: 94 }
});
this.skill_map(["unarmed", 90], ["dodge", 90], ["parry", 90]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
