this.inherits(NPC);
this.set({
    name: "马夫",
    desc: "长御旧垒的哨棚一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "长御旧垒·普通",
    gender: 0,
    age: 10,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 98,
    max_hp: 1762,
    prop: { gj: 39, fy: 8, mz: 22, ds: 22 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
