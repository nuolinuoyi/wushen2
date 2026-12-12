this.inherits(NPC);
this.set({
    name: "旧港役",
    desc: "落雁断崖的旧船坞一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "落雁断崖·普通",
    gender: 0,
    age: 10,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 387,
    max_hp: 6958,
    prop: { gj: 155, fy: 31, mz: 85, ds: 85 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
