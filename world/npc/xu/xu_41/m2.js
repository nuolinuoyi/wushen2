this.inherits(NPC);
this.set({
    name: "伏砂影",
    desc: "九垠之心的砂沟一带常见的东西。它不主动，你走近一步，它才动一下。",
    title: "九垠之心·守关",
    gender: 0,
    age: 22,
    score: 60,
    family: FAMILIES.MONSTER,
    level: 5000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 4428,
    max_hp: 212543,
    prop: { gj: 1948, fy: 390, mz: 1072, ds: 1072 }
});
this.skill_map(["unarmed", 120], ["dodge", 120], ["parry", 120]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
