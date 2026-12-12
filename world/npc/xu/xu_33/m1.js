this.inherits(NPC);
this.set({
    name: "柜后手",
    desc: "矾楼浮船的廊道一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "矾楼浮船·精英",
    gender: 0,
    age: 16,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1453,
    max_hp: 46483,
    prop: { gj: 610, fy: 122, mz: 336, ds: 336 }
});
this.skill_map(["unarmed", 105], ["dodge", 105], ["parry", 105]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
