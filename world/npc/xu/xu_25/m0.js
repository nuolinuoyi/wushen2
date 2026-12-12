this.inherits(NPC);
this.set({
    name: "砂蛭",
    desc: "砂底墓的砂脊一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "砂底墓·普通",
    gender: 0,
    age: 10,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 481,
    max_hp: 8659,
    prop: { gj: 192, fy: 38, mz: 106, ds: 106 }
});
this.skill_map(["unarmed", 70], ["dodge", 70], ["parry", 70]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
