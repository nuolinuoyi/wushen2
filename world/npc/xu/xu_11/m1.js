this.inherits(NPC);
this.set({
    name: "砂啮",
    desc: "砂下城的浅坑一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "砂下城·精英",
    gender: 0,
    age: 16,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1250,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 76,
    max_hp: 2446,
    prop: { gj: 32, fy: 6, mz: 18, ds: 18 }
});
this.skill_map(["unarmed", 45], ["dodge", 45], ["parry", 45]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
