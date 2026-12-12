this.inherits(NPC);
this.set({
    name: "甲下骨",
    desc: "长御最后城的校场一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "长御最后城·普通",
    gender: 0,
    age: 10,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5750,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 10238,
    max_hp: 184280,
    prop: { gj: 4095, fy: 819, mz: 2252, ds: 2252 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
