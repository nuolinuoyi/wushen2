this.inherits(NPC);
this.set({
    name: "落水客",
    desc: "空渡天梯的旧船坞一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "空渡天梯·精英",
    gender: 0,
    age: 16,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2028,
    max_hp: 64903,
    prop: { gj: 852, fy: 170, mz: 469, ds: 469 }
});
this.skill_map(["unarmed", 105], ["dodge", 105], ["parry", 105]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
