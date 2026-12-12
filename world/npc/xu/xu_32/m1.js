this.inherits(NPC);
this.set({
    name: "马贼",
    desc: "落雁风场的桥墩一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "落雁风场·精英",
    gender: 0,
    age: 16,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1374,
    max_hp: 43971,
    prop: { gj: 577, fy: 115, mz: 317, ds: 317 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
