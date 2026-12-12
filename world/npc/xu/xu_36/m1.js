this.inherits(NPC);
this.set({
    name: "井下客",
    desc: "灰塔无光层的二层梯口一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "灰塔无光层·精英",
    gender: 0,
    age: 16,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2397,
    max_hp: 76709,
    prop: { gj: 1007, fy: 201, mz: 554, ds: 554 }
});
this.skill_map(["unarmed", 105], ["dodge", 105], ["parry", 105]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
