this.inherits(NPC);
this.set({
    name: "砂啮",
    desc: "砂眼的浅坑一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "砂眼·守关",
    gender: 0,
    age: 22,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1716,
    max_hp: 82383,
    prop: { gj: 755, fy: 151, mz: 415, ds: 415 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
