this.inherits(NPC);
this.set({
    name: "伏在暗处的东西",
    desc: "无声钟楼里常见的东西。它一直在动，像被风推着。",
    title: "无声钟楼",
    gender: 0,
    age: 12,
    score: 35,
    family: FAMILIES.MONSTER,
    level: 2650,
    str: 10,
    con: 10,
    dex: 10,
    max_mp: 485,
    max_hp: 13589,
    prop: { gj: 206, fy: 41, mz: 113, ds: 113 }
});
this.skill_map(["unarmed", 60], ["dodge", 60], ["parry", 60]);
this.drop_list = ["res/bone", "money/gold"];
