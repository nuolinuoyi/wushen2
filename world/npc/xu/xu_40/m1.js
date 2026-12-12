this.inherits(NPC);
this.set({
    name: "砂蛭",
    desc: "砂海尽头的砂窝一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "砂海尽头·精英",
    gender: 0,
    age: 16,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4188,
    max_hp: 134001,
    prop: { gj: 1759, fy: 352, mz: 967, ds: 967 }
});
this.skill_map(["unarmed", 115], ["dodge", 115], ["parry", 115]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
