this.inherits(NPC);
this.set({
    name: "井下客",
    desc: "灰塔塔顶的二层梯口一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "灰塔塔顶·精英",
    gender: 0,
    age: 16,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 789,
    max_hp: 25263,
    prop: { gj: 332, fy: 66, mz: 182, ds: 182 }
});
this.skill_map(["unarmed", 85], ["dodge", 85], ["parry", 85]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
