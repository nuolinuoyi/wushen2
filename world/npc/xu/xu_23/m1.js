this.inherits(NPC);
this.set({
    name: "渡口鬼",
    desc: "落雁断崖的浅滩一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "落雁断崖·精英",
    gender: 0,
    age: 16,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 387,
    max_hp: 12371,
    prop: { gj: 162, fy: 32, mz: 89, ds: 89 }
});
this.skill_map(["unarmed", 75], ["dodge", 75], ["parry", 75]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
