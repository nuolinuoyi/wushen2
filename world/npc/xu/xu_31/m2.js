this.inherits(NPC);
this.set({
    name: "都尉影",
    desc: "长御皇陵的马厩一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "长御皇陵·守关",
    gender: 0,
    age: 22,
    score: 45,
    family: FAMILIES.MONSTER,
    level: 3800,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 1163,
    max_hp: 55837,
    prop: { gj: 512, fy: 102, mz: 282, ds: 282 }
});
this.skill_map(["unarmed", 110], ["dodge", 110], ["parry", 110]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
