this.inherits(NPC);
this.set({
    name: "马夫",
    desc: "长御最后城的兵器堆一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "长御最后城·守关",
    gender: 0,
    age: 22,
    score: 65,
    family: FAMILIES.MONSTER,
    level: 5750,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 10238,
    max_hp: 491413,
    prop: { gj: 4505, fy: 901, mz: 2478, ds: 2478 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
