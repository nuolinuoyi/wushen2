this.inherits(NPC);
this.set({
    name: "井下客",
    desc: "灰塔深井的三层台一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "灰塔深井·精英",
    gender: 0,
    age: 16,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 265,
    max_hp: 8465,
    prop: { gj: 111, fy: 22, mz: 61, ds: 61 }
});
this.skill_map(["unarmed", 65], ["dodge", 65], ["parry", 65]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
