this.inherits(NPC);
this.set({
    name: "守库人",
    desc: "矾楼浮船的前厅一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "矾楼浮船·普通",
    gender: 0,
    age: 10,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1453,
    max_hp: 26147,
    prop: { gj: 581, fy: 116, mz: 320, ds: 320 }
});
this.skill_map(["unarmed", 90], ["dodge", 90], ["parry", 90]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
