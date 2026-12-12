this.inherits(NPC);
this.set({
    name: "马夫",
    desc: "长御天关的校场一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "长御天关·普通",
    gender: 0,
    age: 10,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2535,
    max_hp: 45622,
    prop: { gj: 1014, fy: 203, mz: 558, ds: 558 }
});
this.skill_map(["unarmed", 100], ["dodge", 100], ["parry", 100]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
