this.inherits(NPC);
this.set({
    name: "关下影",
    desc: "长御烽台的兵器堆一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "长御烽台·精英",
    gender: 0,
    age: 16,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 279,
    max_hp: 8934,
    prop: { gj: 117, fy: 23, mz: 64, ds: 64 }
});
this.skill_map(["unarmed", 75], ["dodge", 75], ["parry", 75]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
