this.inherits(NPC);
this.set({
    name: "马贼",
    desc: "落雁绝壁的浅滩一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "落雁绝壁·守关",
    gender: 0,
    age: 22,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3542,
    max_hp: 170011,
    prop: { gj: 1558, fy: 312, mz: 857, ds: 857 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
