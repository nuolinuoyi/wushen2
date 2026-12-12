this.inherits(NPC);
this.set({
    name: "无主仆",
    desc: "沉城的后院一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "沉城·守关",
    gender: 0,
    age: 22,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 834,
    max_hp: 40049,
    prop: { gj: 367, fy: 73, mz: 202, ds: 202 }
});
this.skill_map(["unarmed", 110], ["dodge", 110], ["parry", 110]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
