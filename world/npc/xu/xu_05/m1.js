this.inherits(NPC);
this.set({
    name: "看门人",
    desc: "矾楼地窖的货架后一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "矾楼地窖·精英",
    gender: 0,
    age: 16,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 39,
    max_hp: 1238,
    prop: { gj: 16, fy: 3, mz: 9, ds: 9 }
});
this.skill_map(["unarmed", 35], ["dodge", 35], ["parry", 35]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
