this.inherits(NPC);
this.set({
    name: "撑船人",
    desc: "空渡天梯的木栈一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "空渡天梯·普通",
    gender: 0,
    age: 10,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2028,
    max_hp: 36508,
    prop: { gj: 811, fy: 162, mz: 446, ds: 446 }
});
this.skill_map(["unarmed", 90], ["dodge", 90], ["parry", 90]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
