this.inherits(NPC);
this.set({
    name: "渡口鬼",
    desc: "落雁绝壁的旧船坞一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "落雁绝壁·精英",
    gender: 0,
    age: 16,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 3542,
    max_hp: 113341,
    prop: { gj: 1488, fy: 298, mz: 818, ds: 818 }
});
this.skill_map(["unarmed", 115], ["dodge", 115], ["parry", 115]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
