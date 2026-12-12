this.inherits(NPC);
this.set({
    name: "无面人",
    desc: "无声镜厅的钟室一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "无声镜厅·精英",
    gender: 0,
    age: 16,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 155,
    max_hp: 4974,
    prop: { gj: 65, fy: 13, mz: 36, ds: 36 }
});
this.skill_map(["unarmed", 55], ["dodge", 55], ["parry", 55]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
