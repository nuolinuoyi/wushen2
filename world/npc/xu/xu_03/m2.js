this.inherits(NPC);
this.set({
    name: "墙后手",
    desc: "断桥的仓底一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "断桥·守关",
    gender: 0,
    age: 22,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 120,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 29,
    max_hp: 1380,
    prop: { gj: 13, fy: 3, mz: 7, ds: 7 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
