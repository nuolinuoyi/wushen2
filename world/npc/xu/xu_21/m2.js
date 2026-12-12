this.inherits(NPC);
this.set({
    name: "残旗手",
    desc: "长御烽台的垒墙一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "长御烽台·守关",
    gender: 0,
    age: 22,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 279,
    max_hp: 13400,
    prop: { gj: 123, fy: 25, mz: 68, ds: 68 }
});
this.skill_map(["unarmed", 90], ["dodge", 90], ["parry", 90]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
