this.inherits(NPC);
this.set({
    name: "守库人",
    desc: "矾楼天台的梯口一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "矾楼天台·精英",
    gender: 0,
    age: 16,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 455,
    max_hp: 14573,
    prop: { gj: 191, fy: 38, mz: 105, ds: 105 }
});
this.skill_map(["unarmed", 75], ["dodge", 75], ["parry", 75]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
