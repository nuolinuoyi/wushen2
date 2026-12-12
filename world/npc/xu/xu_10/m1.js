this.inherits(NPC);
this.set({
    name: "镜中人",
    desc: "无声巷的碑林一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "无声巷·精英",
    gender: 0,
    age: 16,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1100,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 66,
    max_hp: 2118,
    prop: { gj: 28, fy: 6, mz: 15, ds: 15 }
});
this.skill_map(["unarmed", 45], ["dodge", 45], ["parry", 45]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
