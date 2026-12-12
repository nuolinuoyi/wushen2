this.inherits(NPC);
this.set({
    name: "砂啮",
    desc: "九垠裂隙的砂壁一带常见的东西。它身上全是砂，抖一抖，落下来能堆一小堆。",
    title: "九垠裂隙·守关",
    gender: 0,
    age: 22,
    score: 40,
    family: FAMILIES.MONSTER,
    level: 3150,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 567,
    max_hp: 27224,
    prop: { gj: 250, fy: 50, mz: 137, ds: 137 }
});
this.skill_map(["unarmed", 100], ["dodge", 100], ["parry", 100]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
