this.inherits(NPC);
this.set({
    name: "账房影",
    desc: "矾楼天台的廊道一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "矾楼天台·普通",
    gender: 0,
    age: 10,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 455,
    max_hp: 8198,
    prop: { gj: 182, fy: 36, mz: 100, ds: 100 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
