this.inherits(NPC);
this.set({
    name: "石阶兽",
    desc: "灰塔无光层的三层台一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "灰塔无光层·守关",
    gender: 0,
    age: 22,
    score: 50,
    family: FAMILIES.MONSTER,
    level: 4450,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 2397,
    max_hp: 115064,
    prop: { gj: 1055, fy: 211, mz: 580, ds: 580 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
