this.inherits(NPC);
this.set({
    name: "苦修者",
    desc: "灰塔三层的暗梯一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "灰塔三层·守关",
    gender: 0,
    age: 22,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 114,
    max_hp: 5470,
    prop: { gj: 50, fy: 10, mz: 28, ds: 28 }
});
this.skill_map(["unarmed", 70], ["dodge", 70], ["parry", 70]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
