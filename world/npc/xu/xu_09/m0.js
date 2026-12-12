this.inherits(NPC);
this.set({
    name: "马贼",
    desc: "空渡桥下的旧船坞一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "空渡桥下·普通",
    gender: 0,
    age: 10,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 60,
    max_hp: 1084,
    prop: { gj: 24, fy: 5, mz: 13, ds: 13 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
