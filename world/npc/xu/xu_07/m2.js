this.inherits(NPC);
this.set({
    name: "都尉影",
    desc: "长御营的旗杆下一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "长御营·守关",
    gender: 0,
    age: 22,
    score: 15,
    family: FAMILIES.MONSTER,
    level: 700,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 46,
    max_hp: 2203,
    prop: { gj: 20, fy: 4, mz: 11, ds: 11 }
});
this.skill_map(["unarmed", 50], ["dodge", 50], ["parry", 50]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
