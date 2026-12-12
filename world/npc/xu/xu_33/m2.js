this.inherits(NPC);
this.set({
    name: "伙计",
    desc: "矾楼浮船的夹层一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "矾楼浮船·守关",
    gender: 0,
    age: 22,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1453,
    max_hp: 69725,
    prop: { gj: 639, fy: 128, mz: 352, ds: 352 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
