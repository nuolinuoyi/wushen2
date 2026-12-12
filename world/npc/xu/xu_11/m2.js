this.inherits(NPC);
this.set({
    name: "褐砂虫",
    desc: "砂下城的砂眼一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "砂下城·守关",
    gender: 0,
    age: 22,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1250,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 76,
    max_hp: 3669,
    prop: { gj: 34, fy: 7, mz: 18, ds: 18 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
