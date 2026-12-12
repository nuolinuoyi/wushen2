this.inherits(NPC);
this.set({
    name: "伏砂影",
    desc: "砂下城的砂窝一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "砂下城·普通",
    gender: 0,
    age: 10,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1250,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 76,
    max_hp: 1376,
    prop: { gj: 31, fy: 6, mz: 17, ds: 17 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
