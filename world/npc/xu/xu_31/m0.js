this.inherits(NPC);
this.set({
    name: "残旗手",
    desc: "长御皇陵的校场一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "长御皇陵·普通",
    gender: 0,
    age: 10,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1163,
    max_hp: 20939,
    prop: { gj: 465, fy: 93, mz: 256, ds: 256 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
