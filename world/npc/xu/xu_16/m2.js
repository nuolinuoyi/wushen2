this.inherits(NPC);
this.set({
    name: "敲钟人",
    desc: "无声镜厅的空座一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "无声镜厅·守关",
    gender: 0,
    age: 22,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 155,
    max_hp: 7461,
    prop: { gj: 68, fy: 14, mz: 38, ds: 38 }
});
this.skill_map(["unarmed", 70], ["dodge", 70], ["parry", 70]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
