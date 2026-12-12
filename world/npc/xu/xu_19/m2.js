this.inherits(NPC);
this.set({
    name: "断绳手",
    desc: "空渡废寺的断崖边一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "空渡废寺·守关",
    gender: 0,
    age: 22,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2300,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 225,
    max_hp: 10809,
    prop: { gj: 99, fy: 20, mz: 54, ds: 54 }
});
this.skill_map(["unarmed", 80], ["dodge", 80], ["parry", 80]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
