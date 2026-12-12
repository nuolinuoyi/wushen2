this.inherits(NPC);
this.set({
    name: "撑船人",
    desc: "空渡桥下的风口一带常见的东西。它不喊，也不退，就站在那儿等你先动。",
    title: "空渡桥下·守关",
    gender: 0,
    age: 22,
    score: 20,
    family: FAMILIES.MONSTER,
    level: 1000,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 60,
    max_hp: 2891,
    prop: { gj: 26, fy: 5, mz: 15, ds: 15 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
// 守关怪多掉一卷注疏残卷，让往深处走这一段有额外回报
this.drop_list = ["res/bone", "money/gold", "money/gold", "book/zhushu", "xu/xinwu"];
