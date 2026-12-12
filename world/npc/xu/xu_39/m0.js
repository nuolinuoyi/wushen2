this.inherits(NPC);
this.set({
    name: "旧港役",
    desc: "落雁绝壁的木栈一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "落雁绝壁·普通",
    gender: 0,
    age: 10,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3542,
    max_hp: 63754,
    prop: { gj: 1417, fy: 283, mz: 779, ds: 779 }
});
this.skill_map(["unarmed", 100], ["dodge", 100], ["parry", 100]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
