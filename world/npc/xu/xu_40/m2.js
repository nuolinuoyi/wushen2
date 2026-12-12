this.inherits(NPC);
this.set({
    name: "砂魇",
    desc: "砂海尽头的浅坑一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "砂海尽头·守关",
    gender: 0,
    age: 22,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4188,
    max_hp: 201002,
    prop: { gj: 1843, fy: 369, mz: 1013, ds: 1013 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
