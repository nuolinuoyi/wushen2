this.inherits(NPC);
this.set({
    name: "残旗手",
    desc: "长御营的兵器堆一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "长御营·普通",
    gender: 0,
    age: 10,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 700,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 46,
    max_hp: 826,
    prop: { gj: 18, fy: 4, mz: 10, ds: 10 }
});
this.skill_map(["unarmed", 20], ["dodge", 20], ["parry", 20]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
