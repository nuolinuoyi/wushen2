this.inherits(NPC);
this.set({
    name: "无字客",
    desc: "无声王座的镜子边一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "无声王座·精英",
    gender: 0,
    age: 16,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2996,
    max_hp: 95874,
    prop: { gj: 1258, fy: 252, mz: 692, ds: 692 }
});
this.skill_map(["unarmed", 115], ["dodge", 115], ["parry", 115]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
