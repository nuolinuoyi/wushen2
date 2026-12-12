this.inherits(NPC);
this.set({
    name: "巷中鬼",
    desc: "断桥的仓底一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "断桥·精英",
    gender: 0,
    age: 16,
    score: 10,
    family: FAMILIES.MONSTER,
    level: 120,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 29,
    max_hp: 920,
    prop: { gj: 12, fy: 2, mz: 7, ds: 7 }
});
this.skill_map(["unarmed", 25], ["dodge", 25], ["parry", 25]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
