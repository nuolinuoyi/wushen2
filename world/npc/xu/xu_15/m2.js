this.inherits(NPC);
this.set({
    name: "马贼",
    desc: "落雁马场的风口一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "落雁马场·守关",
    gender: 0,
    age: 22,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 133,
    max_hp: 6382,
    prop: { gj: 59, fy: 12, mz: 32, ds: 32 }
});
this.skill_map(["unarmed", 70], ["dodge", 70], ["parry", 70]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
