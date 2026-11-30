this.inherits(NPC);
this.set({
    name: "游荡的怪",
    desc: "无声钟楼里常见的东西。它一直在动，像被风推着。",
    title: "无声钟楼",
    gender: 0,
    age: 10,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 485,
    max_hp: 9707,
    prop: { gj: 194, fy: 39, mz: 107, ds: 107 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
