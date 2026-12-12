this.inherits(NPC);
this.set({
    name: "守库人",
    desc: "矾楼金库的廊道一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "矾楼金库·普通",
    gender: 0,
    age: 10,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 164,
    max_hp: 2949,
    prop: { gj: 66, fy: 13, mz: 36, ds: 36 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
