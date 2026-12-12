this.inherits(NPC);
this.set({
    name: "砂背兽",
    desc: "砂海尽头的砂脊一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "砂海尽头·普通",
    gender: 0,
    age: 10,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4188,
    max_hp: 75376,
    prop: { gj: 1675, fy: 335, mz: 921, ds: 921 }
});
this.skill_map(["unarmed", 100], ["dodge", 100], ["parry", 100]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
