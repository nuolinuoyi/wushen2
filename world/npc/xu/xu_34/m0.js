this.inherits(NPC);
this.set({
    name: "砂魇",
    desc: "砂眼的砂脊一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "砂眼·普通",
    gender: 0,
    age: 10,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1716,
    max_hp: 30894,
    prop: { gj: 687, fy: 137, mz: 378, ds: 378 }
});
this.skill_map(["unarmed", 90], ["dodge", 90], ["parry", 90]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
