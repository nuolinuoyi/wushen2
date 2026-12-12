this.inherits(NPC);
this.set({
    name: "拾荒人",
    desc: "枯井巷的井沿一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "枯井巷·精英",
    gender: 0,
    age: 16,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 50,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 27,
    max_hp: 875,
    prop: { gj: 11, fy: 2, mz: 6, ds: 6 }
});
this.skill_map(["unarmed", 25], ["dodge", 25], ["parry", 25]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
