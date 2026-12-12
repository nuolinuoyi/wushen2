this.inherits(NPC);
this.set({
    name: "马贼",
    desc: "落雁渡的风口一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "落雁渡·精英",
    gender: 0,
    age: 16,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 850,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 52,
    max_hp: 1679,
    prop: { gj: 22, fy: 4, mz: 12, ds: 12 }
});
this.skill_map(["unarmed", 35], ["dodge", 35], ["parry", 35]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
