this.inherits(NPC);
this.set({
    name: "伏砂影",
    desc: "九垠裂隙的砂沟一带常见的东西。它看你的时候不眨眼，也不躲。",
    title: "九垠裂隙·精英",
    gender: 0,
    age: 16,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 567,
    max_hp: 18149,
    prop: { gj: 238, fy: 48, mz: 131, ds: 131 }
});
this.skill_map(["unarmed", 85], ["dodge", 85], ["parry", 85]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
