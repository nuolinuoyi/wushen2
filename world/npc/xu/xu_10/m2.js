this.inherits(NPC);
this.set({
    name: "送葬者",
    desc: "无声巷的王座前一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "无声巷·守关",
    gender: 0,
    age: 22,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1100,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 66,
    max_hp: 3176,
    prop: { gj: 29, fy: 6, mz: 16, ds: 16 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
