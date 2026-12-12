this.inherits(NPC);
this.set({
    name: "影",
    desc: "无声王座的钟室一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "无声王座·守关",
    gender: 0,
    age: 22,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2996,
    max_hp: 143811,
    prop: { gj: 1318, fy: 264, mz: 725, ds: 725 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
