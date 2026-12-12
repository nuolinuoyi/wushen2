this.inherits(NPC);
this.set({
    name: "无字客",
    desc: "无声钟楼的钟室一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "无声钟楼·精英",
    gender: 0,
    age: 16,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 328,
    max_hp: 10508,
    prop: { gj: 138, fy: 28, mz: 76, ds: 76 }
});
this.skill_map(["unarmed", 75], ["dodge", 75], ["parry", 75]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
