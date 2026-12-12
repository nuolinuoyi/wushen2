this.inherits(NPC);
this.set({
    name: "灰袍",
    desc: "灰塔无光层的石阶一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "灰塔无光层·普通",
    gender: 0,
    age: 10,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2397,
    max_hp: 43149,
    prop: { gj: 959, fy: 192, mz: 527, ds: 527 }
});
this.skill_map(["unarmed", 90], ["dodge", 90], ["parry", 90]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
