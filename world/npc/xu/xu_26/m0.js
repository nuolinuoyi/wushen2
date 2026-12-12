this.inherits(NPC);
this.set({
    name: "砂魇",
    desc: "九垠裂隙的砂窝一带常见的东西。它的动作很熟，像在这儿待了很久，早就练顺了。",
    title: "九垠裂隙·普通",
    gender: 0,
    age: 10,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 567,
    max_hp: 10209,
    prop: { gj: 227, fy: 45, mz: 125, ds: 125 }
});
this.skill_map(["unarmed", 70], ["dodge", 70], ["parry", 70]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold"];
