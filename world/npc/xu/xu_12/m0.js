this.inherits(NPC);
this.set({
    name: "送葬者",
    desc: "铁鸦巢的钟楼下一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "铁鸦巢·普通",
    gender: 0,
    age: 10,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1400,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 89,
    max_hp: 1595,
    prop: { gj: 35, fy: 7, mz: 19, ds: 19 }
});
this.skill_map(["unarmed", 30], ["dodge", 30], ["parry", 30]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
