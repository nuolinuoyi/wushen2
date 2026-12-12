this.inherits(NPC);
this.set({
    name: "搬货人",
    desc: "沉城的断墙一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "沉城·精英",
    gender: 0,
    age: 16,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 834,
    max_hp: 26699,
    prop: { gj: 350, fy: 70, mz: 193, ds: 193 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
