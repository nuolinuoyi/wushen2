this.inherits(NPC);
this.set({
    name: "断绳手",
    desc: "空渡天梯的浅滩一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "空渡天梯·守关",
    gender: 0,
    age: 22,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2028,
    max_hp: 97355,
    prop: { gj: 892, fy: 178, mz: 491, ds: 491 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
