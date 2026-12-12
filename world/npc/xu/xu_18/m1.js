this.inherits(NPC);
this.set({
    name: "伏砂影",
    desc: "砂海的浅坑一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "砂海·精英",
    gender: 0,
    age: 16,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 192,
    max_hp: 6142,
    prop: { gj: 81, fy: 16, mz: 44, ds: 44 }
});
this.skill_map(["unarmed", 65], ["dodge", 65], ["parry", 65]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
