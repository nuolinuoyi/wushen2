this.inherits(NPC);
this.set({
    name: "墙后手",
    desc: "旧仓的井沿一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "旧仓·精英",
    gender: 0,
    age: 16,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 200,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 31,
    max_hp: 976,
    prop: { gj: 13, fy: 3, mz: 7, ds: 7 }
});
this.skill_map(["unarmed", 25], ["dodge", 25], ["parry", 25]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
