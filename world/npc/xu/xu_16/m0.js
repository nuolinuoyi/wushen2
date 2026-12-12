this.inherits(NPC);
this.set({
    name: "影",
    desc: "无声镜厅的镜子边一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "无声镜厅·普通",
    gender: 0,
    age: 10,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 155,
    max_hp: 2798,
    prop: { gj: 62, fy: 12, mz: 34, ds: 34 }
});
this.skill_map(["unarmed", 40], ["dodge", 40], ["parry", 40]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
