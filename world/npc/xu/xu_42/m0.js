this.inherits(NPC);
this.set({
    name: "阶上影",
    desc: "灰塔之巅的石阶一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "灰塔之巅·普通",
    gender: 0,
    age: 10,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 7741,
    max_hp: 139347,
    prop: { gj: 3097, fy: 619, mz: 1703, ds: 1703 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
