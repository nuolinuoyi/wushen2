this.inherits(NPC);
this.set({
    name: "守墓人",
    desc: "无字墟的镜子边一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "无字墟·精英",
    gender: 0,
    age: 16,
    score: 70,
    family: FAMILIES.MONSTER,
    level: 6000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 13540,
    max_hp: 433283,
    prop: { gj: 5687, fy: 1137, mz: 3128, ds: 3128 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
