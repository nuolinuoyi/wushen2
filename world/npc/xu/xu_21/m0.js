this.inherits(NPC);
this.set({
    name: "马夫",
    desc: "长御烽台的哨棚一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "长御烽台·普通",
    gender: 0,
    age: 10,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 279,
    max_hp: 5025,
    prop: { gj: 112, fy: 22, mz: 61, ds: 61 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
