this.inherits(NPC);
this.set({
    name: "旧港役",
    desc: "落雁马场的旧船坞一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "落雁马场·普通",
    gender: 0,
    age: 10,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 133,
    max_hp: 2393,
    prop: { gj: 53, fy: 11, mz: 29, ds: 29 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
