this.inherits(NPC);
this.set({
    name: "伏砂影",
    desc: "砂眼的砂沟一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "砂眼·精英",
    gender: 0,
    age: 16,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1716,
    max_hp: 54922,
    prop: { gj: 721, fy: 144, mz: 396, ds: 396 }
});
this.skill_map(["unarmed", 105], ["dodge", 105], ["parry", 105]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
