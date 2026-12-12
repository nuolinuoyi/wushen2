this.inherits(NPC);
this.set({
    name: "撑船人",
    desc: "空渡废寺的旧船坞一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "空渡废寺·普通",
    gender: 0,
    age: 10,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 225,
    max_hp: 4053,
    prop: { gj: 90, fy: 18, mz: 50, ds: 50 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
