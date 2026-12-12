this.inherits(NPC);
this.set({
    name: "拾荒人",
    desc: "断桥的瓦堆一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "断桥·普通",
    gender: 0,
    age: 10,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 120,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 29,
    max_hp: 518,
    prop: { gj: 12, fy: 2, mz: 6, ds: 6 }
});
this.skill_map(["unarmed", 10], ["dodge", 10], ["parry", 10]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
