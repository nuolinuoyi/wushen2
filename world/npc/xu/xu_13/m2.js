this.inherits(NPC);
this.set({
    name: "残旗手",
    desc: "长御旧垒的烽台脚一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "长御旧垒·守关",
    gender: 0,
    age: 22,
    score: 25,
    family: FAMILIES.MONSTER,
    level: 1500,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 98,
    max_hp: 4699,
    prop: { gj: 43, fy: 9, mz: 24, ds: 24 }
});
this.skill_map(["unarmed", 70], ["dodge", 70], ["parry", 70]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
