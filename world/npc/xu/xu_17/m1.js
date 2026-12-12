this.inherits(NPC);
this.set({
    name: "柜后手",
    desc: "矾楼金库的梯口一带常见的东西。它一直在动，像被什么推着，停不下来。",
    title: "矾楼金库·精英",
    gender: 0,
    age: 16,
    score: 30,
    family: FAMILIES.MONSTER,
    level: 2000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 164,
    max_hp: 5242,
    prop: { gj: 69, fy: 14, mz: 38, ds: 38 }
});
this.skill_map(["unarmed", 65], ["dodge", 65], ["parry", 65]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold"];
