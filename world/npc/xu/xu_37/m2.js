this.inherits(NPC);
this.set({
    name: "残旗手",
    desc: "长御天关的兵器堆一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "长御天关·守关",
    gender: 0,
    age: 22,
    score: 55,
    family: FAMILIES.MONSTER,
    level: 4500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2535,
    max_hp: 121659,
    prop: { gj: 1115, fy: 223, mz: 613, ds: 613 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
