this.inherits(NPC);
this.set({
    name: "无字客",
    desc: "无声墓园的钟楼下一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "无声墓园·精英",
    gender: 0,
    age: 16,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 985,
    max_hp: 31521,
    prop: { gj: 414, fy: 83, mz: 228, ds: 228 }
});
this.skill_map(["unarmed", 95], ["dodge", 95], ["parry", 95]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
