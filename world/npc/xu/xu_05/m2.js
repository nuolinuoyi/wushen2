this.inherits(NPC);
this.set({
    name: "数钱的手",
    desc: "矾楼地窖的账房一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "矾楼地窖·守关",
    gender: 0,
    age: 22,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 39,
    max_hp: 1858,
    prop: { gj: 17, fy: 3, mz: 9, ds: 9 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
