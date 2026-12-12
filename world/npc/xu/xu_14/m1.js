this.inherits(NPC);
this.set({
    name: "闭目僧",
    desc: "灰塔三层的三层台一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "灰塔三层·精英",
    gender: 0,
    age: 16,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 114,
    max_hp: 3647,
    prop: { gj: 48, fy: 10, mz: 26, ds: 26 }
});
this.skill_map(["unarmed", 55], ["dodge", 55], ["parry", 55]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
