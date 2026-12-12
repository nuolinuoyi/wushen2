this.inherits(NPC);
this.set({
    name: "石阶兽",
    desc: "灰塔塔顶的三层台一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "灰塔塔顶·守关",
    gender: 0,
    age: 22,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 789,
    max_hp: 37895,
    prop: { gj: 347, fy: 69, mz: 191, ds: 191 }
});
this.skill_map(["unarmed", 100], ["dodge", 100], ["parry", 100]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
