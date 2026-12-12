this.inherits(NPC);
this.set({
    name: "伏砂影",
    desc: "砂底墓的浅坑一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "砂底墓·守关",
    gender: 0,
    age: 22,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 481,
    max_hp: 23091,
    prop: { gj: 212, fy: 42, mz: 116, ds: 116 }
});
this.skill_map(["unarmed", 100], ["dodge", 100], ["parry", 100]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
