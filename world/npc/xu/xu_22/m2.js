this.inherits(NPC);
this.set({
    name: "影",
    desc: "无声钟楼的碑林一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "无声钟楼·守关",
    gender: 0,
    age: 22,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 328,
    max_hp: 15762,
    prop: { gj: 144, fy: 29, mz: 79, ds: 79 }
});
this.skill_map(["unarmed", 90], ["dodge", 90], ["parry", 90]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
