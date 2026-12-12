this.inherits(NPC);
this.set({
    name: "断绳手",
    desc: "空渡旧港的马厩一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "空渡旧港·守关",
    gender: 0,
    age: 22,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 669,
    max_hp: 32113,
    prop: { gj: 294, fy: 59, mz: 162, ds: 162 }
});
this.skill_map(["unarmed", 100], ["dodge", 100], ["parry", 100]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
