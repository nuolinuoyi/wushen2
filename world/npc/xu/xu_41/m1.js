this.inherits(NPC);
this.set({
    name: "砂魇",
    desc: "九垠之心的砂窝一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "九垠之心·精英",
    gender: 0,
    age: 16,
    score: 60,
    family: FAMILIES.MONSTER,
    level: 5000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4428,
    max_hp: 141696,
    prop: { gj: 1860, fy: 372, mz: 1023, ds: 1023 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
