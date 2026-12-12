this.inherits(NPC);
this.set({
    name: "攀塔人",
    desc: "灰塔之巅的一层回廊一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "灰塔之巅·精英",
    gender: 0,
    age: 16,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 7741,
    max_hp: 247727,
    prop: { gj: 3251, fy: 650, mz: 1788, ds: 1788 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
