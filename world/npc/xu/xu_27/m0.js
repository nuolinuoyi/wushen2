this.inherits(NPC);
this.set({
    name: "撑船人",
    desc: "空渡旧港的旧船坞一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "空渡旧港·普通",
    gender: 0,
    age: 10,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 669,
    max_hp: 12042,
    prop: { gj: 268, fy: 54, mz: 147, ds: 147 }
});
this.skill_map(["unarmed", 70], ["dodge", 70], ["parry", 70]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
