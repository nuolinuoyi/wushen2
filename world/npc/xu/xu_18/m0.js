this.inherits(NPC);
this.set({
    name: "砂魇",
    desc: "砂海的砂窝一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "砂海·普通",
    gender: 0,
    age: 10,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 192,
    max_hp: 3455,
    prop: { gj: 77, fy: 15, mz: 42, ds: 42 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
