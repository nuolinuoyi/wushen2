this.inherits(NPC);
this.set({
    name: "闭目僧",
    desc: "灰塔一层的井道一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "灰塔一层·精英",
    gender: 0,
    age: 16,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 600,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 42,
    max_hp: 1347,
    prop: { gj: 18, fy: 4, mz: 10, ds: 10 }
});
this.skill_map(["unarmed", 35], ["dodge", 35], ["parry", 35]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
