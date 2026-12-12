this.inherits(NPC);
this.set({
    name: "崖上影",
    desc: "落雁风场的浅滩一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "落雁风场·守关",
    gender: 0,
    age: 22,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3950,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1374,
    max_hp: 65957,
    prop: { gj: 605, fy: 121, mz: 333, ds: 333 }
});
this.skill_map(["unarmed", 110], ["dodge", 110], ["parry", 110]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
